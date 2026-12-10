// Added city packs. These are household examples, not general national rules.
const rule = (category, action, url) => ({category, action, url});
const city = (id, name, guide, context, rules, collection) => ({id, name, guide, context, rules, collection});
const sapporo = 'https://www.city.sapporo.jp/s066/18337.html';
const sendai = 'https://www.city.sendai.jp/haiki-shido/kurashi/machi/genryo/gomi/wakekata/dashikata.html';
const nagoyaPet = 'https://www.city.nagoya.jp/kurashi/gomi/1012183/1035058/1012208.html';
const nagoyaCan = 'https://www.city.nagoya.jp/kurashi/gomi/1012183/1035058/1012210.html';
const kobe = 'https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/bunbetsukubun/hinmokugoto/kan-bin.html';
const hiroshima = 'https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026095/1026096/1003182.html';
const naha = 'https://www.city.naha.okinawa.jp/kurasitetuduki/gomi-recycling/1001934/1007525/1001940.html';
const shibuya = 'https://www.city.shibuya.tokyo.jp/kurashi/gomi/recycle/sigen_gomi.html';
const setagayaPet = 'https://www.city.setagaya.lg.jp/02241/400.html';
const setagayaCan = 'https://www.city.setagaya.lg.jp/02241/399.html';
const niigata = 'https://www.city.niigata.lg.jp/kurashi/gomi/gomishigen/gomidasi/niigata/bottle.html';
const kanazawa = 'https://www4.city.kanazawa.lg.jp/soshikikarasagasu/gomigenryosuishinka/gyomuannai/1/3/3/5537.html';
const kanazawaCan = 'https://www4.city.kanazawa.lg.jp/soshikikarasagasu/gomigenryosuishinka/gyomuannai/1/3/3/5536.html';
const takamatsu = 'https://www.city.takamatsu.kagawa.jp/kurashi/kurashi/gomi/dashikata/bunbetsu/kan.html';
const beijing = 'https://csglw.beijing.gov.cn/zwxx/2024zcwj/202405/t20240517_3687034.html';
const beijingItems = 'https://wjw.beijing.gov.cn/wjwh/ztzl/awjk/awjkagws/202112/t20211210_2558622.html';
const hk = 'https://www.wastereduction.gov.hk/zh-hk/recycling-faq/greencommunity-faq';
const paris = 'https://www.paris.fr/pages/que-devient-le-contenu-de-mon-bac-jaune-36008';
const toronto = 'https://www.circularmaterials.ca/resident-communities/toronto/';
const camden = 'https://www.camden.gov.uk/en/recycling-plastics';
const camdenLeaflet = 'https://www.camden.gov.uk/documents/d/guest/houses-or-houses-divided-into-flats-2026-27-camden-veolia-annual-service-leaflet-pdf-pdf#page=2';
const sydney = 'https://www.cityofsydney.nsw.gov.au/waste-recycling-services/recycle-household-items';
const municipal = '家庭垃圾规则，收运日随地址而异，按官方入口核对。';

