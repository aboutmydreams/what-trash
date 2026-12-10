import { japanExpansion, mainlandExpansion, internationalExpansion } from './expansion.mjs';

// Small, manually reviewed household sample. Never infer a rule from another area.
const shinjuku = 'https://www.city.shinjuku.lg.jp/content/000419966.pdf';
const yokohama = 'https://www.city.yokohama.lg.jp/kurashi/sumai-kurashi/gomi-recycle/gomi/shushu/das2.html';
const osaka = 'https://www.city.osaka.lg.jp/kankyo/page/0000369352.html';
const kyoto = 'https://www.city.kyoto.lg.jp/kankyo/page/0000309221.html';
const fukuokaPet = 'https://kateigomi-bunbetsu.city.fukuoka.lg.jp/rule/bottles';
const fukuokaCan = 'https://kateigomi-bunbetsu.city.fukuoka.lg.jp/rule/unburnableGarbage';
const shanghai = 'https://www.shanghai.gov.cn/gwk/search/content/40b9feaa-53db-472f-8a6b-2c3cf0465def';
const taipei = 'https://www.dep.gov.taipei/News_Content.aspx?n=9D5081C3BFCC977A&s=FB47A528846715AA&sms=6B5660C29DA370A7';
const taipeiBottles = 'https://www.dep.gov.taipei/News_Content.aspx?n=ACEFA960B5A4ACD7&s=6054691617332AA6';
const gangnam = 'https://gangnam.go.kr/board/waste/2/view.do?mid=ID02_011109';
const berlinPaper = 'https://www.bsr.de/papier';
const berlinGlass = 'https://www.bsr.de/altglas';
const nyc = 'https://www.nyc.gov/site/dsny/collection/residents/collection-laws-residents.page';
const sf = 'https://www.sfenvironment.org/mandatory-recycling-and-composting-ordinance';
const sfFaq = 'https://www.sfenvironment.org/zero-waste-faqs';
const sfCardboard = 'https://www.sfenvironment.org/sfrecycles/item/cardboard';
const singapore = 'https://www.nea.gov.sg/docs/default-source/our-services/waste-management/recycling-guide_v6.pdf';
const singaporeDeposit = 'https://www.nea.gov.sg/our-services/waste-management/beverage-container-return-scheme/for-consumers';

const rule = (category, action, url) => ({ category, action, url });
const item = (label, ...names) => ({label, aliases: [label, ...names]});

