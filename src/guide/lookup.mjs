import {itemName} from './localized-data.mjs';

export function normalizeItem(input) {
  return input.normalize('NFKC').toLowerCase().trim()
    .replace(/[?？。！!]/gu, '').trim()
    .replace(/(?:是什么垃圾|怎么扔|怎么丢|の捨て方)$/u, '')
    .replace(/\s+/gu, '');
}

// A generic can name does not specify pressure, contents, or material.
const genericCans = new Set(['can','empty can','tin','tin can','缶','空き缶','空缶','缶類','罐','空罐','罐子'].map(normalizeItem));
export const isAmbiguousCan = query => genericCans.has(normalizeItem(query));

// A rule is returned only for an unambiguous exact name/alias in this area.
export function findRule(area, items, query) {
  const wanted = normalizeItem(query);
  if (!wanted || isAmbiguousCan(query) || !area?.rules) return null;
  const matches = Object.entries(area.rules).filter(([id]) =>
    items[id] && [...items[id].aliases,itemName(id,items[id].label,'en'),itemName(id,items[id].label,'ja')]
      .some(alias => normalizeItem(alias) === wanted));
  if (matches.length !== 1) return null;
  const [id, rule] = matches[0];
  return { id, item: items[id].label, ...rule };
}

// Exact only: preserve the source's Japanese name and category, and do not
// treat this subset as the full catalogue or use it for other cities.
export function findYokohamaRule(area, dataset, query) {
  if (area?.id !== 'jp-yokohama' || isAmbiguousCan(query)) return null;
  const name = normalizeItem(query);
  if (!Object.hasOwn(dataset.entries, name)) return null;
  const [item, category] = dataset.entries[name];
  return {
    item, category, url: dataset.url,
    action: '横滨市官方数据的日文分类原文。具体投放方法和收集日期请查看市政府指南。',
  };
}