export const japanExpansion = [
  city('jp-sapporo','北海道·札幌市（札幌市）',sapporo,municipal,{
    can:rule('罐・瓶・PET 瓶','倒空并冲洗，不压扁。与符合条件的玻璃瓶、PET 瓶放入同一个透明或半透明袋。',sapporo),
    pet:rule('罐・瓶・PET 瓶','倒空并冲洗，盖和标签归容器包装塑料。瓶身不压扁，与罐和瓶一起装透明或半透明袋。',sapporo),
  },'https://www.city.sapporo.jp/kurashi/seiso/gomi/calendar/ku/index.html'),
  city('jp-sendai','宫城县·仙台市（仙台市）',sendai,municipal,{
    can:rule('罐・瓶・PET 瓶类','倒空并冲洗，不压扁；直接投进收集点的黄色容器，不装袋。',sendai),
    pet:rule('罐・瓶・PET 瓶类','去盖、去标签，倒空冲洗并压扁，直接投进收集点黄色容器，不装袋。塑料盖和标签归塑料资源。',sendai),
  },'https://www.city.sendai.jp/haiki-shido/kurashi/machi/genryo/gomi/yobi/ichiran.html'),
  city('jp-shibuya','东京都·涩谷区（渋谷区）',shibuya,municipal,{
    can:rule('资源 · 罐','倒空并冲洗。资源收集日按类别单独装入能看到内容的袋。',shibuya),
    pet:rule('资源 · PET 瓶','去盖和标签后冲洗、压扁，瓶身在资源收集日单独装入看得见内容的袋。塑料盖和标签按塑料分类。',shibuya),
  },'https://www.city.shibuya.tokyo.jp/kurashi/gomi/kateigomi/gomid.html'),
  city('jp-setagaya','东京都·世田谷区（世田谷区）',setagayaPet,municipal,{
    can:rule('资源 · 罐','倒空、冲洗并沥干，可压时轻压。单独投入蓝色回收容器；没有指定容器时使用单独的透明或半透明袋。',setagayaCan),
    pet:rule('PET 瓶专门回收','去盖和标签，冲洗并轻压瓶身。PET 瓶回收日使用透明或半透明袋，与瓶罐分开。',setagayaPet),
  },'https://www.city.setagaya.lg.jp/02241/416.html'),
  city('jp-nagoya','爱知县·名古屋市（名古屋市）',nagoyaPet,'部分投放容器按区不同；请留意中川区、港区的空罐例外。',{
    can:rule('资源 · 空罐','倒空并冲洗，通常单独使用资源指定袋或不超过 45 升的无色透明袋；中川区和港区直接投入黄色篮，不装袋。',nagoyaCan),
    pet:rule('资源 · PET 瓶','去盖和标签，倒空后冲洗。PET 瓶单独用资源指定袋或不超过 45 升的无色透明袋，不用半透明袋。',nagoyaPet),
  },'https://www.city.nagoya.jp/kurashi/gomi/1012183/1037098.html'),
  city('jp-kobe','兵库县·神户市（神戸市）',kobe,municipal,{
    can:rule('罐・瓶・PET 瓶','倒空并轻轻冲洗，用印有蓝字的市指定袋同符合条件的瓶和 PET 瓶投放。',kobe),
    pet:rule('罐・瓶・PET 瓶','去盖、去标签，倒空后冲洗。能轻松压扁时尽量压扁，再放进印有蓝字的市指定袋。',kobe),
  },'https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/calendar/index.html'),
  city('jp-hiroshima','广岛县·广岛市（広島市）',hiroshima,municipal,{
    can:rule('资源垃圾','倒空并冲洗，按资源垃圾装在结实袋中，与有害垃圾分开。',hiroshima),
    pet:rule('PET 瓶','去盖、去标签，瓶身冲洗并压扁，与可回收塑料分别装袋；不要把小袋套进大袋。',hiroshima),
  },'https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1036671/index.html'),
  city('jp-naha','冲绳县·那霸市（那覇市）',naha,municipal,{
    can:rule('资源化物 · 罐','倒空并冲洗，尽量压扁，按品类单独用透明袋投放。',naha),
    pet:rule('资源化物 · PET 瓶','去盖去标签，倒空、冲洗并尽量压扁，单独装透明袋。塑料瓶盖按可燃垃圾处理。',naha),
  },'https://www.city.naha.okinawa.jp/kurasitetuduki/gomi-recycling/1001934/1008614.html'),
  city('jp-niigata','新潟县·新潟市（新潟市）',niigata,municipal,{
    can:rule('饮食用罐','倒空，取下可拆的盖并简单冲洗。用无色透明或半透明袋，与 PET 瓶分开投放。','https://www.city.niigata.lg.jp/kurashi/gomi/gomishigen/gomidasi/niigata/can.html'),
    pet:rule('PET 瓶专门回收','去盖，能剥下的标签剥掉，倒空冲洗。盖和标签按有塑料标识的容器包装处理；瓶身单独用无色透明或半透明袋。',niigata),
  },'https://www.city.niigata.lg.jp/kurashi/gomi/gomishigen/gomidasi/gomi_calemder/index.html'),
  city('jp-kanazawa','石川县·金泽市（金沢市）',kanazawa,municipal,{
    can:rule('罐类回收','倒空冲洗，不压扁；投指定收集点用于罐类的容器或袋。',kanazawaCan),
    pet:rule('PET 瓶专门回收','去盖、去除容易剥下的标签，倒空冲洗，尽量压扁后投指定 PET 容器。取下的可回收塑料盖和标签按塑料容器包装处理。',kanazawa),
  },'https://www4.city.kanazawa.lg.jp/soshikikarasagasu/gomigenryosuishinka/gyomuannai/1/3/2/7597.html'),
  city('jp-takamatsu','香川县·高松市（高松市）',takamatsu,municipal,{
    can:rule('罐・瓶・PET 瓶','倒空并冲洗，与符合条件的玻璃瓶和 PET 瓶同装乳白色半透明塑料袋。',takamatsu),
    pet:rule('罐・瓶・PET 瓶','去盖、去标签，倒空后冲洗。塑料盖和标签归塑料容器包装；瓶身与罐、瓶同装乳白色半透明袋。',takamatsu),
  },'https://www.city.takamatsu.kagawa.jp/kurashi/kurashi/gomi/r8_gomi_calendar.html'),
];

