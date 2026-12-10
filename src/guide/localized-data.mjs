// Display translations only. The municipal catalogue remains the source of rules and URLs.
import { catalogue } from './catalogue.mjs';

const pairs = text => Object.fromEntries(text.trim().split('\n').map(line => {
  const [key, en, ja] = line.split('|');
  if (!key || !en || !ja) throw new Error('Invalid catalogue translation: ' + key);
  return [key, { en, ja }];
}));
const groups = pairs(`
jp|Japan|日本
cn|Mainland China|中国本土
tw|Taiwan|台湾
kr|South Korea|韓国
de|Germany|ドイツ
us|United States|アメリカ合衆国
sg|Singapore|シンガポール
hk|Hong Kong|香港
fr|France|フランス
ca|Canada|カナダ
gb|United Kingdom|イギリス
au|Australia|オーストラリア`);
const areas = pairs(`
jp-shinjuku|Shinjuku City, Tokyo|東京都新宿区
jp-yokohama|Yokohama, Kanagawa|神奈川県横浜市
jp-osaka|Osaka City, Osaka|大阪府大阪市
jp-kyoto|Kyoto City, Kyoto|京都府京都市
jp-fukuoka|Fukuoka City, Fukuoka|福岡県福岡市
jp-sapporo|Sapporo, Hokkaido|北海道札幌市
jp-sendai|Sendai, Miyagi|宮城県仙台市
jp-shibuya|Shibuya City, Tokyo|東京都渋谷区
jp-setagaya|Setagaya City, Tokyo|東京都世田谷区
jp-nagoya|Nagoya, Aichi|愛知県名古屋市
jp-kobe|Kobe, Hyogo|兵庫県神戸市
jp-hiroshima|Hiroshima City, Hiroshima|広島県広島市
jp-naha|Naha, Okinawa|沖縄県那覇市
jp-niigata|Niigata City, Niigata|新潟県新潟市
jp-kanazawa|Kanazawa, Ishikawa|石川県金沢市
jp-takamatsu|Takamatsu, Kagawa|香川県高松市
cn-shanghai|Shanghai|上海市
cn-beijing|Beijing|北京市
cn-legacy|Historical lookup (reference only)|旧版検索（参考用）
tw-taipei|Taipei City|台北市
kr-seoul-gangnam|Gangnam-gu, Seoul|ソウル特別市・江南区
de-berlin|Berlin|ベルリン市
us-nyc|New York City|ニューヨーク市
us-san-francisco|San Francisco|サンフランシスコ市
sg-singapore|Singapore (national guide)|シンガポール（全国の案内）
hk-hong-kong|Hong Kong · GREEN@COMMUNITY|香港・地域回収拠点（綠在區區）
fr-paris|City of Paris|パリ市
ca-toronto|Toronto|トロント市
gb-london-camden|London Borough of Camden|ロンドン・カムデン区
au-sydney|City of Sydney|シドニー市`);
const items = pairs(`
pet|PET drink bottle|飲料用ペットボトル
can|Empty beverage can|空の飲料缶
cardboard|Clean cardboard box|きれいな段ボール箱
napkin|Food-soiled paper napkin|食べ物で汚れた紙ナプキン
glass|Non-deposit glass bottle|デポジットのないガラスびん
ceramic|Broken ceramic ware|割れた陶磁器
deposit|Deposit-marked drink container|デポジットマーク付き飲料容器`);
const contexts = pairs(`
jp-shinjuku|For Shinjuku households. Check the collection day by neighborhood and chōme; use your building’s designated collection point.|新宿区の家庭向け。収集日は町名・丁目ごとに確認し、建物で指定された集積所を利用してください。
jp-yokohama|For Yokohama households. Check your collection day by ward, neighborhood and collection point.|横浜市の家庭向け。収集日は区・町名・集積場所ごとに確認してください。
jp-osaka|For Osaka households. Some areas collect PET bottles separately through community programs; check their dates and locations.|大阪市の家庭向け。一部の地域ではペットボトルを地域で別途回収しています。日程と場所を確認してください。
jp-kyoto|For Kyoto households. Find your neighborhood’s collection days on the city map.|京都市の家庭向け。町ごとの収集日は市の地図で確認してください。
jp-fukuoka|For Fukuoka households. Check the city website and the instructions for your residence for collection details.|福岡市の家庭向け。収集方法や日程は市の案内とお住まいの案内を確認してください。
jp-common|Household rules. Collection days vary by address; check the official guide.|家庭ごみが対象です。収集日は住所によって異なるため、公式案内で確認してください。
jp-nagoya|Containers vary by ward. Note the empty-can exception in Nakagawa and Minato wards.|区によって出す容器が異なります。中川区・港区の空き缶の出し方にご注意ください。
cn-shanghai|Shanghai’s official household guide applies. Your residential community sets collection points and times.|上海市の公式案内に従ってください。回収場所と時間はお住まいの集合住宅・地域の案内を確認してください。
cn-beijing|Follow Beijing’s sorting regulations; check with your residential community for collection locations and times.|北京市の分別条例に従い、回収場所と時間はお住まいの地域で確認してください。
tw-taipei|Taipei uses designated bags for general waste. Recycling is collected separately; check local notices for routes and times.|台北市では一般ごみに専用袋を使用します。資源物は別回収です。ルートや時間は地域の案内で確認してください。
kr-seoul-gangnam|Gangnam’s household recycling guide varies by housing type. For apartments, check collection times with your building manager.|江南区の家庭向け案内は住居形態別です。集合住宅の回収時間は管理者に確認してください。
de-berlin|Household guidance from Berlin’s municipal waste service, BSR. Check your residence for the bins and their locations.|ベルリン市の清掃事業者BSRの家庭向け案内です。容器の種類と場所はお住まいの建物で確認してください。
us-nyc|NYC residents must separate recyclables. Food scraps, yard waste and food-soiled paper must also be separated citywide. Look up the collection day for your address.|ニューヨーク市では資源物の分別が義務です。生ごみ、庭ごみ、食べ物で汚れた紙も全市で分けて出します。収集日は住所ごとに確認してください。
us-san-francisco|San Francisco requires separate recycling and compost collection. Pickup arrangements depend on the address.|サンフランシスコ市では資源物と堆肥化するごみの分別が義務です。収集方法は住所によって異なります。
sg-singapore|Guidance on recycling and the beverage-container deposit scheme; not a statement that all household sorting is mandatory.|資源回収と飲料容器デポジット制度の案内です。すべての家庭に一律の分別義務があるという意味ではありません。
hk-hong-kong|Acceptance guide for community recycling points, not a household sorting mandate.|地域回収拠点で受け入れる品目の案内です。家庭での分別義務を示すものではありません。
fr-paris|For household packaging within the City of Paris, not the wider metropolitan area. If your building has no yellow bin, check the city’s collection-point list.|パリ市内の家庭の容器包装が対象です。周辺自治体には適用されません。建物に黄色の容器がない場合は市の回収拠点を確認してください。
ca-toronto|Based on Toronto’s residential recycling guide from 2026. Check your local service provider for pickup arrangements and containers.|トロント市の2026年からの家庭向け回収案内に基づきます。収集日や容器は地域の回収事業者に確認してください。
gb-london-camden|Household recycling in Camden. Apartment and house services may differ; check the container assigned to your residence.|カムデン区の家庭向け案内です。集合住宅と戸建てでは回収方法が異なることがあるため、指定容器を確認してください。
au-sydney|Applies only to the City of Sydney council area, not to other councils in Greater Sydney.|シドニー市議会の管轄区域のみが対象です。シドニー都市圏の他の自治体には適用されません。`);
const categories = pairs(`
资源 · 罐|Recyclables · cans|資源：缶
资源 · PET 瓶|Recyclables · PET bottles|資源：ペットボトル
罐・瓶・PET 瓶|Cans, glass bottles and PET bottles|缶・びん・ペットボトル
罐・瓶・PET 瓶类|Cans, glass bottles and PET bottles|缶・びん・ペットボトル類
资源垃圾（資源ごみ）|Recyclable waste|資源ごみ
资源垃圾／PET 社区回收|Recyclable waste or community PET collection|資源ごみ／ペットボトルの地域回収
不可燃垃圾（燃えないごみ）|Non-burnable waste|燃えないごみ
空玻璃瓶・PET 瓶|Empty glass bottles and PET bottles|空きびん・ペットボトル
PET 瓶专门回收|Separate PET bottle collection|ペットボトルの分別回収
资源 · 空罐|Recyclables · empty cans|資源：空き缶
资源垃圾|Recyclable waste|資源ごみ
PET 瓶|PET bottles|ペットボトル
资源化物 · 罐|Recyclables · cans|資源化物：缶
资源化物 · PET 瓶|Recyclables · PET bottles|資源化物：ペットボトル
饮食用罐|Food and beverage cans|飲食用缶
罐类回收|Can recycling|缶類の回収
可回收物|Recyclables|資源物
干垃圾|Dry residual waste|乾ごみ（上海の残余ごみ）
资源回收 · 宝特瓶|Recycling · PET bottles|資源回収：ペットボトル
资源回收 · 金属罐|Recycling · metal cans|資源回収：金属缶
透明 PET 瓶单独回收|Separate collection for clear PET bottles|透明ペットボトルの分別回収
蓝色纸类回收桶|Blue paper bin|青色の古紙回収容器
按颜色回收旧玻璃包装|Glass packaging recycling by color|色別のガラス容器回収
纸类与纸板回收|Paper and cardboard recycling|紙・段ボール回収
堆肥收集（Composting）|Compost collection|堆肥化用回収
蓝色回收桶|Blue recycling bin|青色の資源回収容器
绿色堆肥桶|Green compost bin|緑色の堆肥化用容器
押金容器退回点|Deposit-container return point|デポジット容器返却拠点
绿在区区 · 金属回收|GREEN@COMMUNITY · metals|綠在區區：金属類
绿在区区 · 塑胶回收|GREEN@COMMUNITY · plastics|綠在區區：プラスチック
绿在区区 · 废纸|GREEN@COMMUNITY · paper|綠在區區：古紙
黄色回收桶|Yellow recycling bin|黄色の資源回収容器
居民回收|Residential recycling|家庭向け資源回収
家庭混合回收|Mixed household recycling|家庭の混合資源回収
黄盖回收桶|Yellow-lid recycling bin|黄色いふたの資源回収容器`);
const actions = pairs(`
jp-shinjuku/can|Empty and rinse briefly. Bag cans separately in a see-through bag at the designated collection point; if your building provides a can container, follow the instructions there.|中を空にして軽くすすぎ、中身の見える袋に缶だけを入れ、指定の集積所へ。建物に缶用の容器があれば現地の案内に従います。
jp-shinjuku/pet|Empty and rinse. Remove caps and labels for recyclable plastics. Bag bottles separately in a clear or translucent bag, or follow your building’s instructions for its PET collection net.|中を空にしてすすぎ、キャップとラベルは資源プラスチックへ。ボトルだけを透明・半透明の袋に入れます。建物指定の回収ネットがある場合はその案内に従います。
jp-yokohama/can|Empty and rinse lightly. Do not crush. Put in a translucent bag with other drink cans, glass bottles and PET bottles.|中を空にして軽くすすぎ、つぶさずに他の飲料缶・びん・ペットボトルと一緒に半透明の袋に入れます。
jp-yokohama/pet|Remove cap and label, rinse lightly and flatten the bottle. Bag it with cans and glass bottles in a translucent bag. Follow the plastic recycling guide for caps and labels.|キャップとラベルを外し、軽くすすいでボトルをつぶします。缶・びんと一緒に半透明の袋へ。キャップとラベルはプラスチック資源の案内に従います。
jp-osaka/can|Empty and rinse briefly. Flatten if possible. On recycling day, put out in a see-through bag according to local instructions.|中を空にして軽くすすぎ、できるだけつぶします。資源ごみの日に、中身の見える袋で地域の案内に従って出します。
jp-osaka/pet|Empty, rinse briefly, remove cap and label, and flatten if possible. Caps and labels go with recyclable plastics. Check first whether your neighborhood has separate community PET collection.|中を空にして軽くすすぎ、キャップとラベルを外して、できるだけつぶします。キャップとラベルはプラスチック資源へ。地域のペットボトル回収の対象か先に確認してください。
jp-kyoto/can|Empty and rinse; do not crush. Place with glass and PET bottles in Kyoto’s designated clear recycling bag.|中を空にしてすすぎ、つぶさずに、びん・ペットボトルと一緒に京都市指定の透明な資源ごみ袋に入れます。
jp-kyoto/pet|Remove cap and label, empty and rinse. Do not crush. Place with cans and glass bottles in Kyoto’s designated clear recycling bag.|キャップとラベルを外し、中を空にしてすすぎます。つぶさずに缶・びんと一緒に京都市指定の透明な資源ごみ袋へ。
jp-fukuoka/can|Empty and put in Fukuoka’s designated non-burnable waste bag, not in the bag for PET bottles.|中を空にして、福岡市指定の燃えないごみ袋へ。ペットボトルと同じ袋に入れません。
jp-fukuoka/pet|Empty and rinse, remove cap and label, and flatten sideways. Use the designated empty-glass-and-PET-bottle bag. Caps and labels go with burnable waste.|中を空にしてすすぎ、キャップとラベルを外し、横につぶして空きびん・ペットボトル用の指定袋に入れます。キャップとラベルは燃えるごみへ。
jp-sapporo/can|Empty and rinse. Do not crush. Place with accepted glass and PET bottles in the same clear or translucent bag.|中を空にしてすすぎ、つぶさずに、対象のびん・ペットボトルと一緒に透明または半透明の袋に入れます。
jp-sapporo/pet|Empty and rinse. Caps and labels go with plastic containers and packaging. Do not flatten the bottle; bag it with cans and glass bottles in a clear or translucent bag.|中を空にしてすすぎ、キャップとラベルは容器包装プラスチックへ。ボトルはつぶさず、缶・びんと一緒に透明または半透明の袋に入れます。
jp-sendai/can|Empty and rinse. Do not crush. Place loose in the yellow container at the collection point, not in a bag.|中を空にしてすすぎ、つぶさず、袋に入れずに集積所の黄色い容器へ直接入れます。
jp-sendai/pet|Remove cap and label, empty, rinse and flatten. Place loose in the yellow container at the collection point. Plastic caps and labels go with recyclable plastics.|キャップとラベルを外し、中を空にしてすすぎ、つぶします。袋に入れず集積所の黄色い容器へ直接入れます。プラスチック製のキャップとラベルはプラスチック資源へ。
jp-shibuya/can|Empty and rinse. Put cans in their own see-through bag on recycling day.|中を空にしてすすぎ、資源の日に缶だけを中身の見える袋に入れて出します。
jp-shibuya/pet|Remove cap and label, rinse and flatten. On recycling day, put bottles in their own see-through bag. Sort plastic caps and labels as plastics.|キャップとラベルを外し、すすいでつぶします。資源の日にボトルだけを中身の見える袋に入れて出します。プラスチック製のキャップとラベルはプラスチックへ。
jp-setagaya/can|Empty, rinse and drain. Flatten lightly if possible. Put cans separately in the blue container; where none is provided, use a separate clear or translucent bag.|中を空にしてすすぎ、水を切り、できれば軽くつぶします。缶だけを青い回収容器へ。指定容器がなければ、缶だけを透明・半透明の袋に入れます。
jp-setagaya/pet|Remove cap and label, rinse and flatten lightly. On PET collection day, use a clear or translucent bag separate from glass bottles and cans.|キャップとラベルを外し、すすいで軽くつぶします。ペットボトルの日に、びん・缶とは別の透明または半透明の袋で出します。
jp-nagoya/can|Empty and rinse. Normally use a separate designated recycling bag or a colorless clear bag of 45 L or less. In Nakagawa and Minato wards, place cans loose in the yellow basket instead.|中を空にしてすすぎます。通常は缶だけを資源用指定袋か45リットル以下の無色透明袋へ。中川区・港区では袋に入れず黄色いかごに直接入れます。
jp-nagoya/pet|Remove cap and label, empty and rinse. Use a separate designated recycling bag or a colorless clear bag of 45 L or less. Do not use a translucent bag.|キャップとラベルを外し、中を空にしてすすぎます。ボトルだけを資源用指定袋か45リットル以下の無色透明袋へ。半透明の袋は使用しません。
jp-kobe/can|Empty and rinse lightly. Put with accepted glass and PET bottles in the city’s designated bag with blue lettering.|中を空にして軽くすすぎ、対象のびん・ペットボトルと一緒に青い文字の市指定袋に入れます。
jp-kobe/pet|Remove cap and label, empty and rinse. Flatten if it is easy to do so, then use the city’s designated bag with blue lettering.|キャップとラベルを外し、中を空にしてすすぎます。簡単につぶせるものはなるべくつぶし、青い文字の市指定袋に入れます。
jp-hiroshima/can|Empty and rinse. Put in a sturdy bag for recyclables, separate from hazardous waste.|中を空にしてすすぎ、資源ごみとして丈夫な袋へ。有害ごみとは分けます。
jp-hiroshima/pet|Remove cap and label, rinse and flatten the bottle. Bag separately from recyclable plastics; do not nest small bags inside a larger bag.|キャップとラベルを外し、ボトルをすすいでつぶします。リサイクルプラとは別の袋で出し、小袋を大きな袋に入れる二重袋にはしません。
jp-naha/can|Empty and rinse. Flatten if possible and put cans in their own clear bag.|中を空にしてすすぎ、できるだけつぶして、缶だけを透明な袋に入れます。
jp-naha/pet|Remove cap and label, empty, rinse and flatten if possible. Use a separate clear bag. Plastic caps go with burnable waste.|キャップとラベルを外し、中を空にしてすすぎ、できるだけつぶします。ボトルだけを透明な袋に入れます。プラスチック製のキャップはもやすごみへ。
jp-niigata/can|Empty, remove any detachable lid and rinse briefly. Put in a colorless clear or translucent bag, separate from PET bottles.|中を空にし、外せるふたを外して軽くすすぎます。ペットボトルとは分け、無色透明または半透明の袋で出します。
jp-niigata/pet|Remove the cap and any label that peels off, then empty and rinse. Caps and labels go with plastic-marked containers and packaging. Bag bottles separately in a colorless clear or translucent bag.|キャップを外し、はがせるラベルははがして、中を空にしてすすぎます。キャップとラベルはプラマーク容器包装へ。ボトルだけを無色透明または半透明の袋で出します。
jp-kanazawa/can|Empty and rinse; do not crush. Use the can container or bag at the designated collection point.|中を空にしてすすぎ、つぶさずに、指定の集積所の缶用容器または袋に入れます。
jp-kanazawa/pet|Remove the cap and any easily removable label. Empty and rinse, flatten if possible, then place in the designated PET container. Recyclable plastic caps and labels go with plastic containers and packaging.|キャップと簡単にはがせるラベルを外し、中を空にしてすすぎます。できるだけつぶして指定のペットボトル用容器へ。外したリサイクル可能なプラスチック製のキャップとラベルは容器包装プラスチックへ。
jp-takamatsu/can|Empty and rinse. Put with accepted glass and PET bottles in the same milky-white translucent plastic bag.|中を空にしてすすぎ、対象のびん・ペットボトルと一緒に乳白色の半透明ポリ袋に入れます。
jp-takamatsu/pet|Remove cap and label, empty and rinse. Plastic caps and labels go with plastic containers and packaging. Put the bottle with cans and glass bottles in a milky-white translucent bag.|キャップとラベルを外し、中を空にしてすすぎます。プラスチック製のキャップとラベルは容器包装プラスチックへ。ボトルは缶・びんと一緒に乳白色の半透明袋に入れます。
cn-shanghai/can|Put in the recyclables container with metal cans and bottles.|金属製のびん・缶として資源物の回収容器へ。
cn-shanghai/pet|Put plastic beverage bottles in the recyclables container as waste plastic.|飲料用プラスチックボトルは廃プラスチックとして資源物の回収容器へ。
cn-shanghai/ceramic|Put broken ceramic ware in the dry residual waste container.|割れた陶磁器は陶磁器製品として乾ごみの容器へ。
cn-beijing/can|Sort empty metal drink cans as recyclable metal items.|空の金属製飲料缶はリサイクルしやすい金属製品として資源物へ。
cn-beijing/pet|Put plastic beverage bottles in the recyclables stream according to your neighborhood collection point’s instructions.|飲料用プラスチックボトルは資源物として、お住まいの地域の回収拠点の案内に従って出します。
tw-taipei/pet|Empty and rinse. You may flatten the bottle to save space. Give it to the recycling truck separately; do not put it in the designated general-waste bag.|中を空にしてすすぎ、かさを減らすためにつぶしてもかまいません。一般ごみ専用袋には入れず、資源物として回収車に渡します。
tw-taipei/can|Give cans to the recycling truck separately. Do not put them in the designated general-waste bag.|一般ごみ専用袋には入れず、資源物として回収車に渡します。
kr-seoul-gangnam/pet|Separate clear water or beverage PET bottles from other plastics. Check Gangnam’s guide for the collection time for your housing type.|透明な水・飲料用ペットボトルは他のプラスチックと分けて出します。住居形態ごとの回収時間は江南区の案内で確認してください。
de-berlin/cardboard|Flatten the clean cardboard box and put it in the blue paper bin. Do not mix in dirty paper packaging.|きれいな段ボール箱はたたんで青色の古紙回収容器へ。汚れた紙製容器包装は混ぜません。
de-berlin/glass|Sort non-deposit glass packaging into the glass collection containers by the colors shown on site. Return deposit bottles through the deposit-return network.|デポジットのないガラスびんは現地の色表示に従ってガラス回収容器へ。デポジット付きのびんは返却窓口へ。
us-nyc/cardboard|Put cardboard with other paper in a labeled recycling bin or clear bag, or flatten and bundle it beside the bin. Do not use a cardboard box as a recycling bin.|他の紙と一緒に表示付き回収容器か透明袋へ。たたんで束ね、容器の横に置くこともできます。段ボール箱自体を回収容器には使いません。
us-nyc/napkin|Put food-soiled paper napkins with food scraps in a lidded container labeled for composting or the city’s brown bin.|食べ物で汚れた紙ナプキンは生ごみと一緒に、堆肥化用と表示したふた付き容器または市の茶色い容器へ。
us-san-francisco/cardboard|Flatten clean, dry cardboard boxes and put them in the blue bin. Keep greasy sections and those with food residue out of that bin.|きれいで乾いた段ボール箱はたたんで青色の容器へ。油や食べ物が付いた部分は入れません。
us-san-francisco/napkin|Put food-soiled paper napkins in the green compost bin, not the blue recycling bin.|食べ物で汚れた紙ナプキンは緑色の堆肥化用容器へ。青色のリサイクル容器には入れません。
sg-singapore/cardboard|Clean cardboard can go in the blue recycling bin. Keep out cardboard with food scraps or contamination that cannot be removed.|きれいな段ボールは青色のリサイクル容器へ。食べ残しが付いたものや汚れを落とせないものは入れません。
sg-singapore/deposit|Only eligible drink containers bearing the deposit mark qualify. Follow the official instructions and use a return point for a refund of 10 Singapore cents if eligible.|対象はデポジットマーク付きの適格な飲料容器のみです。公式案内に従って返却拠点へ持参すると、条件を満たせば10シンガポールセントが返金されます。
hk-hong-kong/can|Empty aluminum or steel cans can be taken to a GREEN@COMMUNITY recycling point.|空のアルミ缶やスチール缶は、綠在區區の地域回収拠点へ持ち込めます。
hk-hong-kong/pet|Plastic beverage bottles can be taken to a GREEN@COMMUNITY recycling point.|飲料用プラスチックボトルは、綠在區區の地域回収拠点へ持ち込めます。
hk-hong-kong/cardboard|Clean cardboard boxes and cardboard can be taken to a GREEN@COMMUNITY recycling point.|きれいな段ボール箱や板紙は、綠在區區の地域回収拠点へ持ち込めます。
fr-paris/can|Put empty metal drink packaging in the yellow recycling bin.|空の金属製飲料容器は黄色の資源回収容器へ。
fr-paris/pet|Put empty plastic drink bottles in the yellow bin as plastic packaging.|空の飲料用プラスチックボトルはプラスチック容器包装として黄色の資源回収容器へ。
fr-paris/cardboard|Put clean cardboard packaging in the yellow bin according to building and city instructions.|きれいな段ボール製の容器包装は建物・市の案内に従って黄色の資源回収容器へ。
ca-toronto/can|Beverage and food cans are accepted as metal packaging in residential recycling.|飲料缶と食品缶は、金属製容器包装として家庭向け資源回収の対象です。
ca-toronto/pet|Put plastic drink bottles in your local residential recycling container.|飲料用プラスチックボトルは地域の家庭向け資源回収容器へ。
ca-toronto/cardboard|Flatten cardboard boxes. The official guide specifies a maximum prepared size of 60 × 60 cm.|段ボール箱はたたみます。公式案内のサイズ上限は、まとめた状態で60 × 60 cmです。
gb-london-camden/can|Put empty cans in the recycling bin, box or bag assigned to your residence.|空き缶はお住まいの建物で指定されたリサイクル容器・箱・袋へ。
gb-london-camden/pet|Put plastic beverage bottles in the designated recycling container with the cap left on.|飲料用プラスチックボトルはキャップを付けたまま指定の資源回収容器へ。
gb-london-camden/cardboard|Clean cardboard boxes and cardboard are accepted for household recycling. Follow your building’s instructions.|きれいな段ボール箱や板紙は家庭の資源回収に出せます。建物で指定された方法に従ってください。
au-sydney/can|Put empty steel or aluminum cans loose in the yellow-lid recycling bin, not in a plastic bag.|空のスチール缶やアルミ缶は、ビニール袋に入れず、黄色いふたの資源回収容器へ直接入れます。
au-sydney/pet|Leave the cap and label on the empty plastic drink bottle. Put it loose in the yellow-lid bin.|空の飲料用プラスチックボトルは、キャップとラベルを付けたまま、黄色いふたの資源回収容器へ直接入れます。`);