export const catalogue = {
  reviewedAt: '2026-12-10',
  items: {
    pet: item('PET 饮料瓶', '矿泉水瓶', '透明PET饮料瓶', 'PET瓶', '透明宝特瓶', '寶特瓶', 'ペットボトル', 'PET bottle', '투명 페트병'),
    can: item('空饮料罐', '易拉罐', '铝饮料罐', '飲料缶', 'beverage can', 'drink can', 'empty beverage can', '空の飲料缶'),
    cardboard: item('干净纸板箱', '快递纸箱', '瓦楞纸箱', '纸箱', '纸板箱', '段ボール', 'cardboard box', 'clean cardboard', 'cardboard', 'Pappkarton'),
    napkin: item('沾食物的纸巾', '用过的餐巾纸', '沾油餐巾纸', 'food-soiled napkin', 'used paper napkin'),
    glass: item('无押金玻璃包装瓶', '无押金玻璃瓶', 'non-deposit glass bottle', 'Glasflasche ohne Pfand'),
    ceramic: item('碎陶瓷', '碎陶瓷碗', 'broken ceramic bowl'),
    deposit: item('带押金标志的饮料容器', '新加坡押金饮料瓶', 'deposit-marked beverage container'),
  },
  groups: [
    {id: 'jp', name: '日本', areas: [
      {id: 'jp-shinjuku', name: '东京都·新宿区（新宿区）', guide: shinjuku, collection: 'https://www.city.shinjuku.lg.jp/seikatsu/file09_01_00001.html',
        context: '新宿区的家庭投放指引。按町名、丁目核对收运日；使用楼栋指定的集积所。',
        rules: {
          can: rule('资源 · 罐', '倒空并简单冲洗。罐单独装入看得见内容的袋，放到指定集积所；楼栋有指定罐类回收容器时，按现场指引投放。', shinjuku),
          pet: rule('资源 · PET 瓶', '倒空并冲洗，去掉盖和标签，盖与标签归资源塑料。瓶身单独装透明或半透明袋；楼栋使用指定 PET 回收网时按其要求。', shinjuku),
        }},
      {id: 'jp-yokohama', name: '神奈川县·横滨市（横浜市）', guide: yokohama, collection: 'https://www.city.yokohama.lg.jp/kurashi/sumai-kurashi/gomi-recycle/gomi/shushuyobi/',
        context: '横滨市的家庭投放指引。收运日按区、町和收集点核对。',
        rules: {
          can: rule('罐・瓶・PET 瓶', '倒空、轻轻冲洗，不要压扁。用半透明袋与其他饮料罐、玻璃瓶及 PET 瓶一起投放。', yokohama),
          pet: rule('罐・瓶・PET 瓶', '去盖、去标签，轻轻冲洗并压扁瓶身。瓶身以半透明袋与罐、玻璃瓶一起投放；盖和标签按塑料资源指引处理。', yokohama),
        }},
      {id: 'jp-osaka', name: '大阪府·大阪市（大阪市）', guide: osaka, collection: 'https://www.city.osaka.lg.jp/kankyo/page/0000370521.html',
        context: '大阪市的家庭投放指引。部分地区的 PET 瓶另由社区回收，日期和点位需单独核对。',
        rules: {
          can: rule('资源垃圾（資源ごみ）', '倒空并简单冲洗，尽量压扁。资源垃圾收运日，用看得见内容的袋按当地指引投放。', osaka),
          pet: rule('资源垃圾／PET 社区回收', '倒空、简单冲洗，去盖和标签，尽量压扁。盖和标签归塑料资源。先核对所在地区是否使用单独的 PET 社区回收。', 'https://www.city.osaka.lg.jp/kankyo/page/0000480794.html'),
        }},
      {id: 'jp-kyoto', name: '京都府·京都市（京都市）', guide: kyoto, collection: 'https://www.city.kyoto.lg.jp/kankyo/page/0000000509.html',
        context: '京都市的家庭投放指引。不同町的收运日期请查市政府地图。',
        rules: {
          can: rule('罐・瓶・PET 瓶', '倒空并冲洗，不要压扁。与玻璃瓶、PET 瓶放入京都市指定的透明资源垃圾袋。', kyoto),
          pet: rule('罐・瓶・PET 瓶', '去盖、去标签，倒空并冲洗，不要压扁。瓶身同罐、玻璃瓶放入京都市指定的透明资源垃圾袋。', kyoto),
        }},
      {id: 'jp-fukuoka', name: '福冈县·福冈市（福岡市）', guide: 'https://kateigomi-bunbetsu.city.fukuoka.lg.jp/',
        context: '福冈市的家庭投放指引。以市站和住处说明核对收运安排。',
        rules: {
          can: rule('不可燃垃圾（燃えないごみ）', '倒空后放入福冈市指定的不可燃垃圾袋，不与 PET 瓶同袋。', fukuokaCan),
          pet: rule('空玻璃瓶・PET 瓶', '倒空冲洗，去盖和标签，瓶身横向压扁后放入指定的空玻璃瓶・PET 瓶袋。盖和标签归可燃垃圾。', fukuokaPet),
        }},
      ...japanExpansion,
    ]},
    {id: 'cn', name: '中国大陆', areas: [
      {id: 'cn-shanghai', name: '上海市', guide: shanghai, context: '按上海市官方投放指引；投放点与时间以小区安排为准。',
        rules: {
          can: rule('可回收物', '按金属瓶罐投到可回收物收集容器。', shanghai),
          pet: rule('可回收物', '日用饮料塑料瓶按废塑料投入可回收物收集容器。', shanghai),
          ceramic: rule('干垃圾', '碎陶瓷按陶瓷制品投到干垃圾收集容器。', shanghai),
        }},
      ...mainlandExpansion,
      {id: 'cn-legacy', name: '旧版查询（历史词库，仅参考）', legacy: true},
    ]},
    {id: 'tw', name: '台湾', areas: [
      {id: 'tw-taipei', name: '台北市', guide: taipei, context: '台北市一般垃圾使用专用袋；资源回收另收，路线和时间以当地公告为准。',
        rules: {
          pet: rule('资源回收 · 宝特瓶', '倒空并冲洗，可压扁以减少体积；单独作为资源回收交给回收车，不放入一般垃圾专用袋。', taipeiBottles),
          can: rule('资源回收 · 金属罐', '另作为资源回收交给回收车，不放入一般垃圾专用袋。', taipei),
        }},
    ]},
    {id: 'kr', name: '韩国', areas: [
      {id: 'kr-seoul-gangnam', name: '首尔·江南区（강남구）', guide: gangnam,
        context: '江南区家庭回收指引。区网页按住宅类型列说明，公寓收运时间请核对物业安排。',
        rules: {
          pet: rule('透明 PET 瓶单独回收', '透明矿泉水或饮料 PET 瓶与其他塑料分开投放。各住宅类型的投放时间请查江南区指引。', gangnam),
        }},
    ]},
    {id: 'de', name: '德国', areas: [
      {id: 'de-berlin', name: '柏林（Berlin）', guide: berlinPaper,
        context: '柏林市政清洁公司 BSR 的家庭分流指引。收集容器和位置以住处安排为准。',
        rules: {
          cardboard: rule('蓝色纸类回收桶', '干净纸箱折平后投蓝色纸类回收桶，不混入沾污的纸包装。', berlinPaper),
          glass: rule('按颜色回收旧玻璃包装', '无押金包装玻璃瓶按现场标注的颜色投入旧玻璃收集容器。带押金瓶走退瓶网络。', berlinGlass),
        }},
    ]},
    {id: 'us', name: '美国', areas: [
      {id: 'us-nyc', name: '纽约市（New York City）', guide: nyc, collection: 'https://portal.311.nyc.gov/article/?kanumber=KA-01801',
        context: '纽约市居民须分开回收；厨余、庭院废料和沾食物的纸需全市单独分流。查地址确认收运日。',
        rules: {
          cardboard: rule('纸类与纸板回收', '纸板与其他纸类一起放入有标签的回收容器或透明袋，也可折平捆扎放在旁边；不要拿纸箱当回收容器。', nyc),
          napkin: rule('堆肥收集（Composting）', '沾食物的纸巾与厨余一起放入带盖、标明堆肥用途的容器或市政棕色桶。', nyc),
        }},
      {id: 'us-san-francisco', name: '旧金山市（San Francisco）', guide: sf,
        context: '旧金山市有强制回收和堆肥分类规定；具体收运安排以地址为准。',
        rules: {
          cardboard: rule('蓝色回收桶', '折平干净、干燥的纸板箱后投入蓝色回收桶。沾油或残留食物的部分不能投蓝桶。', sfCardboard),
          napkin: rule('绿色堆肥桶', '沾食物的纸餐巾投入绿色堆肥桶，不投蓝色回收桶。', sfFaq),
        }},
    ]},
    {id: 'sg', name: '新加坡', areas: [
      {id: 'sg-singapore', name: '新加坡（全国官方指南）', guide: singapore,
        context: '这里提供回收与押金容器指南，不标为住户普遍强制分类。',
        rules: {
          cardboard: rule('蓝色回收桶', '干净纸板可放入蓝色回收桶；有食物残渣或无法清理的不要混入回收。', singapore),
          deposit: rule('押金容器退回点', '仅对带押金标志的合资格饮料容器，按官方说明送往退回点，符合条件可退 10 新加坡分。', singaporeDeposit),
        }},
    ]},
    ...internationalExpansion,
  ],
};