export const mainlandExpansion = [
  city('cn-beijing','北京市',beijing,'北京按本市分类条例投放，具体点位和时间以社区安排为准。',{
    can:rule('可回收物','空饮料金属罐按易于回收的金属制品归入可回收物。',beijingItems),
    pet:rule('可回收物','废饮料塑料瓶投入可回收物，按小区回收点说明投放。',beijingItems),
  }),
];

export const internationalExpansion = [
  {id:'hk',name:'香港',areas:[city('hk-hong-kong','香港 · 绿在区区',hk,'这是社区回收网络的接收指南，不是住家强制分类说明。',{
    can:rule('绿在区区 · 金属回收','空的铝罐或铁罐可送往绿在区区社区回收点。',hk),
    pet:rule('绿在区区 · 塑胶回收','塑胶饮料瓶可送往绿在区区社区回收点。',hk),
    cardboard:rule('绿在区区 · 废纸','干净纸箱或纸板可送往绿在区区社区回收点。',hk),
  })]},
  {id:'fr',name:'法国',areas:[city('fr-paris','巴黎市（Paris）',paris,'适用于巴黎市家庭包装回收，不代表大巴黎周边；楼里无黄桶时请查市政府列出的收集点。',{
    can:rule('黄色回收桶','空的金属饮料包装投入黄色回收桶。',paris),
    pet:rule('黄色回收桶','空塑料饮料瓶作为塑料包装投入黄色回收桶。',paris),
    cardboard:rule('黄色回收桶','干净纸板包装投入黄色回收桶，按楼内和市政府指引投放。',paris),
  })]},
  {id:'ca',name:'加拿大',areas:[city('ca-toronto','多伦多市（Toronto）',toronto,'按多伦多 2026 年起的居民回收服务指南，收运安排及住宅容器以当地服务商为准。',{
    can:rule('居民回收','饮料罐和食品罐是回收服务接受的金属包装。',toronto),
    pet:rule('居民回收','塑料饮料瓶可投入当地居民回收容器。',toronto),
    cardboard:rule('居民回收','把纸箱压平；官方指南的整理尺寸上限为 60 × 60 厘米。',toronto),
  })]},
  {id:'gb',name:'英国',areas:[city('gb-london-camden','伦敦·卡姆登区（Camden）',camden,'卡姆登区家庭回收；公寓与住宅服务可能不同，先核对住处指定容器。',{
    can:rule('家庭混合回收','空罐投入住处指定的回收桶、盒或袋。',camdenLeaflet),
    pet:rule('家庭混合回收','饮料塑料瓶放入指定回收容器，瓶盖留在瓶身上。',camden),
    cardboard:rule('家庭混合回收','干净纸箱和纸板可投入当地家庭回收；按楼栋指定方式投放。',camdenLeaflet),
  })]},
  {id:'au',name:'澳大利亚',areas:[city('au-sydney','悉尼市（City of Sydney）',sydney,'适用于 City of Sydney 市议会辖区，不覆盖大悉尼其他市议会。',{
    can:rule('黄盖回收桶','空的钢制或铝制罐散投黄色盖的回收桶，不用塑料袋包起来。',sydney),
    pet:rule('黄盖回收桶','保留饮料塑料瓶的盖和标签，空瓶散投黄盖回收桶。',sydney),
  })]},
];
