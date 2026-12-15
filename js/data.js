/* ==========================================================================
   JOESTAR ARCHIVE — Pure JavaScript Dataset (Parts I – IX)
   All image paths are relative (./images/...) for GitHub Pages compatibility.
   ========================================================================== */

(function (global) {
  'use strict';

  const STAT_LABELS = [
    { key: 'power', zh: '破壞力', en: 'Power' },
    { key: 'speed', zh: '速度', en: 'Speed' },
    { key: 'range', zh: '射程距離', en: 'Range' },
    { key: 'stamina', zh: '持續力', en: 'Durability' },
    { key: 'precision', zh: '精密動作性', en: 'Precision' },
    { key: 'potential', zh: '成長性', en: 'Potential' },
  ];

  const QUOTE_THEMES = [
    '全部',
    '勇氣與信念',
    '決意與覺悟',
    '智謀與反擊',
    '命運與自由',
    '經典口頭禪',
  ];

  function gradeToScore(grade) {
    switch (grade) {
      case '∞':
      case 'None':
        return 5.25;
      case 'A':
        return 5;
      case 'B':
        return 4;
      case 'C':
        return 3;
      case 'D':
        return 2;
      case 'E':
        return 1;
      case '?':
      default:
        return 2.5;
    }
  }

  const JOJO_PROTAGONISTS = [
    {
      id: 'jonathan',
      partNum: 1,
      partRoman: 'PART I',
      accessionId: 'CAT. JO-01',
      universe: 'original',
      universeLabel: '舊世界線・血脈篇',
      partTitleZh: '幻影血脈',
      partTitleEn: 'Phantom Blood',
      era: '1880 – 1889',
      location: '英國・利物浦與倫敦近郊',
      protagonistZh: '喬納森・喬斯達',
      protagonistEn: 'Jonathan Joestar',
      protagonistJp: 'ジョナサン・ジョースター',
      birthYear: '1868 年 4 月 4 日',
      bloodlineRelation: '喬斯達家初代紳士・一切黃金精神的起點',
      accentColor: '#1E3A8A',
      plateImage: './images/part1_jonathan.webp',
      plateCaption:
        'Fig. 01 — 喬納森・喬斯達原畫彩圖：象徵初代喬斯達以高潔紳士氣度與太陽波紋對抗宿命黑暗。',
      summary:
        '維多利亞時代的英國貴族青年，以無懈可擊的紳士風度與炙熱的「波紋疾走」對抗化為吸血鬼的義兄迪奧・布蘭度。',
      curatorialEssay:
        '喬納森是整個喬斯達家族精神系譜的奠基者。不同於後世性格各異的子孫，他近乎古典悲劇英雄般純粹而高潔——即便面對奪走父親與一切的宿敵迪奧，他在大西洋客輪沉沒的最後一刻仍懷抱著跨越仇恨的敬意與慈悲。他以生命點燃的「黃金精神」與太陽般的波紋呼吸，成為貫穿九部史詩的靈魂核心。',
      stand: {
        hasStand: false,
        powerSystemLabel: '波紋疾走（仙道） / 後世衍生念寫替身',
        nameZh: '波紋疾走（與喬斯達念寫能力）',
        nameEn: 'Hamon (Ripple) & The Passion',
        nameJp: '波紋疾走 / ジョナサンのスタンド',
        musicalReference: '古典太陽能呼吸法（無搖滾樂典故）',
        standType: '生體呼吸法・後世於肉體覺醒遠距念寫型',
        battleCry: '山吹色波紋疾走！（サンライトイエローオーバードライブ！）',
        abilitySummary:
          '第一部時期尚未出現替身概念，喬納森向齊貝林男爵習得「波紋呼吸法」，透過規律呼吸在血液中產生與太陽光同波段的能量，能融化吸血鬼與屍生人，並透過金屬、水與花瓣傳導。第三部中 DIO 奪取喬納森肉體受箭貫穿後，其身體亦衍生出類似「隱者之紫」的荊棘念寫替身。',
        techniques: [
          {
            name: '山吹色波紋疾走（Sunlight Yellow Overdrive）',
            description:
              '將全身呼吸凝聚於雙拳，以如正午烈日般耀眼的金黃色高速連擊徹底淨化敵人，為喬納森最具代表性的必殺奧義。',
          },
          {
            name: '緋紅波紋疾走（Scarlet Overdrive）',
            description:
              '在手掌注入蘊含高熱火焰波動的波紋能量，能於瞬間瓦解迪奧「氣化冷凍法」的冰結防禦。',
          },
          {
            name: '青綠波紋疾走（Turquoise Blue Overdrive）',
            description:
              '在水中施放的高壓波紋衝擊波，曾於水下空間一舉震開水域並擊潰古代騎士布拉霍。',
          },
          {
            name: '喬斯達肉體衍生念寫替身',
            description:
              '第三部中由喬納森肉體覺醒的荊棘狀替身，無須破壞相機即可於水晶球與相片上顯現遠方血親的影像。',
          },
        ],
        forms: [
          {
            id: 'jonathan-hamon',
            label: '波紋戰士（第一部）',
            subtitle: '無替身・純粹肉體與太陽仙道巔峰',
            stats: {
              power: 'A',
              speed: 'B',
              range: 'D',
              stamina: 'A',
              precision: 'B',
              potential: 'B',
            },
            formDescription:
              '此六維圖示為館方依據波紋戰力與肉體強度所作之策展參照（原著第一部無官方替身面板），展現其近戰破壞力與驚人的意志持續力。',
          },
          {
            id: 'jonathan-vine',
            label: '衍生念寫替身（第三部記錄）',
            subtitle: '肉體受箭覺醒之荊棘念寫能力',
            stats: {
              power: 'D',
              speed: 'C',
              range: 'B',
              stamina: 'B',
              precision: 'C',
              potential: 'E',
            },
            formDescription:
              '與孫子喬瑟夫的「隱者之紫」同源的波紋具象化替身，著重於跨洲追蹤與感應血脈共鳴，不以正面近戰為主。',
          },
        ],
      },
      quotes: [
        {
          id: 'q-p1-1',
          zh: '人類的讚歌就是勇氣的讚歌！人類的偉大就是勇氣的偉大！',
          jp: '人間の賛歌は「勇気」の賛歌ッ！！人間のすばらしさは「勇気」のすばらしさ！！',
          context: '貫穿第一部《幻影血脈》的核心命題（由齊貝林傳承並由喬納森以行動印證）',
          theme: '勇氣與信念',
        },
        {
          id: 'q-p1-2',
          zh: '我的心在震動！燃燒殆盡般的炙熱！刻下吧，血液的節拍——山吹色波紋疾走！',
          jp: '震えるぞハート！燃えつきるほどヒート！！刻むぞ血液のビート！山吹き色の波紋疾走！',
          context: '迎戰布拉霍與塔卡斯時，凝聚全身波紋發動連擊的經典宣言',
          theme: '決意與覺悟',
        },
        {
          id: 'q-p1-3',
          zh: '即便明知會輸，身為真正的紳士，也有絕對不能退縮的時候！',
          jp: '勝てるとわかっているから戦うんじゃない！真の紳士は負けるとわかっていても戦わなければならない時があるんだ！',
          context: '少年時期為了守護艾莉娜與紳士的尊嚴，挺身面對強敵的初心',
          theme: '勇氣與信念',
        },
      ],
    },
    {
      id: 'joseph',
      partNum: 2,
      partRoman: 'PART II',
      accessionId: 'CAT. JO-02',
      universe: 'original',
      universeLabel: '舊世界線・血脈篇',
      partTitleZh: '戰鬥潮流',
      partTitleEn: 'Battle Tendency',
      era: '1938 – 1939（活躍至 1999）',
      location: '紐約・墨西哥・義大利威尼斯・瑞士',
      protagonistZh: '喬瑟夫・喬斯達',
      protagonistEn: 'Joseph Joestar',
      protagonistJp: 'ジョセフ・ジョースター',
      birthYear: '1920 年 9 月 27 日',
      bloodlineRelation: '喬納森之孫・空條承太郎之外祖父・東方仗助生父',
      accentColor: '#9A3412',
      plateImage: './images/part2_joseph.jpg',
      plateCaption:
        'Fig. 02 — 喬瑟夫・喬斯達原畫彩圖：翻飛戰術圍巾、西撒頭巾與橫跨波紋與替身時代的狡黠智謀。',
      summary:
        '與祖父截然不同的機智鬼才，擅長心理預測、臨場魔術與戰術撤退；以凡人之智擊敗究級生物卡茲，並在晚年覺醒替身「隱者之紫」。',
      curatorialEssay:
        '喬瑟夫改寫了熱血少年漫畫的勝負語法。當面對超越人類數千年的「柱之男」時，他從不拘泥於正面蠻力，而是將繩索、玻璃杯、鋼球與語言陷阱編織成精密的心理棋局。他亦是少數橫跨第二、三、四部的長青靈魂人物，見證了波紋時代向替身時代的歷史過渡。',
      stand: {
        hasStand: true,
        powerSystemLabel: '替身能力（兼修波紋疾走）',
        nameZh: '隱者之紫',
        nameEn: 'Hermit Purple',
        nameJp: 'ハーミットパープル',
        musicalReference: '塔羅牌大阿爾克那 09「隱者（The Hermit）」',
        standType: '遠距離資訊型・一體化荊棘替身',
        battleCry: 'OH MY GOD! / 你的下一句話是……',
        abilitySummary:
          '形如纏繞於雙臂的紫色荊棘藤蔓，本質為波紋修煉到極致後在替身層面的具象化。擅長透過相機、電視螢幕、沙地繪製進行「念寫」，精準定位遠方人物、弱點與隱藏路線；亦能將波紋導入藤蔓作為高空擺盪的鉤索或纏繞防禦網。',
        techniques: [
          {
            name: '念寫（Spirit Photography）',
            description:
              '以手掌擊碎拍立得相機（或接觸砂塵與電視訊號），顯影出遠在千里之外的 DIO 所在位置與關鍵線索。',
          },
          {
            name: '波紋荊棘纏繞（Hamon Overdrive Vine）',
            description:
              '將紫色藤蔓覆蓋於全身或纏繞於武器上並灌注波紋，對吸血鬼形成接觸即灼傷的防禦護甲。',
          },
          {
            name: '機械讀取與精密操縱',
            description:
              '將藤蔓伸入電子儀器或電路內部，直接透視內部構造並於電視螢幕投影畫面，甚至於微觀結構中進行操控。',
          },
        ],
        forms: [
          {
            id: 'joseph-hermit',
            label: '隱者之紫（標準型態）',
            subtitle: '情報蒐集・戰術輔助特化',
            stats: {
              power: 'D',
              speed: 'C',
              range: 'D',
              stamina: 'A',
              precision: 'D',
              potential: 'E',
            },
            formDescription:
              '正面破壞力不高，卻擁有 A 級持續力與無可替代的情報解析能力，是星塵遠征軍跨越亞洲赴埃及的戰略羅盤。',
          },
        ],
      },
      quotes: [
        {
          id: 'q-p2-1',
          zh: '你接下來要說的是——「這也在你的計畫之中嗎，JOJO！」',
          jp: 'おまえの次のセリフは「これも計算のうちか、ジョジョ！」と言う！',
          context: '最終決戰將究級生物卡茲逼入火山噴發軌道時，令人拍案叫絕的預言心理戰',
          theme: '智謀與反擊',
        },
        {
          id: 'q-p2-2',
          zh: '喬斯達家世代相傳的最終奧義……快逃啊，史莫基！',
          jp: 'ジョースター家に伝わる奥の手だ……逃げるんだよォ！スモーキーッ！',
          context: '面對壓倒性強敵時毫不猶豫啟動「戰術轉進」的傳奇名場面',
          theme: '經典口頭禪',
        },
        {
          id: 'q-p2-3',
          zh: '西撒的靈魂沒有白費——我會連你的份一起，親手送他們下地獄！',
          jp: 'シーザーッ！！おれの最後の波紋だぜ、受け取ってくれ！',
          context: '在古老廢墟中接過戰友西撒留下的血紅頭巾與波紋氣泡，立下必勝誓言',
          theme: '決意與覺悟',
        },
      ],
    },
    {
      id: 'jotaro',
      partNum: 3,
      partRoman: 'PART III',
      accessionId: 'CAT. JO-03',
      universe: 'original',
      universeLabel: '舊世界線・血脈篇',
      partTitleZh: '星塵遠征軍',
      partTitleEn: 'Stardust Crusaders',
      era: '1988 – 1989（活躍至 2011）',
      location: '日本東京 → 香港 → 新加坡 → 印度 → 埃及開羅',
      protagonistZh: '空條承太郎',
      protagonistEn: 'Jotaro Kujo',
      protagonistJp: '空条 承太郎',
      birthYear: '1970 年 2 月 3 日',
      bloodlineRelation: '喬瑟夫外孫・空條荷莉之子・空條徐倫之父',
      accentColor: '#1E293B',
      plateImage: './images/part3_jotaro.webp',
      plateCaption:
        'Fig. 03 — 空條承太郎單行本第 14 卷經典封面：壓低帽簷、指向宿敵的冷峻身影與星塵遠征軍夥伴。',
      summary:
        '沉默寡言卻外冷內熱的高中生，為了拯救因宿敵復活而病危的母親，率領星塵遠征軍展開為期五十天的跨洲冒險，以史上最強的近戰替身終結百年宿怨。',
      curatorialEssay:
        '空條承太郎是《JOJO 的奇妙冒險》最具標誌性的銀幕身影。壓低的學生帽、無數枚金屬扣飾與幾乎不露於表的溫柔，構成了他難以撼動的冷靜氣場。無論處於多麼絕望的賭局或致命陷阱，他總能以驚人的膽識反將一軍，並在往後的第四、五、六部中肩負起守護世代與親情的重責。',
      standAudioSrc: './audio/jotaro_ora_ora.mp3',
      voiceClips: [
        {
          id: 'jotaro-ora',
          label: '「オラオラオラ！」歐拉連打',
          src: './audio/jotaro_ora_ora.mp3',
          effect: null,
        },
        {
          id: 'jotaro-sp',
          label: '「スタープラチナ！」替身召喚',
          src: './audio/jotaro_star_platinum.mp3',
          effect: null,
        },
        {
          id: 'jotaro-yare',
          label: '「やれやれだぜ」本人原音',
          src: './audio/jotaro_yare_yare_daze.mp3',
          effect: null,
        },
        {
          id: 'jotaro-ts-1',
          label: '時間暫停音效 I（ザ・ワールド）',
          src: './audio/jotaro_time_stop.mp3',
          effect: 'timestop',
        },
        {
          id: 'jotaro-ts-2',
          label: '時間暫停音效 II（時空凝結）',
          src: './audio/jotaro_time_resume.mp3',
          effect: 'timestop',
        },
      ],
      stand: {
        hasStand: true,
        powerSystemLabel: '替身能力（近距離力量型巔峰）',
        nameZh: '白金之星',
        nameEn: 'Star Platinum',
        nameJp: 'スタープラチナ',
        musicalReference: '塔羅牌大阿爾克那 17「星星（The Star）」',
        standType: '近距離力量型・時間停止能力',
        battleCry: '歐拉歐拉歐拉歐拉！（オラオラオラオラ！）',
        abilitySummary:
          '被譽為史上速度、力量與精密度最無懈可擊的近距離替身。拳速超越光速，能徒手接下近距離手槍子彈、將堪比鑽石硬度的巨齒瞬間粉碎，並以超越顯微鏡的動體視力繪出照片陰影中細微的蒼蠅。在開羅決戰中更覺醒了與宿敵同類型的終極能力——「白金之星・世界」，得以在數秒內凍結整個宇宙的時間。',
        techniques: [
          {
            name: '歐拉連打（Ora Ora Rush）',
            description:
              '以無法目視的超高速轟出密集重拳，兼具壓倒性破壞力與精準力道控管，是承太郎標誌性的終結技。',
          },
          {
            name: '流星指刺（Star Finger）',
            description:
              '將替身能量集中於食指與中指，瞬間伸長數公尺如利刃般貫穿中距離敵人，專破封鎖行動的危機。',
          },
          {
            name: '時間暫停（Star Platinum: The World）',
            description:
              '在對決 DIO 時覺醒的終極領域，能讓全世界時間完全靜止（巔峰期可達 5 秒），僅承太郎得以在靜止時空中自由行動。',
          },
        ],
        forms: [
          {
            id: 'jotaro-p3',
            label: '白金之星（第三部全盛期）',
            subtitle: '開羅決戰・五項滿點 A 級巔峰',
            stats: {
              power: 'A',
              speed: 'A',
              range: 'C',
              stamina: 'A',
              precision: 'A',
              potential: 'A',
            },
            formDescription:
              '近乎完美的六邊形戰士，於開羅夜空下覺醒時間暫停後，展現出跨越極限的成長潛力與無敵戰力。',
          },
          {
            id: 'jotaro-p6',
            label: '白金之星・世界（第六部）',
            subtitle: '成長完成・時間暫停達 5 秒極限',
            audioSrc: './audio/jotaro_time_stop.mp3',
            effect: 'timestop',
            stats: {
              power: 'A',
              speed: 'A',
              range: 'C',
              stamina: 'E',
              precision: 'A',
              potential: 'C',
            },
            formDescription:
              '第六部面板中持續力評為 E（對應時間暫停最長 5 秒的嚴苛時限），但破壞力、速度與精密度仍穩居世界頂峰。',
          },
        ],
      },
      quotes: [
        {
          id: 'q-p3-1',
          zh: '真是夠了……',
          jp: 'やれやれだぜ',
          context: '承太郎貫穿數十年的標誌性口頭禪，壓低帽簷時宣告局面已由他接管',
          theme: '經典口頭禪',
          audioSrc: './audio/jotaro_yare_yare_daze.mp3',
        },
        {
          id: 'q-p3-2',
          zh: '你會輸的理由只有一個，非常簡單的理由……DIO，那就是你惹火了我。',
          jp: 'てめーは俺を怒らせた',
          context: '開羅最終決戰擊碎 DIO 後，為五十天遠征劃下句點的冷冽宣言',
          theme: '決意與覺悟',
        },
        {
          id: 'q-p3-3',
          zh: '這世上有些傢伙，是無法用法律來制裁的——我要用我的替身來裁決你！',
          jp: '裁くのは俺の『スタンド』だッ！！',
          context: '面對玩弄無辜生命的替身使者時，冷峻宣判的正義立場',
          theme: '勇氣與信念',
        },
        {
          id: 'q-p3-4',
          zh: '原來如此，和我的是同類型的替身呢。',
          jp: 'なるほど……同じタイプのスタンドだな',
          context: '識破「世界」本質並開啟自身時停領域的傳奇台詞',
          theme: '智謀與反擊',
        },
      ],
    },
    {
      id: 'josuke4',
      partNum: 4,
      partRoman: 'PART IV',
      accessionId: 'CAT. JO-04',
      universe: 'original',
      universeLabel: '舊世界線・血脈篇',
      partTitleZh: '不滅鑽石',
      partTitleEn: 'Diamond Is Unbreakable',
      era: '1999 年春夏',
      location: '日本・M 縣 S 市杜王町',
      protagonistZh: '東方仗助',
      protagonistEn: 'Josuke Higashikata',
      protagonistJp: '東方 仗助',
      birthYear: '1983 年',
      bloodlineRelation: '喬瑟夫・喬斯達私生子・空條承太郎之舅父',
      accentColor: '#581C87',
      plateImage: './images/part4_josuke.jpg',
      plateCaption:
        'Fig. 04 — 東方仗助典藏肖像：杜王町海濱暮色、招牌飛機頭與環繞身畔的「瘋狂鑽石」稜鏡結晶。',
      summary:
        '居住在海濱小鎮杜王町的溫柔高一少年，平時隨和愛笑、極度珍視自己的飛機頭；當小鎮的和平受到威脅時，他以世上最溫柔的「修復」替身挺身守護鄰里。',
      curatorialEssay:
        '第四部將宏大的跨國征途收束至一座充滿日常氣息的日本小鎮「杜王町」。東方仗助身上沒有沉重的復仇陰影，他的正義感源自一位暴風雪夜中無名少年的善意——這份被拯救的記憶化作他誓死維護的飛機頭與「修復」能力。誠如承太郎所言，他擁有這個世界上最溫柔的能力。',
      stand: {
        hasStand: true,
        powerSystemLabel: '替身能力（近距離力量・修復型）',
        nameZh: '瘋狂鑽石',
        nameEn: 'Crazy Diamond',
        nameJp: 'クレイジー・ダイヤモンド',
        musicalReference: 'Pink Floyd 名曲《Shine On You Crazy Diamond》',
        standType: '近距離力量型・物質與傷口修復能力',
        battleCry: '嘟啦啦啦啦！（ドラララララ！）',
        abilitySummary:
          '擁有與白金之星不相上下的近距離破壞力與高速，核心能力是將任何破損的物體或受傷的生物「修復還原」至原本狀態（甚至能將成品拆解還原為原料，或在盛怒下刻意錯位重組）。唯獨存在兩條鐵則：無法治療仗助自己、無法令已逝去的生命起死回生。',
        techniques: [
          {
            name: '物質還原與創造性重組',
            description:
              '不僅能瞬間治癒致命外傷，更可將破碎柏油路修復為防彈高牆、將義大利麵還原為番茄與麵粉，甚至把敵人與岩石融為一體。',
          },
          {
            name: '碎片歸位追蹤（Homing Restoration）',
            description:
              '當目標的碎片或乾涸血滴被修復時，斷片會自動高速飛回本體，仗助常以此製成「自動追蹤子彈」反制遠距敵人。',
          },
          {
            name: '超高速破壞與瞬間治癒連擊',
            description:
              '以「嘟啦啦啦」連拳擊潰敵方防禦的同時精密修復環境遮蔽物，在街巷地形戰中展現極高創意。',
          },
        ],
        forms: [
          {
            id: 'josuke4-cd',
            label: '瘋狂鑽石（標準型態）',
            subtitle: '極致近戰輸出與無限創意修復',
            stats: {
              power: 'A',
              speed: 'A',
              range: 'D',
              stamina: 'B',
              precision: 'B',
              potential: 'C',
            },
            formDescription:
              '射程僅約 2 公尺，但近身破壞力與速度均達 A 級；透過將「破壞與修復」融為一體，發展出極為多變的杜王町街頭戰術。',
          },
        ],
      },
      quotes: [
        {
          id: 'q-p4-1',
          zh: '你剛才……對我的髮型說了什麼！？',
          jp: '今、おれのこの頭のことなんつった！',
          context: '平時最溫和的仗助唯一不可觸碰的逆鱗——因為那是承載救命恩情與信念的象徵',
          theme: '經典口頭禪',
        },
        {
          id: 'q-p4-2',
          zh: '真是太棒了（グレートだぜ）！',
          jp: 'グレートだぜ！',
          context: '仗助化險為夷或遇見好事時最爽朗的口頭禪，映照第四部獨有的明快氣息',
          theme: '經典口頭禪',
        },
        {
          id: 'q-p4-3',
          zh: '只要我還活著，就絕不會讓任何人破壞這座小鎮！',
          jp: 'この町は、おれが守る！',
          context: '繼承外祖父的遺志後，誓言守護杜王町居民與日常和平的決心',
          theme: '勇氣與信念',
        },
      ],
    },
    {
      id: 'giorno',
      partNum: 5,
      partRoman: 'PART V',
      accessionId: 'CAT. JO-05',
      universe: 'original',
      universeLabel: '舊世界線・血脈篇',
      partTitleZh: '黃金之風',
      partTitleEn: 'Golden Wind',
      era: '2001 年春（八日之戰）',
      location: '義大利・拿坡里・威尼斯・撒丁島・羅馬',
      protagonistZh: '喬魯諾・喬巴拿',
      protagonistEn: 'Giorno Giovanna',
      protagonistJp: 'ジョルノ・ジョバァーナ',
      birthYear: '1985 年 4 月 16 日',
      bloodlineRelation: 'DIO 與喬納森肉體所生之子・兼具兩大血脈',
      accentColor: '#854D0E',
      plateImage: './images/part5_giorno.png',
      plateCaption:
        'Fig. 05 — 喬魯諾・喬巴拿原畫彩圖：經典桃紅禮服、瓢蟲胸針與隨黃金體驗盛放的飛舞花瓣。',
      summary:
        '同時流淌著喬納森高潔血脈與 DIO 冷酷果決的十五歲少年，立志成為改變義大利黑幫秩序的「流氓巨星」，在短短八天內登頂羅馬並覺醒超越因果的鎮魂曲。',
      curatorialEssay:
        '喬魯諾是歷代主角中最具古典雕塑感與領袖氣度的一位。他從不因殘酷的童年而墮落，反而將一位無名黑幫成員給予的尊嚴內化為不可動搖的「夢想」。他的戰鬥總是冷靜、殘酷而優雅，在布加拉提小隊以生命開闢的道路盡頭，他以黃金體驗鎮魂曲讓「真實」站上正義一方。',
      stand: {
        hasStand: true,
        powerSystemLabel: '替身能力（賦予生命 / 因果歸零）',
        nameZh: '黃金體驗 / 黃金體驗鎮魂曲',
        nameEn: 'Gold Experience / Requiem',
        nameJp: 'ゴールド・エクスペリエンス / レクイエム',
        musicalReference: 'Prince 專輯《The Gold Experience》',
        standType: '近距離生命賦予型 → 進化為自律超越因果型',
        battleCry: '無駄無駄無駄無駄！（無駄無駄無駄無駄！）',
        abilitySummary:
          '能向無機物灌注生命能量，將磚石、子彈或胸針轉化為動植物與人體器官進行治療或追蹤；被其拳頭擊中的生物更會陷入意識暴走。在羅馬競技場受「箭」貫穿後，進化為全系列最具哲學深度的終極替身「黃金體驗鎮魂曲」，能將一切針對本體的攻擊與意志強行「歸零」。',
        techniques: [
          {
            name: '生命賦予與器官再造',
            description:
              '將無機物化為蛇、青蛙、食人魚或藤蔓，更進階應用於製作替換用的人體血管與器官，擔任小隊不可或缺的緊急醫療核心。',
          },
          {
            name: '生命過剩・意識暴走',
            description:
              '直接將生命能量打入對手體內，使其感官與思考速度遠超肉體動作，承受被拉長數倍的劇痛衝擊。',
          },
          {
            name: '歸零（Return to Zero / 鎮魂曲）',
            description:
              '無論對手擁有刪除時間或預知未來的絕對能力，一切行動與結果皆會在發生前被強制歸零，使其永遠無法抵達「真實」。',
          },
        ],
        forms: [
          {
            id: 'giorno-ge',
            label: '黃金體驗（通常型態）',
            subtitle: '生命賦予・戰術應用與醫療支援',
            stats: {
              power: 'C',
              speed: 'A',
              range: 'C',
              stamina: 'D',
              precision: 'C',
              potential: 'A',
            },
            formDescription:
              '正面力量僅為 C 級，卻憑藉 A 級速度與無窮無盡的生物學知識應用，在無數次絕境中創造奇蹟般的逆轉。',
          },
          {
            id: 'giorno-ger',
            label: '黃金體驗鎮魂曲（GER）',
            subtitle: '受箭選中之終極形態・所有數值無法計量',
            stats: {
              power: 'None',
              speed: 'None',
              range: 'None',
              stamina: 'None',
              precision: 'None',
              potential: 'None',
            },
            formDescription:
              '官方六維面板全部標示為「無（None）」，意指其力量與因果律支配力已完全超越既有的替身衡量標準，連本體喬魯諾亦未完全知曉其全貌。',
          },
        ],
      },
      quotes: [
        {
          id: 'q-p5-1',
          zh: '我，喬魯諾・喬巴拿，有一個夢想！',
          jp: 'このジョルノ・ジョバァーナには夢がある！',
          context: '向布加拉提傾訴成為「流氓巨星」以杜絕毒品危害孩童的崇高志向',
          theme: '勇氣與信念',
        },
        {
          id: 'q-p5-2',
          zh: '所謂的覺悟，就是在漆黑的荒野中，開闢出應當前進的道路！',
          jp: '『覚悟』とは！！暗闇の荒野に！！進むべき道を切り開く事だッ！',
          context: '在「白色相簿」極寒追擊戰中，以自我犧牲換取勝機時詮釋的「覺悟」真義',
          theme: '決意與覺悟',
        },
        {
          id: 'q-p5-3',
          zh: '這就是鎮魂曲……你所看到的「真實」，你永遠也無法到達！',
          jp: 'おまえは真実に到達することは決してない！',
          context: '黃金體驗鎮魂曲將迪亞波羅的「時間刪除」徹底歸零的終極宣判',
          theme: '命運與自由',
        },
      ],
    },
    {
      id: 'jolyne',
      partNum: 6,
      partRoman: 'PART VI',
      accessionId: 'CAT. JO-06',
      universe: 'original',
      universeLabel: '舊世界線・血脈篇',
      partTitleZh: '石之海',
      partTitleEn: 'Stone Ocean',
      era: '2011 – 2012',
      location: '美國佛羅里達州・綠海豚街監獄與甘迺迪太空中心',
      protagonistZh: '空條徐倫',
      protagonistEn: 'Jolyne Cujoh',
      protagonistJp: '空条 徐倫',
      birthYear: '1992 年',
      bloodlineRelation: '空條承太郎之女・舊世界線最後一位喬斯達主角',
      accentColor: '#14532D',
      plateImage: './images/part6_jolyne.jpg',
      plateCaption:
        'Fig. 06 — 空條徐倫《石之海》單行本第 1 卷封面：囚號 FE40536、蝴蝶徽章與無畏牢獄的堅毅眼神。',
      summary:
        '系列首位女性主角。遭陷害入獄的叛逆少女，在殘酷的「石之海」監獄中蛻變為無所畏懼的戰士，以纖細卻堅韌的絲線守護父親的記憶與人類的未來。',
      curatorialEssay:
        '空條徐倫擁有歷代主角中最具爆發力的成長弧線。她最初只是個渴望父愛的十九歲少女，卻在短短數月內歷經背叛、失明、重傷與時空崩解的考驗，展現出不亞於任何先祖的血性與柔情。她將自身化作「線」的隱喻——既脆弱又堅韌，最終以自己的生命為安波里歐架起通往新世界的希望之橋。',
      stand: {
        hasStand: true,
        powerSystemLabel: '替身能力（線體分解・近戰萬能型）',
        nameZh: '石之自由',
        nameEn: 'Stone Free',
        nameJp: 'ストーン・フリー',
        musicalReference: 'Jimi Hendrix 經典搖滾曲《Stone Free》',
        standType: '近距離力量型・身體絲線化能力',
        battleCry: '歐拉歐拉歐拉歐拉！（オラオラオラオラ！）',
        abilitySummary:
          '能將徐倫自身肉體分解成極具韌性的藍色絲線，既可凝聚成人形近戰替身施展強力連打，也能將線體延伸至遠處進行竊聽、編織防彈網、縫合傷口、滑翔移動，甚至在面對重力反轉能力時將自身結構扭轉為「莫比烏斯環」破解絕殺。',
        techniques: [
          {
            name: '莫比烏斯環防禦（Möbius Strip）',
            description:
              '面對 C-MOON 令人體內外翻轉的致命重力攻擊時，徐倫臨危將胸口肉體化為無正反面之分的拓撲「莫比烏斯環」，堪稱全系列最驚豔的智鬥奇招。',
          },
          {
            name: '絲線傳聲與遠距束縛',
            description:
              '拉緊絲線如同紙杯電話般竊聽數十公尺外的對話，亦可編織成隱形線網偵測敵人動向或進行緊急外科縫合。',
          },
          {
            name: '凝聚人形高速連打',
            description:
              '將散開的絲線緊密編織為人形替身時，破壞力躍升至 A 級，能一舉擊碎墜落的小型隕石並施展繼承自父親的「歐拉」連擊。',
          },
        ],
        forms: [
          {
            id: 'jolyne-sf',
            label: '石之自由（凝聚人形型態）',
            subtitle: '高機動・高應用度的全能戰術替身',
            stats: {
              power: 'A',
              speed: 'B',
              range: 'C',
              stamina: 'A',
              precision: 'C',
              potential: 'A',
            },
            formDescription:
              '當徐倫持續解開身體延長射程時力量會相對減弱，但一旦凝聚為近距離人形則具備 A 級破壞力與持續力，攻守兼備。',
          },
        ],
      },
      quotes: [
        {
          id: 'q-p6-1',
          zh: '為了從這片「石之海」中獲得自由，我將這份力量命名為——石之自由！',
          jp: 'この『石の海』から自由になる……あたしはこの能力を『ストーン・フリー』と名付ける！',
          context: '在監獄中覺醒自我與替身使命後，親手為替身命名的覺醒時刻',
          theme: '命運與自由',
        },
        {
          id: 'q-p6-2',
          zh: '真是夠了（やれやれだわ）……',
          jp: 'やれやれだわ',
          context: '與父親空條承太郎一脈相承的經典口頭禪，流露獨屬於徐倫的率性與霸氣',
          theme: '經典口頭禪',
        },
        {
          id: 'q-p6-3',
          zh: '來吧，普奇神父！你這傢伙由我來阻止！',
          jp: '来い、プッチ神父！',
          context: '在大海之上為掩護年幼的安波里歐逃生，獨自迎戰加速時間的宿敵之最後絕唱',
          theme: '決意與覺悟',
        },
      ],
    },
    {
      id: 'johnny',
      partNum: 7,
      partRoman: 'PART VII',
      accessionId: 'CAT. JO-07',
      universe: 'sbr',
      universeLabel: '新世界線・迴轉篇',
      partTitleZh: '飆馬野郎',
      partTitleEn: 'Steel Ball Run',
      era: '1890 年 9 月 – 1891 年 1 月',
      location: '美國橫貫大陸賽道（聖地牙哥 → 紐約）',
      protagonistZh: '喬尼・喬斯達',
      protagonistEn: 'Johnny Joestar',
      protagonistJp: 'ジョニィ・ジョースター',
      birthYear: '1872 年',
      bloodlineRelation: '新世界線喬斯達家起點・天才騎師與迴轉繼承者',
      accentColor: '#1D4ED8',
      plateImage: './images/part7_johnny.jpg',
      plateCaption:
        'Fig. 07 — 喬尼・喬斯達原畫彩圖：星紋騎師裝束、馬鞍與凝視前方的「漆黑意志」。',
      summary:
        '因傲慢與意外下半身癱瘓的天才騎師，為了追尋義大利神秘鐵球使傑洛・齊貝林的「迴轉」秘密，踏上橫跨北美大陸六千公里的 Steel Ball Run 賽程。',
      curatorialEssay:
        '喬尼・喬斯達打破了傳統英雄的光環。他自私、脆弱、懷抱著「漆黑的意志」，坦言這趟旅程不是為了拯救世界，而是「讓自己從負數回到零」。正因這份毫不修飾的人性掙扎，他與傑洛跨越大陸的生死情誼，以及最終以黃金長方形突破次元的瞬間，成為荒木飛呂彥筆下最動人的成長史詩。',
      stand: {
        hasStand: true,
        powerSystemLabel: '替身能力（四階段進化 × 黃金迴轉）',
        nameZh: '牙（Tusk ACT 1 – ACT 4）',
        nameEn: 'Tusk (ACT 1 – ACT 4)',
        nameJp: 'タスク（ACT1〜ACT4）',
        musicalReference: 'Fleetwood Mac 經典專輯《Tusk》',
        standType: '進化型替身・迴轉能量操控',
        battleCry: '啾咪——！（チュミミ〜ン！） / 歐拉歐拉歐拉！',
        abilitySummary:
          '因融合「聖人遺體」左臂並領悟齊貝林一族的「迴轉技術」而不斷蛻變的四階段進化替身。從最初單純發射高速旋轉的爪彈（ACT 1），逐步演化出追蹤彈孔（ACT 2）、空間蟲洞穿梭（ACT 3），最終乘騎駿馬汲取大自然黃金長方形之力，誕生出貫穿次元壁壘與無限重力的終極「ACT 4」。',
        techniques: [
          {
            name: '黃金迴轉爪彈（ACT 2）',
            description:
              '遵循自然界「黃金長方形」比例發射的爪彈，擊中後形成的彈孔會持續移動並自動追蹤目標要害。',
          },
          {
            name: '空間黑洞穿梭（ACT 3）',
            description:
              '對自身射出黃金迴轉彈孔，將身體與手臂吸入僅喬尼可進入的旋轉空間，從任意位置的彈孔突襲射擊。',
          },
          {
            name: '無限迴轉（Infinite Rotation・ACT 4）',
            description:
              '結合騎乘疾馳馬匹的自然黃金比例所釋放的無限能量，能撕裂平行世界防禦障壁「愛之列車」，令目標細胞永恆旋轉直至瓦解。',
          },
        ],
        forms: [
          {
            id: 'johnny-act1',
            label: '牙 ACT 1',
            subtitle: '初始覺醒・高速旋轉爪彈',
            stats: {
              power: 'E',
              speed: 'E',
              range: 'D',
              stamina: 'B',
              precision: 'E',
              potential: 'A',
            },
            formDescription:
              '融合聖人左臂後誕生的初始型態，可令手腳指甲高速旋轉射出，如切割機般切開物體，但射完後需等待指甲再生。',
          },
          {
            id: 'johnny-act2',
            label: '牙 ACT 2',
            subtitle: '領悟黃金長方形・追蹤彈孔',
            stats: {
              power: 'D',
              speed: 'D',
              range: 'B',
              stamina: 'C',
              precision: 'D',
              potential: 'A',
            },
            formDescription:
              '掌握黃金迴轉比例後的進化，彈孔在消失前能如生命體般沿表面移動追擊敵人，戰術威脅大幅躍升。',
          },
          {
            id: 'johnny-act3',
            label: '牙 ACT 3',
            subtitle: '自我射擊領悟・空間位移奇襲',
            stats: {
              power: 'D',
              speed: 'D',
              range: 'B',
              stamina: 'D',
              precision: 'C',
              potential: 'A',
            },
            formDescription:
              '在絕境中領悟「對自己射擊」所開啟的新境界，能將自身藏匿於微觀旋轉空間中，實現難以防範的死角射擊與迴避。',
          },
          {
            id: 'johnny-act4',
            label: '牙 ACT 4',
            subtitle: '黃金迴轉終極完成・無限能量',
            stats: {
              power: 'A',
              speed: 'B',
              range: 'B',
              stamina: 'A',
              precision: 'B',
              potential: 'E',
            },
            formDescription:
              '化為高大莊嚴的究極人形替身，蘊含跨越次元與重力的「無限迴轉」能量，甚至能在靜止時間中微微移動並粉碎絕對防禦。',
          },
        ],
      },
      quotes: [
        {
          id: 'q-p7-1',
          zh: '這是一個關於我「重獲行走能力」的故事……不是肉體上的，而是從負數回到零的故事。',
          jp: 'これは僕が『歩き出す』物語だ……マイナスだったものを『ゼロ』に戻すための物語だ。',
          context: '喬尼於賽程之初對自己人生與這趟六千公里旅程最誠實的獨白',
          theme: '命運與自由',
        },
        {
          id: 'q-p7-2',
          zh: '謝謝你，傑洛……我真的只能找到這句話來表達了。',
          jp: '『ありがとう』……それしか言う言葉がみつからない……',
          context: '理解「Lesson 5」的最後一課並覺醒 ACT 4 時，向摯友獻上的告別與致謝',
          theme: '勇氣與信念',
        },
        {
          id: 'q-p7-3',
          zh: '最遙遠的捷徑，就是繞遠路；繞遠路，才是我最短的捷徑。',
          jp: '一番の近道は遠回りだった。遠回りこそが俺の最短の道だった。',
          context: '於大西洋彼岸回望整段飆馬野郎賽程時領悟的人生哲理',
          theme: '決意與覺悟',
        },
      ],
    },
    {
      id: 'josuke8',
      partNum: 8,
      partRoman: 'PART VIII',
      accessionId: 'CAT. JO-08',
      universe: 'sbr',
      universeLabel: '新世界線・迴轉篇',
      partTitleZh: 'JoJolion（喬喬福音）',
      partTitleEn: 'JoJolion',
      era: '2011 年夏（震災後）',
      location: '日本・S 市杜王町（壁之眼）',
      protagonistZh: '東方定助',
      protagonistEn: 'Josuke Higashikata',
      protagonistJp: '東方 定助',
      birthYear: '2011 年 8 月 19 日（於壁之眼甦醒）',
      bloodlineRelation: '空條仗世文與吉良吉影於「壁之眼」等價交換融合而成',
      accentColor: '#0F766E',
      plateImage: './images/part8_gappy.jpg',
      plateCaption:
        'Fig. 08 — 東方定助《JoJolion》最終第 27 卷封面：「當所有詛咒解除時」的水手服英雄與替身群像。',
      summary:
        '身著白色水手服、失去一切記憶的神秘少年，在震災後隆起的「壁之眼」土壤中甦醒；為了查明「我究竟是誰」，他步步揭開杜王町洛卡卡卡果實與岩人間的龐大陰謀。',
      curatorialEssay:
        '第八部是一場關於「身份認同」與「破除詛咒」的懸疑詩篇。東方定助誕生於兩位青年以命相搏的等價交換，最初的他彷彿一張空白畫布，卻在與廣瀨康穗及東方家的相處中，從迷惘走向堅定——他不再執著於過去的兩個靈魂，而是驕傲地宣告：「我就是東方定助」。',
      stand: {
        hasStand: true,
        powerSystemLabel: '替身能力（奪取特性 / 看不見的迴轉）',
        nameZh: '軟又濕 / 超越一切',
        nameEn: 'Soft & Wet / Go Beyond',
        nameJp: 'ソフト＆ウェット / ゴー・ビヨンド',
        musicalReference: 'Prince 出道單曲《Soft and Wet》',
        standType: '近距離人形・氣泡掠奪與超越法則型',
        battleCry: '歐拉歐拉歐拉歐拉！（オラオラオラオラ！）',
        abilitySummary:
          '能從身上與星形胎記釋出肥皂泡，觸碰任何物體後暫時「奪取」其某項物理特性或物質（如摩擦力、聲音、視力、水分甚至氣味）。在最終決戰中更發現肥皂泡本質實為「無限接近於零的旋轉細線」，從而釋放出不存在於這個世界因果律中的終極之泡——「超越一切（Go Beyond）」。',
        techniques: [
          {
            name: '掠奪氣泡（Plunder Bubbles）',
            description:
              '可奪走地面的「摩擦力」使敵人無法站立、奪走牆壁的「聲音」悄然破牆，或將毒氣、火焰封存於氣泡之中移轉他處。',
          },
          {
            name: '高速星辰連打',
            description:
              '雖然力量評級為 C，但定助擅長配合靈活體術與近身氣泡爆裂，進行極具威懾力的貼身格鬥。',
          },
          {
            name: '超越一切（Soft & Wet: Go Beyond）',
            description:
              '從左肩星形胎記生成的「不存在於此世」的爆炸迴轉細線氣泡，完全無視「奇蹟於你（Wonder of U）」的絕對厄運法則並將其貫穿。',
          },
        ],
        forms: [
          {
            id: 'josuke8-sw',
            label: '軟又濕（標準型態）',
            subtitle: '物理特性掠奪・高泛用戰術核心',
            stats: {
              power: 'C',
              speed: 'B',
              range: 'D',
              stamina: 'B',
              precision: 'C',
              potential: 'A',
            },
            formDescription:
              '透過「奪取概念與性質」彌補近戰數值，將物理定律轉化為出其不意的戰場解謎工具。',
          },
          {
            id: 'josuke8-gb',
            label: '軟又濕・超越一切（Go Beyond）',
            subtitle: '接近零之無限迴轉・突破厄運因果',
            stats: {
              power: 'A',
              speed: 'B',
              range: 'B',
              stamina: 'B',
              precision: 'E',
              potential: 'A',
            },
            formDescription:
              '策展參照標註：Go Beyond 氣泡極難靠肉眼精準瞄準（精密性低，常需康穗的佩斯利公園引導），卻具備凌駕世界厄運法則的破格穿透力。',
          },
        ],
      },
      quotes: [
        {
          id: 'q-p8-1',
          zh: '我既不是吉良吉影，也不是空條仗世文……我就是從土裡誕生出來的，東方定助！',
          jp: '僕は吉良吉影でもないし、空条仗世文でもない……僕は『東方定助』だ！',
          context: '接受自身由等價交換誕生的奇蹟本質，確立自我存在意義的動人宣言',
          theme: '命運與自由',
        },
        {
          id: 'q-p8-2',
          zh: '我已經用肥皂泡，奪走了這片地板的「摩擦力」。',
          jp: '床の『摩擦』を奪った。',
          context: '初次展現「軟又濕」掠奪物理特性的經典智鬥台詞',
          theme: '智謀與反擊',
        },
        {
          id: 'q-p8-3',
          zh: '這顆「不存在於這個世界」的肥皂泡，將會超越一切厄運！',
          jp: 'この世に存在しないシャボン玉……それが『ゴー・ビヨンド』だ！',
          context: '迎戰「奇蹟於你」的厄運之流，以看不見的迴轉氣泡打破絕望迴圈',
          theme: '決意與覺悟',
        },
      ],
    },
    {
      id: 'jodio',
      partNum: 9,
      partRoman: 'PART IX',
      accessionId: 'CAT. JO-09',
      universe: 'sbr',
      universeLabel: '新世界線・迴轉篇',
      partTitleZh: 'The JOJOLands',
      partTitleEn: 'The JOJOLands',
      era: '2020 年代（連載進行中）',
      location: '美國夏威夷群島・歐胡島與夏威夷大島',
      protagonistZh: '喬迪奧・喬斯達',
      protagonistEn: 'Jodio Joestar',
      protagonistJp: 'ジョディオ・ジョースター',
      birthYear: '約 2008 年（故事開端 15 歲）',
      bloodlineRelation: '喬尼・喬斯達後裔・芭芭拉・安之子・德拉格納之弟',
      accentColor: '#312E81',
      plateImage: './images/part9_jodio.jpg',
      plateCaption:
        'Fig. 09 — 喬迪奧・喬斯達《The JOJOLands》第 7 卷封面：新世代主角與替身「十一月雨」的鮮明剪影。',
      summary:
        '居住在夏威夷歐胡島的十五歲少年，冷靜觀察著世界運作的「機制（Mechanism）」，與兄長德拉格納及夥伴一同踏上從偷竊鑽石演變為撼動億萬資產的亞熱帶冒險。',
      curatorialEssay:
        '作為第九部的主角，喬迪奧・喬斯達開宗明義地宣告「這是一個關於我成為超級大富翁的故事」。他表面冷淡疏離、被貼上反社會標籤，內心卻對母親與兄長懷抱極深的守護執念。他以不同於以往傳統英雄的現實視角，凝視著現代社會的資本流動、命運機制與自然法則。',
      stand: {
        hasStand: true,
        powerSystemLabel: '替身能力（重壓降雨・空間控場型）',
        nameZh: '十一月雨',
        nameEn: 'November Rain',
        nameJp: 'ノーヴェンバー・レイン',
        musicalReference: "Guns N' Roses 傳奇搖滾史詩《November Rain》",
        standType: '非傳統人形・近中距離重力降雨型',
        battleCry: '尚未定型（以冷靜精準的重力壓制為主）',
        abilitySummary:
          '外型如高聳細長的四足機械水母，顛覆歷代主角清一色人型近戰拳擊替身的傳統。能於自身下方約三至四公尺範圍內降下蘊含驚人重量的局部驟雨，並可精密篩選受力目標——雨滴能將人類與車輛瞬間壓垮，卻完好無損地穿過特定同伴或目標物件。',
        techniques: [
          {
            name: '高重力局部驟雨',
            description:
              '每顆落下的雨滴皆帶有沉重衝擊力，能在無聲無息之間將敵人牢牢壓制於地面，甚至貫穿堅硬地磚與車體結構。',
          },
          {
            name: '目標選擇性穿透',
            description:
              '喬迪奧可精密調整雨滴作用對象，使雨點擊碎敵方武器或束縛卻不傷及近在咫尺的隊友與脆弱物件。',
          },
          {
            name: '微觀滲透與旋轉應用',
            description:
              '隨著連載推進，展現出將微細水滴滲入縫隙與目標體表進行精準破壞的進階潛能（連載持續更新中）。',
          },
        ],
        forms: [
          {
            id: 'jodio-nr',
            label: '十一月雨（連載紀錄版）',
            subtitle: '官方六維面板待完全公開・依連載表現標註',
            stats: {
              power: 'A',
              speed: '?',
              range: 'C',
              stamina: '?',
              precision: 'B',
              potential: 'A',
            },
            formDescription:
              '第九部目前仍在連載中，官方完整六維圖尚未正式定稿。館方依已公開戰鬥表現標示其高重力壓制力、選擇性精準度與高成長空間，待後續連載補完。',
          },
        ],
      },
      quotes: [
        {
          id: 'q-p9-1',
          zh: '這是一個關於我成為超級大富翁的故事。',
          jp: 'これは僕が大富豪になる物語だ。',
          context: '第九部《The JOJOLands》開篇獨白，宣告新世代 JOJO 截然不同的敘事起點',
          theme: '經典口頭禪',
        },
        {
          id: 'q-p9-2',
          zh: '這世界上存在著名為「機制」的法則——唯有理解並順應它的人，才能掌握一切。',
          jp: '『メカニズム』だ。世の中には目に見えない仕組みがある。',
          context: '喬迪奧對金錢、人際信任與自然因果運轉規律的核心世界觀',
          theme: '智謀與反擊',
        },
        {
          id: 'q-p9-3',
          zh: '只要有人敢動我的哥哥或母親一根寒毛，我絕不會放過他。',
          jp: '家族に手を出す奴は絶対に許さない。',
          context: '隱藏在冷漠外表之下，貫穿喬斯達血脈不變的守護本能',
          theme: '勇氣與信念',
        },
      ],
    },
  ];

  global.JOJO_ARCHIVE_DATA = {
    STAT_LABELS,
    QUOTE_THEMES,
    gradeToScore,
    JOJO_PROTAGONISTS,
  };
})(window);