const language = locale => String(locale ?? '').split('-')[0].toLowerCase();
const display = (table, key, fallback, locale) => table[key]?.[language(locale)] ?? fallback;
export const groupName = (group, locale) => display(groups, group?.id, group?.name ?? '', locale);
export const areaName = (area, locale) => display(areas, area?.id, area?.name ?? '', locale);
export const itemName = (id, fallback, locale) => display(items, id, fallback ?? catalogue.items[id]?.label ?? '', locale);
export function areaContext(area, locale) {
  if (!area?.context) return '';
  const key = contexts[area.id] ? area.id : area.context === '家庭垃圾规则，收运日随地址而异，按官方入口核对。' ? 'jp-common' : area.id;
  return display(contexts, key, area.context, locale);
}
export function localRule(areaId, rule, locale) {
  if (!rule || !['en', 'ja'].includes(language(locale))) return rule;
  if (!rule.id) {
    // Item and category in these exact matches are the municipality's original Japanese.
    // Only the app's explanatory text is translated.
    if (areaId !== 'jp-yokohama') return rule;
    return {...rule, action:language(locale) === 'ja'
      ? '横浜市の公式データにある日本語の分類です。出し方と収集日は市の案内で確認してください。'
      : 'Item and category are shown in the original Japanese from Yokohama’s official data. Check the city guide for disposal instructions and collection dates.'};
  }
  return {...rule,
    item:itemName(rule.id, rule.item, locale),
    category:display(categories, rule.category, rule.category, locale),
    action:display(actions, areaId + '/' + rule.id, rule.action, locale),
  };
}
