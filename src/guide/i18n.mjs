export const LOCALE_KEY = 'what-trash.locale';
export const languages = { en:'English', 'zh-CN':'简体中文', ja:'日本語' };

export function detectLocale(preferences = []) {
  for (const pref of preferences) {
    const base = typeof pref === 'string' ? pref.split(/[-_]/u)[0].toLowerCase() : '';
    if (base === 'en' || base === 'ja') return base;
    if (base === 'zh') return 'zh-CN';
  }
  return 'en';
}
export function resolveLocale(saved, preferences) {
  return Object.hasOwn(languages, saved) ? saved : detectLocale(preferences);
}

export const copy = {
  en: {
    nav:'Navigation', guide:'Sorting guide', backend:'API inspector', legacy:'Mainland archive', sourceCode:'Source code', skip:'Skip to content',
    chooseLanguage:'Website language', automatic:'Use browser language', brand:'what-trash', eyebrow:'LOCAL WASTE GUIDE',
    title:'Where does this go?', intro:'Choose where you’re throwing it away, then look up the item. Get local instructions with an official source.',
    coverage:'Pilot coverage', areas:'local jurisdictions', regions:'Choose a location', regionHint:'Use the place of disposal, not where you bought the item.',
    country:'Country or region', city:'City or district', selectCountry:'Select a country or region', selectCity:'Select a city or district',
    pickArea:'Choose a city or district to start.', lookup:'Look up an item', item:'Item name', example:'e.g. beverage can or PET bottle',
    search:'Find instructions', examples:'Try an example', ready:'Ready to look up', readyText:'Type a specific item or choose one of the examples.',
    pending:'Checking local rules…', failed:'The lookup could not load. Try again or use the local official guide.', retry:'Try again',
    known:'Sorting result', unknown:'No exact match', unknownText:'This item isn’t covered here. Check the local guide; we don’t borrow another city’s rule.',
    ambiguity:'Which type of can?', ambiguityText:'A beverage can and a spray can may go to different collections.', drink:'Empty beverage can', spray:'Spray can',
    resultSource:'View official source', localGuide:'Local official guide', schedules:'Check collection times and locations',
    within:'FOR THIS LOCATION', noSchedule:'No address-level collection calendar.', reviewed:'Rules reviewed',
    imported:'Japanese names and categories shown as published by Yokohama. Check the city guide for instructions and collection days.',
    dataExamples:'Japanese exact-name entries', jpData:'Yokohama open data', license:'Attribution license',
    disclaimer:'Limited household pilot. Not for commercial waste, hazardous items or bulky waste.',
    apiEyebrow:'DEVELOPER TOOLS', apiTitle:'Inspect a lookup', apiIntro:'Run a real request and inspect its response, source, and decision steps.',
    request:'Query the API', send:'Run request', response:'API response', waiting:'Run a request to see its HTTP status and decision steps.',
    raw:'Show raw JSON (original data)', trace:'Decision steps', catalogueFailed:'The region catalogue could not load. Refresh to try again.',
    requestFailed:'The API didn’t return a valid response. Try again.',
    validate:'Validate inputs', region:'Resolve the selected jurisdiction', can_type:'Check if the can type is specific',
    curated_exact:'Look for a reviewed exact match', yokohama_exact:'Look up Yokohama’s original dataset', official_guide:'Return the local official guide',
    accepted:'Accepted', matched:'Matched', no_match:'No match', fallback:'Fallback', needs_clarification:'Needs clarification',
    exCan:'Yokohama · Beverage can', exOsaka:'Osaka · Same item', exImport:'Yokohama · Official dataset', exUnknown:'Nagoya · No match', exAmbiguous:'Yokohama · Ambiguous can',
    archiveEyebrow:'HISTORICAL REFERENCE', archiveTitle:'Mainland China archive', archiveIntro:'A historical Chinese-language lookup, not an up-to-date source for a particular city.',
    archiveHint:'Search in Chinese. Results are preserved in their original wording.', archiveResult:'Archive response', archiveEmpty:'No result in the archive.',
    archivePlaceholder:'e.g. 苹果核',
  },
  'zh-CN': {
    nav:'页面导航', guide:'垃圾分类', backend:'后端调试', legacy:'中国大陆旧版', sourceCode:'源代码', skip:'跳到正文',
    chooseLanguage:'网页语言', automatic:'跟随浏览器语言', brand:'what-trash', eyebrow:'当地垃圾投放指南',
    title:'这个垃圾，怎么扔？', intro:'先选实际投放的市区，再查物品。结果附当地官方出处。',
    coverage:'试点覆盖', areas:'个投放地区', regions:'选择投放地', regionHint:'按实际丢弃的地方选，而不是购买地。',
    country:'国家或地区', city:'城市或区', selectCountry:'选择国家或地区', selectCity:'选择城市或区',
    pickArea:'先选择城市或区。', lookup:'查询物品', item:'物品名称', example:'例如：空饮料罐、PET 饮料瓶',
    search:'查投放方法', examples:'试试示例', ready:'可以开始查询', readyText:'输入具体物品名称，或点一个示例。',
    pending:'正在查当地规则…', failed:'暂时查不到。可以重试，或查看当地官方指南。', retry:'重试',
    known:'投放结果', unknown:'没有精确匹配', unknownText:'这里尚未收录该物品。请查看当地官方指南，不以其他城市的规则代答。',
    ambiguity:'是哪一种罐？', ambiguityText:'饮料罐和喷雾罐的投放方式可能不同。', drink:'空饮料罐', spray:'喷雾罐',
    resultSource:'查看官方依据', localGuide:'当地官方指南', schedules:'核对收运时间与地点',
    within:'当前投放地', noSchedule:'不提供地址级收运日历。', reviewed:'规则核对日期',
    imported:'此条显示横滨市官方日文原名和分类。投放方法及日期请看市政府指南。',
    dataExamples:'条日文原名可查', jpData:'横滨市开放数据', license:'署名许可',
    disclaimer:'仅涵盖部分家庭垃圾，不适用于商用垃圾、危险品或大件垃圾。',
    apiEyebrow:'开发工具', apiTitle:'检查一次查询', apiIntro:'发送真实接口请求，查看返回值、数据来源，以及后端是怎么判断的。',
    request:'发起接口请求', send:'发送请求', response:'接口响应', waiting:'发送一条请求后，这里会显示 HTTP 状态和判断步骤。',
    raw:'展开实际 JSON（原始数据）', trace:'判断步骤', catalogueFailed:'地区目录暂不可用，请刷新重试。',
    requestFailed:'接口没有返回有效响应，请重试。',
    validate:'验证输入', region:'只加载选中的市区', can_type:'确认是否已指明罐的类型',
    curated_exact:'查找人工核对的精确词条', yokohama_exact:'查找横滨官方原始数据', official_guide:'返回当地官方指南',
    accepted:'通过', matched:'命中', no_match:'未命中', fallback:'回退', needs_clarification:'需要确认',
    exCan:'横滨 · 空饮料罐', exOsaka:'大阪 · 同一个物品', exImport:'横滨 · 官方词库', exUnknown:'名古屋 · 无匹配', exAmbiguous:'横滨 · 没说清的罐',
    archiveEyebrow:'历史资料', archiveTitle:'中国大陆旧版词库', archiveIntro:'原中文历史词库，不代表任何一个城市当前的投放规定。',
    archiveHint:'请用中文查询。结果保留历史原文。', archiveResult:'旧词库结果', archiveEmpty:'旧词库无结果。',
    archivePlaceholder:'例如：苹果核',
  },
  ja: {
    nav:'ナビゲーション', guide:'分別ガイド', backend:'API 確認', legacy:'中国本土の旧版', sourceCode:'ソースコード', skip:'本文へ移動',
    chooseLanguage:'表示言語', automatic:'ブラウザーの言語を使用', brand:'what-trash', eyebrow:'地域のごみ分別ガイド',
    title:'これは、何ごみ？', intro:'ごみを出す地域を選び、品目を検索。自治体の案内と一緒に分別方法を確認できます。',
    coverage:'試験版の対象', areas:'地域', regions:'ごみを出す地域', regionHint:'購入した場所ではなく、実際にごみを出す場所を選んでください。',
    country:'国・地域', city:'市・区', selectCountry:'国・地域を選択', selectCity:'市・区を選択',
    pickArea:'まず市・区を選んでください。', lookup:'品目を検索', item:'品目名', example:'例：飲料缶、ペットボトル',
    search:'出し方を調べる', examples:'検索例', ready:'検索できます', readyText:'品目名を入力するか、検索例を選んでください。',
    pending:'地域のルールを確認中…', failed:'確認できませんでした。再試行するか、自治体の案内をご確認ください。', retry:'再試行',
    known:'分別結果', unknown:'一致する品目がありません', unknownText:'未収録の品目です。他の自治体のルールは表示しません。お住まいの地域の案内を確認してください。',
    ambiguity:'どの種類の缶ですか？', ambiguityText:'飲料缶とスプレー缶は、出し方が異なる場合があります。', drink:'空の飲料缶', spray:'スプレー缶',
    resultSource:'公式の出典を見る', localGuide:'自治体の公式案内', schedules:'収集日・集積場所を確認',
    within:'選択中の地域', noSchedule:'住所別の収集カレンダーはありません。', reviewed:'ルール確認日',
    imported:'横浜市の公開データから品目名と分別区分を原文で表示しています。出し方や収集日は市の案内をご覧ください。',
    dataExamples:'件の日本語品目名', jpData:'横浜市オープンデータ', license:'表示ライセンス',
    disclaimer:'家庭ごみの一部が対象です。事業ごみ、危険物、粗大ごみには対応していません。',
    apiEyebrow:'開発者向け', apiTitle:'検索の流れを確認', apiIntro:'実際の API にリクエストし、応答・出典・判定手順を確認できます。',
    request:'API に問い合わせる', send:'リクエストを送信', response:'API の応答', waiting:'リクエストを送ると、HTTP ステータスと判定手順が表示されます。',
    raw:'実際の JSON（原文）を表示', trace:'判定手順', catalogueFailed:'地域一覧を取得できません。再読み込みしてください。',
    requestFailed:'有効な応答を取得できませんでした。再試行してください。',
    validate:'入力を検証', region:'選択した自治体を特定', can_type:'缶の種類が指定されているか確認',
    curated_exact:'確認済みの品目と照合', yokohama_exact:'横浜市の公開データと照合', official_guide:'自治体の公式案内を返す',
    accepted:'有効', matched:'一致', no_match:'一致なし', fallback:'公式案内へ', needs_clarification:'種類の確認が必要',
    exCan:'横浜 · 空の飲料缶', exOsaka:'大阪 · 同じ品目', exImport:'横浜 · 公式データ', exUnknown:'名古屋 · 一致なし', exAmbiguous:'横浜 · 種類不明の缶',
    archiveEyebrow:'過去の参考情報', archiveTitle:'中国本土の旧版辞典', archiveIntro:'過去の中国語辞典です。現在の自治体のルールを示すものではありません。',
    archiveHint:'中国語で検索してください。結果は原文のまま表示します。', archiveResult:'旧版の結果', archiveEmpty:'旧版辞典に該当する品目はありません。',
    archivePlaceholder:'例：苹果核',
  },
};
