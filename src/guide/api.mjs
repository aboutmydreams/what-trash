import { catalogue } from './catalogue.mjs';
import { findRule, findYokohamaRule, isAmbiguousCan, normalizeItem } from './lookup.mjs';
import yokohama from './data/yokohama-feb2026.json' with { type: 'json' };
import legacy from '../../ansdata/good_data.json' with { type: 'json' };

const ROUTES = new Set(['/api/health', '/api/regions', '/api/lookup', '/trash']);
const MAX_QUERY = 80; // UTF-16 code units, matching the regional form
const MAX_LEGACY = 200;
const areas = catalogue.groups.flatMap(group => group.areas);
const lookupAreas = new Map(areas.filter(area => !area.legacy).map(area => [area.id, area]));
const importedCount = Object.keys(yokohama.entries).length;
const step = (step, outcome) => ({ step, outcome });

function json(payload, status = 200, headers = {}) {
  return Response.json(payload, {
    status,
    headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers },
  });
}

function error(status, code, message, headers) {
  return json({ status: 'error', error: code, message }, status, headers);
}

// Reject repeated or empty inputs; never switch region based on query contents.
function single(params, key, maximum) {
  const values = params.getAll(key);
  if (values.length !== 1 || values[0].length > maximum) return null;
  const value = values[0].trim();
  return value && !/[\u0000-\u001f\u007f\uFFFD]/u.test(value) ? value : null;
}

function areaInfo(area) {
  return {
    id: area.id,
    name: area.name,
    guide: area.guide ?? null,
    collection: area.collection ?? null,
    context: area.context ?? null,
    legacy: Boolean(area.legacy),
  };
}

function listRegions() {
  const groups = catalogue.groups.map(group => ({
    id: group.id,
    name: group.name,
    areas: group.areas.map(area => ({
      ...areaInfo(area),
      examples: Object.keys(area.rules ?? {}).map(id => ({ id, label: catalogue.items[id].label })),
      importedRules: area.id === 'jp-yokohama' ? importedCount : 0,
    })),
  }));
  return {
    reviewedAt: catalogue.reviewedAt,
    counts: {
      groups: groups.length,
      areas: lookupAreas.size,
      curatedRules: [...lookupAreas.values()].reduce((count, area) => count + Object.keys(area.rules).length, 0),
      importedRules: importedCount,
    },
    groups,
  };
}

function queryRegion(params) {
  const areaId = single(params, 'area', 64);
  const query = single(params, 'q', MAX_QUERY);
  if (!areaId || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(areaId) || !query || !normalizeItem(query)) {
    return error(400, 'invalid_query', '请提供一个有效地区和 1–80 个字符的物品名称。');
  }
  const area = lookupAreas.get(areaId);
  if (!area) return error(404, 'unknown_area', '未收录该地区的新版规则。');

  const base = { area: areaInfo(area), query };
  const trace = [step('validate', 'accepted'), step('region', 'matched')];
  if (isAmbiguousCan(query)) {
    trace.push(step('can_type', 'needs_clarification'));
    return json({ ...base, status: 'needs_clarification', rule: null, trace, source: {
      type: 'official_guide', url: area.guide, reviewedAt: catalogue.reviewedAt,
    } });
  }
  const curated = findRule(area, catalogue.items, query);
  trace.push(step('curated_exact', curated ? 'matched' : 'no_match'));
  if (curated) {
    return json({ ...base, status: 'matched', rule: curated, trace, source: {
      type: 'curated_official', url: curated.url, reviewedAt: catalogue.reviewedAt,
    } });
  }

  if (area.id === 'jp-yokohama') {
    const imported = findYokohamaRule(area, yokohama, query);
    trace.push(step('yokohama_exact', imported ? 'matched' : 'no_match'));
    if (imported) {
      return json({ ...base, status: 'matched', rule: imported, trace, source: {
        type: 'official_dataset', url: yokohama.url, reviewedAt: catalogue.reviewedAt,
        authority: yokohama.authority, dataset: yokohama.dataset, snapshot: yokohama.snapshot,
        license: yokohama.license, licenseUrl: yokohama.licenseUrl,
      } });
    }
  }

  trace.push(step('official_guide', 'fallback'));
  return json({ ...base, status: 'unknown', rule: null, trace, source: {
    type: 'official_guide', url: area.guide, reviewedAt: catalogue.reviewedAt,
  } });
}

function queryLegacy(params) {
  const query = single(params, 'name', MAX_LEGACY);
  if (!query) return json({ status: 0, content: '请输入不超过 200 个字符的垃圾名称。' }, 400);
  const key = normalizeItem(query);
  if (key && Object.hasOwn(legacy, key)) {
    return json({ status: 1, content: `${key}属于${legacy[key]}（旧词库，仅供参考）。` });
  }
  return json({ status: 0, content: '旧词库没有收录该物品。请按所在城市的官方指引确认。' });
}

/** Web-standard, read-only handler shared by the Worker and API tests. */
export function handleGuideRequest(request) {
  const { pathname, searchParams } = new URL(request.url);
  if (!ROUTES.has(pathname)) {
    return pathname === '/api' || pathname.startsWith('/api/')
      ? error(404, 'not_found', '未找到该接口。')
      : null;
  }
  if (request.method !== 'GET') {
    return error(405, 'method_not_allowed', '该接口只接受 GET。', { allow: 'GET' });
  }
  if (pathname === '/api/health') return json({ status: 'ok' });
  if (pathname === '/api/regions') return json(listRegions());
  if (pathname === '/api/lookup') return queryRegion(searchParams);
  return queryLegacy(searchParams);
}
