import { useState, useEffect } from "react";

const units = [
  {
    id: 1,
    title: "중국어의 여러 명칭",
    subtitle: "汉语·普通话·国语·官话",
    emoji: "🏷️",
    color: "#C0392B",
    content: [
      { type: "heading", text: "핵심 개념 정리" },
      { type: "table", headers: ["명칭", "특징", "비고"], rows: [
        ["中國語", "일본에서 온 말, 중국인 스스로는 잘 쓰지 않음", "나라 개념 포함"],
        ["漢語", "漢族의 언어, 가장 포괄적 명칭, 고대·현대 한어·방언 포함", "인구 91.5%"],
        ["官話", "각급 관청의 교류언어, 현재는 '북방방언'을 가리킴", "Mandarin"],
        ["國語", "청 1909년 채택, 대만에서 현재도 사용", "민국 이후"],
        ["普通話", "1955년 중화인민공화국 공식 명칭, '널리 통용되는 말'", "현재 표준"],
        ["中文", "중국어의 문어와 구어를 모두 포괄", "中文报·中文小说"],
        ["華語", "해외 화교·화인들의 중국어", "華語電影"],
      ]},
      { type: "heading", text: "보통화(普通話) 정의" },
      { type: "highlight", text: "以北京語音爲標準音，以北方話爲基礎方言，以典范的現代白話文著作爲語法規范的漢民族共同語" },
      { type: "note", text: "핵심 암기: 표준음=北京語音 / 기초방언=北方話 / 어법규범=典范的現代白話文著作" },
    ],
    quiz: [
      { q: "普通话의 표준음 기준은?", a: "北京語音" },
      { q: "대만에서 현재도 사용하는 중국어 표준 명칭은?", a: "國語" },
      { q: "普通话라는 명칭을 공식 채택한 연도는?", a: "1955년" },
      { q: "漢語가 가장 포괄적 명칭인 이유는?", a: "고대한어·현대한어·한어방언·古今南北의 구어와 문어를 모두 포함하기 때문" },
      { q: "영어로 mandarin이라 부르는 근거는?", a: "현재의 보통화가 베이징 관리(官吏)들이 쓰는 관화(官話)를 토대로 했기 때문" },
    ]
  },
  {
    id: 2,
    title: "중국어 口語와 文語",
    subtitle: "文言·白話의 발생과 역사",
    emoji: "📜",
    color: "#8E44AD",
    content: [
      { type: "heading", text: "구어와 문어의 분리" },
      { type: "text", text: "언어는 구어(spoken language)와 문어(written language)로 나뉘며, 口語와 文語 사이의 괴리는 모든 언어에서 필연적이다." },
      { type: "heading", text: "文言과 白話의 역사" },
      { type: "table", headers: ["구분", "발생", "특징", "계승"], rows: [
        ["文言", "漢代: 입말을 그대로 옮기지 않고 갈고 다듬은 글말", "공자 시기~秦漢 사용 글말 모델, 유교 경전 언어", "→ 현재의 書面語"],
        ["白話", "唐代: 입말을 다듬지 않고 그대로 옮긴 글말", "민간 백화소설에서 시작, 구어체 그대로", "→ 現代 書面語(주류)"],
      ]},
      { type: "heading", text: "시대별 발전" },
      { type: "list", items: [
        "漢代: 文言 발생 → 입말·글말 차이 시작",
        "唐代: 白話 발생 → 민간 백화소설",
        "宋代: 토속입말 문학작품 대거 등장 (話本소설)",
        "明代 중엽: 四大奇書 『三國演義』『水滸傳』『西遊記』『金瓶梅』",
        "18세기 중엽: 『紅樓夢』(매우 정련된 백화체)",
        "明淸: 官話 발생 → 官話는 입말인 國語·普通話로, 白話는 글말인 書面語로 계승",
        "1919년 5.4백화운동: 文言의 지위 붕괴, '我手寫我口' 기치",
      ]},
      { type: "highlight", text: "官話(입말) → 國語·普通話 / 白話(글말) → 書面語 (현대 중국표준어 형성의 두 축)" },
    ],
    quiz: [
      { q: "文言이 발생한 시대는?", a: "漢代" },
      { q: "白話가 발생한 시대는?", a: "唐代" },
      { q: "5.4백화운동의 기치는?", a: "我手寫我口" },
      { q: "5.4백화운동이 일어난 연도는?", a: "1919년" },
      { q: "官話는 무엇으로 계승되었나?", a: "입말인 國語와 普通話로 계승" },
    ]
  },
  {
    id: 3,
    title: "중국어의 형태론적 특징",
    subtitle: "단음절어·고립어·양사",
    emoji: "🧱",
    color: "#2980B9",
    content: [
      { type: "heading", text: "① 단음절어 (单音节词素语)" },
      { type: "text", text: "대개 단음절이 형태소를 대표 → '단음절형태소어'. 단어가 단음절로 구성된다는 것이 아니라, 단어를 구성하는 형태소가 단음절이라는 의미." },
      { type: "note", text: "예외: 연면사(連綿字), 음역 외래어(咖啡·沙发), 의성어(叮当·扑通)" },
      { type: "table", headers: ["연면사 유형", "특징", "예시"], rows: [
        ["双声连绵字", "두 음절의 성모가 같음", "蜘蛛·参差·踌躇"],
        ["叠韵连绵字", "두 음절의 주요모음·운미가 같음", "窈窕·徘徊·蹉跎"],
        ["叠字连绵字", "두 음절이 같은 글자로 중첩", "關關"],
        ["非双声叠韵连绵词", "위에 해당하지 않음", "葡萄·蝴蝶·鸳鸯"],
      ]},
      { type: "heading", text: "② 고립어 (孤立语)" },
      { type: "highlight", text: "문법관계(성·수·격·시제·상)가 어순과 허사(동태조사)를 통해 결정됨 (단어의 형태변화 없음)" },
      { type: "table", headers: ["언어 유형", "문법표현 방법", "예시 언어"], rows: [
        ["孤立語(고립어)", "어순 + 허사(동태조사)", "중국어·베트남어·동남아언어"],
        ["屈折語(굴절어)", "어미첨가 + 모음변화", "라틴어·영어·아랍어"],
        ["粘着語(교착어)", "격조사 + 어미첨가/활용", "한국어·일본어·알타이어"],
      ]},
      { type: "heading", text: "③ 양사 필수 사용" },
      { type: "text", text: "수사와 지시사가 명사를 꾸밀 때 양사(量詞)가 반드시 필요: 這 + 兩 + 個 + 人" },
    ],
    quiz: [
      { q: "중국어 형태론적 특징 3가지는?", a: "① 단음절어 ② 고립어 ③ 양사 필수" },
      { q: "고립어에서 문법관계를 나타내는 수단 2가지는?", a: "어순과 허사(동태조사)" },
      { q: "双声连绵字의 특징은?", a: "두 음절의 성모가 서로 같은 음" },
      { q: "'참차(參差)'는 어떤 유형의 연면사인가?", a: "双声连绵字 (성모가 같음: c-c)" },
      { q: "중국어가 단음절형태소어라는 범주에서 벗어나는 예외 3가지는?", a: "연면사, 음역 외래어, 의성어" },
    ]
  },
  {
    id: 4,
    title: "중국어의 통사론적 특징",
    subtitle: "SVO어순·수식어 배열·Greenberg",
    emoji: "🔀",
    color: "#27AE60",
    content: [
      { type: "heading", text: "① S-V-O 어순" },
      { type: "table", headers: ["어순 유형", "해당 언어"], rows: [
        ["SVO", "중국어·타이어·마오야오어·베트남어·문다어"],
        ["SOV", "대부분 알타이어족·티베트어·버마어"],
        ["VSO", "Irish어·고전아랍어·성경히브리어"],
      ]},
      { type: "text", text: "중국어는 발생학적으로 SOV형의 티베트-버마어족 언어들과 관련이 깊지만, 남방언어(Kam-Tai·마오야오·베트남어)의 영향으로 SVO로 변화. 甲骨文도 SVO." },
      { type: "heading", text: "② 수식어 + 피수식어 어순" },
      { type: "highlight", text: "중국어: 수식어+피수식어 (형용사+명사) ← 알타이어족 영향\n대부분 동아시아 언어: 피수식어+수식어 (티베트어·태국어·베트남어)" },
      { type: "heading", text: "Greenberg의 어순유형론" },
      { type: "table", headers: ["VO 언어 특징", "OV 언어 특징"], rows: [
        ["피수식어/수식어 (명사+형용사)", "수식어/피수식어 (형용사+명사)"],
        ["전치사+명사", "명사+후치사"],
        ["조동사+동사", "동사+조동사"],
        ["문말 의문조사 없음", "문말 의문조사 있음"],
      ]},
      { type: "note", text: "표준중국어는 SVO이지만, Greenberg의 VO 언어 특징보다 SOV 언어 특징을 더 많이 가짐 (예: 把자문, 후치사구가 동사 앞, 관계절이 명사 앞)" },
    ],
    quiz: [
      { q: "중국어가 원래 SOV였다가 SVO로 변한 원인은?", a: "남방언어(Kam-Tai어족·마오야오어족·남아어족)의 영향" },
      { q: "Greenberg의 어순유형론에서 OV 언어는 어떤 조사를 사용하는가?", a: "후치사(後置詞)" },
      { q: "중국어에서 '수식어+피수식어' 어순은 어느 언어족의 영향인가?", a: "알타이어족" },
      { q: "중국어가 SOV 언어적 특징을 보이는 예를 하나 드시오.", a: "張三把他罵了 (把자문) / 후치사구가 동사 앞에 놓임 / 관계절이 피수식 명사 앞" },
      { q: "발생학적으로 같으나 유형론적으로 다른 언어 쌍의 예는?", a: "중국어와 티베트어 (발생학적○, 유형론적×)" },
    ]
  },
  {
    id: 5,
    title: "어음 4요소",
    subtitle: "音高·音强·音长·音色",
    emoji: "🎵",
    color: "#F39C12",
    content: [
      { type: "heading", text: "말소리의 4요소" },
      { type: "table", headers: ["요소", "중국어", "결정 요인", "단위", "한어에서 역할"], rows: [
        ["음높이", "音高(pitch)", "진동수(주파수)", "Hz", "성조(声调) 결정"],
        ["음세기", "音强(intensity)", "진폭", "dB(데시벨)", "四声·轻声 구분"],
        ["음길이", "音长(length)", "진동 지속시간", "시간", "3성이 가장 길고, 경성이 가장 짧음"],
        ["음색", "音色(timbre)", "음의 성분 차이", "-", "의미구별 가장 중요한 요소"],
      ]},
      { type: "highlight", text: "在汉语里，(音高-声调)的作用最重要。(音强)和(音长)是次要的。" },
      { type: "heading", text: "경성(轻声) 관련" },
      { type: "text", text: "경성은 음세기(데시벨)를 낮춘다고 되는 것이 아님. 경성 형성에 결정적 역할을 하는 것은 음길이로, 경성의 음길이는 일반 음절의 56%." },
      { type: "heading", text: "성인 평균 주파수" },
      { type: "table", headers: ["대상", "주파수"], rows: [
        ["성인 남성", "60~200Hz"],
        ["여성", "150~300Hz"],
        ["아이", "200~350Hz"],
      ]},
    ],
    quiz: [
      { q: "음높이(音高)는 무엇에 의해 결정되는가?", a: "진동수(주파수)" },
      { q: "경성의 음길이는 일반 음절의 몇 %인가?", a: "56%" },
      { q: "TV 볼륨을 높이면 변하는 것은 음높이인가, 음세기인가?", a: "음세기(강도)가 강해지는 것" },
      { q: "한어에서 의미구별에 가장 중요한 어음 요소는?", a: "音色(음색)" },
      { q: "성인 남성이 여성보다 낮은 소리를 내는 이유는?", a: "남성의 성대가 여성보다 굵고 길기 때문" },
    ]
  },
  {
    id: 6,
    title: "어음 단위",
    subtitle: "音節·音素·音位 개념 비교",
    emoji: "🔬",
    color: "#16A085",
    content: [
      { type: "heading", text: "어음 단위 비교" },
      { type: "table", headers: ["단위", "개념", "특징", "예시"], rows: [
        ["音節(음절)", "말의 흐름에서 한 덩어리로 들리는 가장 자연스러운 소리 단위", "청각적으로 가장 쉽게 변별, 하나의 한자=하나의 음절", "jiāng=4개 음소+1성조"],
        ["音素(음소)", "한 언어에서 소리의 가장 기본 단위, 더 이상 작게 나눌 수 없는 최소 소리 단위", "音色(음질) 각도에서 나눔, 자음·모음이 각각 음소", "汉의 음소=/h/,/a/,/n/ (성조 제외)"],
        ["音位(음운)", "의미변별 기능을 가진 최소의 소리 단위", "사회적 기능 각도, 분절음운+초분절음운", "/t/vs/x/=음질음위, 声调=비음질음위"],
      ]},
      { type: "highlight", text: "音位(음운) = 分節音位(분절음운, 음소) + 超分節音位(초분절음운, 운소)\n→ 음소(자음·모음) + 운소(성조·억양·강세·길이)" },
      { type: "heading", text: "북경어 음절구조" },
      { type: "highlight", text: "普通话的音节是由 (声母) + (韵母) + (声调) 构成的" },
      { type: "table", headers: ["음절 복잡도", "구성 성분", "예시"], rows: [
        ["가장 단순", "주요원음 + 성조 (2개)", "饿è, 阿ā"],
        ["가장 복잡", "声母+介音+주요원음+韵尾+성조 (5개)", "江jiāng, 快kuài"],
      ]},
      { type: "heading", text: "음절 필수 성분" },
      { type: "note", text: "필수: 主要元音(韵腹) + 声调 / 비필수: 声母·介音·韵尾" },
    ],
    quiz: [
      { q: "음절과 음소의 가장 큰 차이점은?", a: "음절은 청각적 단위, 음소는 음색(음질) 각도의 최소 소리 단위" },
      { q: "한어 음절의 필수 구성 성분 2가지는?", a: "主要元音(韵腹)과 声调" },
      { q: "'汉'의 음소는 무엇인가?", a: "/h/, /a/, /n/ (성조는 음높이 범주로 음소가 아님)" },
      { q: "'听'과 '停'의 성조 차이는 어떤 음위인가?", a: "非音質音位(초분절음운)" },
      { q: "북경어 가장 복잡한 음절에는 몇 개의 구성 성분이 있는가?", a: "5개 (声母·介音·主要元音·韵尾·声调)" },
    ]
  },
  {
    id: 7,
    title: "성모·자음 분류",
    subtitle: "조음위치·조음방법·성모표",
    emoji: "👄",
    color: "#E74C3C",
    content: [
      { type: "heading", text: "성모 ≠ 자음 (분류 각도가 다름)" },
      { type: "table", headers: ["구분", "분류 각도", "정의"], rows: [
        ["声母", "음절구조(音節結構) 각도", "음절 맨 앞에 오는 자음"],
        ["辅音(자음)", "音素 자체의 성질", "기류가 조음기관에서 방해를 받아 나는 소리"],
        ["韵母", "음절구조 각도", "声母 뒤의 부분"],
        ["元音(모음)", "音素 자체의 성질", "기류가 방해 없이 성대만 울려 나는 소리"],
      ]},
      { type: "heading", text: "조음위치에 따른 분류" },
      { type: "table", headers: ["조음위치", "성모"], rows: [
        ["双唇音", "b p m"],
        ["唇齿音", "f"],
        ["舌尖前音", "z c s"],
        ["舌尖中音", "d t n l"],
        ["舌尖後音", "zh ch sh r"],
        ["舌面音", "j q x"],
        ["舌根音", "g k h"],
      ]},
      { type: "heading", text: "조음방법에 따른 분류" },
      { type: "table", headers: ["구분", "기준", "해당 성모"], rows: [
        ["塞音(파열음)", "기류가 막혔다가 열림", "b,p,d,t,g,k"],
        ["塞擦音(파찰음)", "기류가 막혔다가 좁은 틈으로 마찰", "z,c,zh,ch,j,q"],
        ["擦音(마찰음)", "기류가 좁은 틈을 통과하며 마찰", "f,s,sh,x,h"],
        ["鼻音(비음)", "기류가 비강을 통과", "m,n"],
        ["边音(유음)", "기류가 혀 양쪽을 타고 통과", "l"],
      ]},
      { type: "highlight", text: "유기음(送气): p, t, k, c, ch, q\n무기음(不送气): b, d, g, z, zh, j\n유성자음 5개: m, n, ng, r, l" },
    ],
    quiz: [
      { q: "성모와 자음의 분류 각도 차이는?", a: "성모=음절구조 각도, 자음=음소 자체의 성질" },
      { q: "舌尖後音 성모 4개는?", a: "zh, ch, sh, r" },
      { q: "sh의 조음위치와 조음방법은?", a: "조음위치: 舌尖後音 / 조음방법: 무기음·청음·마찰음(擦音)" },
      { q: "보통화에서 유성자음은 몇 개이며, 무엇인가?", a: "5개: m, n, ng, r, l" },
      { q: "j, q, x의 조음위치는?", a: "舌面音" },
    ]
  },
  {
    id: 8,
    title: "모음사각도와 변이음",
    subtitle: "a변이음·e변이음·i변이음",
    emoji: "🔺",
    color: "#9B59B6",
    content: [
      { type: "heading", text: "모음 분류 기준 3가지" },
      { type: "list", items: [
        "舌位的前後 (혀의 전후 위치): 전설·중설·후설모음",
        "舌位的高低 (혀의 높낮이): 고·반고·중·반저·저모음",
        "唇形的圓展 (입술 모양): 원순·평순모음",
      ]},
      { type: "heading", text: "a 변이음 (6종)" },
      { type: "table", headers: ["변이음", "위치", "출현 환경", "예"], rows: [
        ["a[a]", "전설저모음", "-i, -n 앞 (ai/uai/an/uan)", "爱·关"],
        ["a[A]", "중설저모음", "음절 끝 (a/ia/ua)", "家·挂"],
        ["a[ɑ]", "후설저모음", "ao, -ng 앞 (ao/iao/ang/iang/uang)", "刀·长·江"],
        ["a[ε]", "전설반저모음", "i와 n 사이 (ian)", "天·眼"],
        ["a[æ]", "전설모음", "ü와 n 사이 (üan)", "远·选"],
        ["a[ɐ]", "-", "儿化音", "花儿"],
      ]},
      { type: "heading", text: "e 변이음 (5종)" },
      { type: "table", headers: ["변이음", "환경", "예"], rows: [
        ["ê[e] 전설반고모음", "i 앞 (ei/uei)", "给·味"],
        ["ê[ε] 전설반저모음", "i·ü 뒤 (ie/üe)", "街·夜·雪"],
        ["e[ə] 중설중모음", "경성·n·ng 앞 (en/eng/un/ueng)", "呢·恩·等"],
        ["e[ɣ] 후설반고모음", "단독, 자음 뒤", "饿·歌"],
        ["e[ɐ]", "二의 경우", "二"],
      ]},
      { type: "heading", text: "i 변이음 (3종)" },
      { type: "table", headers: ["변이음", "환경", "예"], rows: [
        ["i[ɿ] 설첨전음", "z, c, s 뒤", "字·词"],
        ["i[ʅ] 설첨후음", "zh, ch, sh, r 뒤", "知·是"],
        ["i[i] 설면모음", "설면음 성모 뒤 및 기타", "一·几·西"],
      ]},
      { type: "note", text: "변이음은 의미를 변별하지 않는 동일한 음위(音位)의 서로 다른 실현형" },
    ],
    quiz: [
      { q: "모음 분류의 3가지 기준은?", a: "① 혀의 전후 위치 ② 혀의 높낮이 ③ 입술 모양(원순·평순)" },
      { q: "'ian'에서 a의 변이음은?", a: "a[ε] 전설반저모음" },
      { q: "'ang'에서 a의 변이음은?", a: "a[ɑ] 후설저모음" },
      { q: "'歌'에서 e의 변이음은?", a: "e[ɣ] 후설반고모음" },
      { q: "'字'에서 i의 변이음은?", a: "i[ɿ] 설첨전음" },
    ]
  },
  {
    id: 9,
    title: "四呼와 성모의 결합",
    subtitle: "개구호·제치호·합구호·촬구호",
    emoji: "💋",
    color: "#1ABC9C",
    content: [
      { type: "heading", text: "四呼 분류 (입모양에 따른 운모 분류)" },
      { type: "table", headers: ["四呼", "조건", "예"], rows: [
        ["齐齿呼(제치호)", "개음이 i 혹은 주요모음이 i", "i, ia, ie, iao, iou, ian, in, iang, ing, iong"],
        ["合口呼(합구호)", "개음이 u 혹은 주요모음이 u", "u, ua, uo, uai, uei, uan, uen, uang, ueng"],
        ["撮口呼(촬구호)", "개음이 ü 혹은 주요모음이 ü", "ü, üe, üan, ün"],
        ["開口呼(개구호)", "개음 없고 주요모음이 i·u·ü가 아닌 것", "나머지 운모 전부"],
      ]},
      { type: "heading", text: "성모와 사호의 결합 규칙" },
      { type: "table", headers: ["성모", "결합 불가 사호"], rows: [
        ["b, p, m (双唇音)", "촬구호, u 제외한 합구호와 결합 안 함"],
        ["f (唇齿音)", "제치호·촬구호, u 제외 합구호와 결합 안 함"],
        ["d, t (舌尖中音)", "촬구호와 결합 안 함"],
        ["n, l (舌尖中音)", "모두 결합 가능"],
        ["j, q, x (舌面音)", "개구호·합구호와 결합 안 함"],
        ["g, k, h (舌根音)", "제치호·촬구호와 결합 안 함"],
        ["z, c, s (舌尖前音)", "제치호·촬구호와 결합 안 함"],
        ["zh, ch, sh, r (舌尖後音)", "제치호·촬구호와 결합 안 함"],
      ]},
      { type: "highlight", text: "모든 사호와 결합 가능한 성모: n, l 뿐\n결합 능력이 가장 강한 운모: 개구호\n출현 빈도가 가장 낮은 운모: 촬구호 (5개뿐, 5개 성모와만 결합)" },
    ],
    quiz: [
      { q: "四呼의 분류 기준은?", a: "운모의 첫 발음에 따라 달라지는 입모양" },
      { q: "모든 사호와 결합할 수 있는 성모는?", a: "n과 l" },
      { q: "j, q, x와 결합하지 않는 사호 2가지는?", a: "개구호와 합구호" },
      { q: "撮口呼(촬구호)의 조건은?", a: "개음이 ü 혹은 주요모음이 ü인 운모" },
      { q: "'iong'의 실제 음가와 한어병음상의 사호 분류는?", a: "실제 음가 [yŋ], 한어병음방안은 제치호로 분류" },
    ]
  },
  {
    id: 10,
    title: "성조의 역사",
    subtitle: "中古音·近古音·入派三声",
    emoji: "📈",
    color: "#D35400",
    content: [
      { type: "heading", text: "시대별 성조 체계" },
      { type: "table", headers: ["시기", "주요 자료", "성조 체계"], rows: [
        ["上古音 (周·秦·漢)", "《诗经》등 韵文·形声字", "논란 많음 (古有四聲이 현재 가장 보편적 학설)"],
        ["中古音 (魏晉~宋)", "《切韵》《廣韵》等韵图", "平·上·去·入 4성조 + 清浊에 따라 8가지 음높이"],
        ["近古音 (元·明·清)", "《中原音韵》(1324년)", "阴平·阳平·上声·去声 (入声 소실)"],
        ["현대 보통화", "-", "阴平·阳平·上声·去声 4성조 유지"],
      ]},
      { type: "heading", text: "중고음의 8성조" },
      { type: "highlight", text: "平声: 陰平·陽平 / 上声: 陰上·陽上 / 去声: 陰去·陽去 / 入声: 陰入·陽入\n→ 8개 음높이 중 이 체계를 가장 잘 유지하는 방언: 粤방언(광주어, 9성조)" },
      { type: "heading", text: "근고음의 성조 변화" },
      { type: "list", items: [
        "平声 → 阴平·阳平으로 분화 (平分阴阳): 성모의 清浊에 따라",
        "上声 → 전탁성모의 上声은 去声으로 변화 (浊上变去): 父·動·在·坐·士·是·後·近·上",
        "去声 → 그대로 去声",
        "入声 → 소실, 세 성조로 흩어짐 (入派三声)",
      ]},
      { type: "heading", text: "入派三声 규칙" },
      { type: "table", headers: ["성모 유형", "편입 성조", "예"], rows: [
        ["全浊声母字", "阳平", "国·德"],
        ["次浊声母字", "去声", "落·弱"],
        ["清声母字", "阴平·阳平·上声·去声 (불규칙)", "哭·急·脚·立"],
      ]},
    ],
    quiz: [
      { q: "중고음 시대의 주요 자료는?", a: "《切韵》과 《廣韵》" },
      { q: "중고음에서 8성조가 생긴 이유는?", a: "평·상·거·입 4성조가 성모의 清浊에 따라 각각 둘로 나뉘었기 때문" },
      { q: "중고음의 8성조 체계를 가장 잘 보존한 방언은?", a: "粤방언(광주어) - 9성조" },
      { q: "入派三声에서 全浊声母字가 편입되는 성조는?", a: "阳平" },
      { q: "《中原音韵》이 중요한 이유는?", a: "현재 표준어 성조 4성의 기틀을 마련했기 때문" },
    ]
  },
  {
    id: 11,
    title: "보통화의 성조",
    subtitle: "五度标调法·轻声",
    emoji: "🎼",
    color: "#2C3E50",
    content: [
      { type: "heading", text: "4성조 체계" },
      { type: "table", headers: ["성조", "調類", "調值", "五度標調法", "특징"], rows: [
        ["제1성", "阴平", "高平調", "5-5", "높고 평탄"],
        ["제2성", "阳平", "高升調", "3-5", "중간에서 높게 올라감"],
        ["제3성", "上声", "降升調(低降升調)", "2-1-4", "낮게 내려갔다가 올라감"],
        ["제4성", "去声", "全降調(高降調)", "5-1", "높은 데서 낮게 내려감"],
      ]},
      { type: "highlight", text: "調類: 성조의 종류 / 調值: 성조의 실제 음고 변화 형식\n→ 성조는 주로 音高(음높이)로 구성, 音强·音長과도 관련" },
      { type: "heading", text: "轻声(경성)" },
      { type: "text", text: "경성의 높낮이는 앞에 나오는 성조에 따라 결정됨:" },
      { type: "table", headers: ["앞 성조", "경성 높이", "예"], rows: [
        ["阴平+轻声", "2도", "妈妈·哥哥·他们"],
        ["阳平+轻声", "3도", "爷爷·便宜·石头"],
        ["上声+轻声", "4도", "姐姐·奶奶·我们"],
        ["去声+轻声", "1도", "爸爸·弟弟·妹妹"],
      ]},
      { type: "note", text: "경성으로 읽는 경우: 동태조사(了·着·过), 구조조사(的·得·地), 어기사(吗·吧), 접미사(子·头·们), 첩음어의 두 번째 음절 등" },
    ],
    quiz: [
      { q: "3성의 조값(五度标调法)은?", a: "2-1-4" },
      { q: "'去声+轻声' 조합에서 경성의 높이는 몇 도인가?", a: "1도" },
      { q: "調類와 調值의 차이는?", a: "調類=성조의 종류, 調値=성조의 실제 음고 변화 형식" },
      { q: "경성 형성에 결정적 역할을 하는 것은?", a: "음길이 (경성의 음길이는 일반 음절의 56%)" },
      { q: "광동어(粤语)의 조류 수는?", a: "9종" },
    ]
  },
  {
    id: 12,
    title: "한자 字體의 역사",
    subtitle: "甲骨文~行书까지",
    emoji: "✍️",
    color: "#795548",
    content: [
      { type: "heading", text: "자체 발전 순서" },
      { type: "table", headers: ["자체", "시기", "특징", "서사 재료"], rows: [
        ["甲骨文", "商(BC1600~1046)", "날카롭고 가는 서체(细瘦), 회화적 요소 강함, 같은 글자 모양 불통일", "거북 배껍질·소뼈"],
        ["金文", "商~漢(약1200년)", "넓고 굵은 서체(丰满粗肥), 이체자 많음, 점차 기호적 요소 증가", "청동기"],
        ["大篆(籒文)", "周代", "금문 이후 소전 이전, 실물 자료 적음", "-"],
        ["小篆", "秦 통일 이후", "최초 규범화된 문자체, 직사각형·둥글게(圆转弧形) 배열, 고대문자", "진시황 통일 문자"],
        ["隶书", "秦~漢", "예변(隶变): 가장 큰 字形 변화, 납작한 사각형(方折平直), 직선화, 파세도법", "한대 공식 서체"],
        ["草书", "漢代~", "초솔하고 간편, 예서를 흘려 쓴 서체, 간체자 형성에 영향", "보조적 성격"],
        ["楷书", "동한 후기~", "모범적·반듯함, 직선화·네모꼴(方正), 2000년간 변화 없이 통용", "현대 표준 한자"],
        ["行书", "동한 후기~", "楷书와 草书의 중간, 近楷不拘·近草不放, 필기체로 사용", "왕희지 蘭亭序"],
      ]},
      { type: "highlight", text: "고문자(곡선) = 상형화·회화성 / 금문자(직선) = 기호화·문자화\n갑골문: 细瘦(날카롭고 가늘다) ↔ 금문: 丰满粗肥(넓고 굵다)" },
      { type: "heading", text: "隶变의 특징" },
      { type: "list", items: [
        "① 소전(세로 직사각형) → 예서(가로로 퍼진 납작한 사각형, 方折平直)",
        "② 소전(둥근 곡선) → 예서(곧은 직선)",
        "③ 상형성 탈피 → 순수 부호(기호)로 변환",
        "④ 소전(감싸는 필체) → 예서(삐침, 波勢挑法)",
        "⑤ 편방(偏旁)의 간화와 병합",
      ]},
    ],
    quiz: [
      { q: "갑골문의 서체 특징은?", a: "细瘦(날카롭고 가늘다) - 귀갑·수골에 칼로 새겼기 때문" },
      { q: "금문의 서체 특징은?", a: "丰满粗肥(넓고 굵다) - 주물 틀에 새겼기 때문" },
      { q: "한자 역사에서 최초로 규범화된 문자체는?", a: "小篆" },
      { q: "隶变이란 무엇인가?", a: "篆書에서 隶書로의 변화로, 한자 字形이 가장 크게 변한 전환점" },
      { q: "楷书와 예서의 형태 차이는?", a: "예서=가로로 퍼진 형태, 楷书=세로로 길어진 형태" },
    ]
  },
  {
    id: 13,
    title: "說文解字와 금고문 논쟁",
    subtitle: "許慎·금문경·고문경",
    emoji: "📚",
    color: "#34495E",
    content: [
      { type: "heading", text: "許慎 《說文解字》" },
      { type: "table", headers: ["항목", "내용"], rows: [
        ["저자", "東漢 허신(許慎, 30~124년)"],
        ["완성", "22년에 걸쳐 완성 (AD100~121년)"],
        ["구성", "본문 14권 + 서목(목차) 1권"],
        ["표제자", "小篆 9,353자"],
        ["부수", "540부의 부수에 따라 배열"],
        ["의의①", "小篆의 자형구조 분석을 통해 한자 본의를 밝힌 최초의 한자학 이론서"],
        ["의의②", "최초의 부수배열법 자전"],
        ["의의③", "漢代 이전 중국 문자학 연구의 집대성"],
      ]},
      { type: "heading", text: "금문경(今文經)과 고문경(古文經)" },
      { type: "table", headers: ["구분", "今文經", "古文經"], rows: [
        ["형성 배경", "분서갱유 후 사람들의 기억으로 구전된 경전을 漢代 문자(예서)로 기록", "BC 146년 공자 구택 벽에서 발견된 원본 경전 (전서로 기록)"],
        ["기록 문자", "今文(예서)", "古文(篆書)"],
        ["공자 인식", "철학가·교육가·정치가, 6경의 대의·맥락 중시", "역사가, 6경을 역사적 사실 기술한 역사서로 이해"],
        ["결말", "전한(前漢)에 공식 인정 → 후한(後漢)에 고문경학으로 주도권 이전", "후한 말 정현(鄭玄)이 고문학 확립, 논쟁 종결"],
      ]},
      { type: "highlight", text: "논쟁의 시작: BC 146년 공자 구택 벽에서 고문경 발견\n논쟁의 기간: 전한 말~후한 말, 4차례에 걸쳐 200년간\n논쟁의 종결: 후한 말 정현(鄭玄, 127~200)이 고문경학 확립" },
      { type: "note", text: "《説文解字》를 지은 허신은 후한의 고문학파 - 저술의 목적에는 당시 시대적 상황(금고문 논쟁)이 반영되어 있음" },
    ],
    quiz: [
      { q: "《說文解字》의 표제자로 사용한 자체는?", a: "小篆 (9,353자)" },
      { q: "《說文解字》의 부수 수는?", a: "540부" },
      { q: "금문경학과 고문경학의 분열이 시작된 사건은?", a: "秦始皇의 분서갱유(BC 213년 경)" },
      { q: "고문경이 발견된 시기와 장소는?", a: "BC 146년 무렵, 공자 구택의 벽" },
      { q: "금고문 논쟁을 종결시킨 학자와 시기는?", a: "후한 말 정현(鄭玄, 127~200)이 고문경학을 확고한 지위에 올림" },
    ]
  },
];

export default function App() {
  const [activeUnit, setActiveUnit] = useState(null);
  const [activeTab, setActiveTab] = useState("content");
  const [quizIndex, setQuizIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizDone, setQuizDone] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUnits = units.filter(u =>
    u.title.includes(searchQuery) || u.subtitle.includes(searchQuery)
  );

  const handleUnitClick = (unit) => {
    setActiveUnit(unit);
    setActiveTab("content");
    setQuizIndex(0);
    setShowAnswer(false);
    setQuizDone([]);
  };

  const handleNextQuiz = () => {
    if (activeUnit && quizIndex < activeUnit.quiz.length - 1) {
      setQuizIndex(quizIndex + 1);
      setShowAnswer(false);
    } else {
      setQuizDone([...quizDone, activeUnit.id]);
      setActiveTab("done");
    }
  };

  const renderContent = (item, idx) => {
    if (item.type === "heading") return (
      <h3 key={idx} style={{color: activeUnit?.color, fontSize: "1rem", fontWeight: 700, margin: "1.2rem 0 0.5rem", fontFamily: "'Noto Serif KR', serif", borderBottom: `2px solid ${activeUnit?.color}22`, paddingBottom: "4px"}}>
        {item.text}
      </h3>
    );
    if (item.type === "text") return <p key={idx} style={{fontSize: "0.88rem", lineHeight: 1.8, color: "#444", margin: "0.4rem 0"}}>{item.text}</p>;
    if (item.type === "highlight") return (
      <div key={idx} style={{background: `${activeUnit?.color}11`, border: `1.5px solid ${activeUnit?.color}44`, borderRadius: 8, padding: "0.7rem 1rem", margin: "0.5rem 0", fontSize: "0.86rem", color: "#222", whiteSpace: "pre-line", fontFamily: "'Noto Sans KR', sans-serif", lineHeight: 1.9}}>
        {item.text}
      </div>
    );
    if (item.type === "note") return (
      <div key={idx} style={{background: "#FFF9C4", border: "1.5px solid #F9A825", borderRadius: 8, padding: "0.6rem 1rem", margin: "0.5rem 0", fontSize: "0.83rem", color: "#555"}}>
        💡 {item.text}
      </div>
    );
    if (item.type === "list") return (
      <ul key={idx} style={{margin: "0.4rem 0 0.4rem 1rem", padding: 0}}>
        {item.items.map((it, i) => <li key={i} style={{fontSize: "0.86rem", lineHeight: 1.8, color: "#444", marginBottom: 2}}>{it}</li>)}
      </ul>
    );
    if (item.type === "table") return (
      <div key={idx} style={{overflowX: "auto", margin: "0.5rem 0"}}>
        <table style={{width: "100%", borderCollapse: "collapse", fontSize: "0.82rem"}}>
          <thead>
            <tr style={{background: activeUnit?.color, color: "white"}}>
              {item.headers.map((h, i) => <th key={i} style={{padding: "6px 10px", textAlign: "left", fontWeight: 600}}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {item.rows.map((row, ri) => (
              <tr key={ri} style={{background: ri % 2 === 0 ? "#fafafa" : "white", borderBottom: "1px solid #eee"}}>
                {row.map((cell, ci) => <td key={ci} style={{padding: "6px 10px", color: "#333", verticalAlign: "top"}}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    return null;
  };

  return (
    <div style={{fontFamily: "'Noto Sans KR', sans-serif", background: "#F0F2F5", minHeight: "100vh", display: "flex", flexDirection: "column"}}>
      {/* Header */}
      <div style={{background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", padding: "1.5rem 2rem 1rem", color: "white"}}>
        <div style={{maxWidth: 900, margin: "0 auto"}}>
          <div style={{display: "flex", alignItems: "center", gap: 12, marginBottom: 8}}>
            <span style={{fontSize: "2rem"}}>🎓</span>
            <div>
              <h1 style={{margin: 0, fontSize: "1.4rem", fontWeight: 800, fontFamily: "'Noto Serif KR', serif", letterSpacing: "-0.5px"}}>
                중국어학의 이해 — 단원별 학습 프로그램
              </h1>
              <p style={{margin: 0, fontSize: "0.8rem", color: "#aaa", marginTop: 2}}>중간고사 대비 | 총 13개 단원</p>
            </div>
          </div>
          <input
            placeholder="단원 검색... (예: 성조, 변이음, 갑골문)"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{width: "100%", maxWidth: 500, padding: "8px 14px", borderRadius: 20, border: "none", fontSize: "0.88rem", background: "rgba(255,255,255,0.15)", color: "white", outline: "none", boxSizing: "border-box"}}
          />
        </div>
      </div>

      <div style={{flex: 1, maxWidth: 900, margin: "0 auto", padding: "1.2rem 1rem", width: "100%", boxSizing: "border-box"}}>
        {!activeUnit ? (
          /* Unit Grid */
          <div>
            <p style={{color: "#666", fontSize: "0.88rem", marginBottom: "1rem"}}>단원을 선택하여 학습을 시작하세요.</p>
            <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "0.8rem"}}>
              {filteredUnits.map(unit => (
                <div
                  key={unit.id}
                  onClick={() => handleUnitClick(unit)}
                  style={{
                    background: "white",
                    borderRadius: 12,
                    padding: "1.1rem 1.2rem",
                    cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                    borderLeft: `4px solid ${unit.color}`,
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <span style={{fontSize: "1.6rem", flexShrink: 0}}>{unit.emoji}</span>
                  <div>
                    <div style={{fontSize: "0.75rem", color: unit.color, fontWeight: 700, marginBottom: 2}}>제{unit.id}단원</div>
                    <div style={{fontSize: "0.92rem", fontWeight: 700, color: "#222", marginBottom: 2}}>{unit.title}</div>
                    <div style={{fontSize: "0.78rem", color: "#888"}}>{unit.subtitle}</div>
                    <div style={{marginTop: 8, fontSize: "0.75rem", color: "#aaa"}}>📝 퀴즈 {unit.quiz.length}문제</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Unit Detail */
          <div>
            {/* Back & Header */}
            <button onClick={() => setActiveUnit(null)} style={{background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: "0.88rem", padding: "4px 0", marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: 4}}>
              ← 단원 목록으로
            </button>
            <div style={{background: "white", borderRadius: 14, padding: "1.2rem 1.5rem", marginBottom: "1rem", borderLeft: `5px solid ${activeUnit.color}`, boxShadow: "0 2px 8px rgba(0,0,0,0.07)"}}>
              <div style={{display: "flex", alignItems: "center", gap: 10}}>
                <span style={{fontSize: "2rem"}}>{activeUnit.emoji}</span>
                <div>
                  <div style={{fontSize: "0.75rem", color: activeUnit.color, fontWeight: 700}}>제{activeUnit.id}단원</div>
                  <h2 style={{margin: 0, fontSize: "1.2rem", fontWeight: 800, color: "#222"}}>{activeUnit.title}</h2>
                  <div style={{fontSize: "0.82rem", color: "#888"}}>{activeUnit.subtitle}</div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div style={{display: "flex", gap: 8, marginBottom: "1rem"}}>
              {["content", "quiz", "done"].map(tab => (
                <button
                  key={tab}
                  onClick={() => { setActiveTab(tab); if (tab === "quiz") { setQuizIndex(0); setShowAnswer(false); } }}
                  style={{
                    padding: "8px 18px",
                    borderRadius: 20,
                    border: "none",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    background: activeTab === tab ? activeUnit.color : "#E8E8E8",
                    color: activeTab === tab ? "white" : "#666",
                    transition: "all 0.2s",
                  }}
                >
                  {tab === "content" ? "📖 핵심 내용" : tab === "quiz" ? "❓ 퀴즈" : "✅ 완료"}
                </button>
              ))}
            </div>

            {/* Content Tab */}
            {activeTab === "content" && (
              <div style={{background: "white", borderRadius: 12, padding: "1.2rem 1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)"}}>
                {activeUnit.content.map((item, idx) => renderContent(item, idx))}
                <div style={{marginTop: "1.5rem", textAlign: "center"}}>
                  <button
                    onClick={() => setActiveTab("quiz")}
                    style={{background: activeUnit.color, color: "white", border: "none", padding: "10px 28px", borderRadius: 20, cursor: "pointer", fontWeight: 700, fontSize: "0.9rem"}}
                  >
                    퀴즈로 넘어가기 →
                  </button>
                </div>
              </div>
            )}

            {/* Quiz Tab */}
            {activeTab === "quiz" && (
              <div style={{background: "white", borderRadius: 12, padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)"}}>
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem"}}>
                  <span style={{fontSize: "0.82rem", color: "#888"}}>문제 {quizIndex + 1} / {activeUnit.quiz.length}</span>
                  <div style={{flex: 1, margin: "0 12px", height: 6, background: "#F0F0F0", borderRadius: 3}}>
                    <div style={{height: 6, background: activeUnit.color, borderRadius: 3, width: `${((quizIndex) / activeUnit.quiz.length) * 100}%`, transition: "width 0.3s"}} />
                  </div>
                </div>

                <div style={{background: `${activeUnit.color}08`, border: `2px solid ${activeUnit.color}33`, borderRadius: 12, padding: "1.5rem", marginBottom: "1rem", minHeight: 80}}>
                  <div style={{fontSize: "0.78rem", color: activeUnit.color, fontWeight: 700, marginBottom: 8}}>Q{quizIndex + 1}.</div>
                  <div style={{fontSize: "1rem", fontWeight: 700, color: "#222", lineHeight: 1.7}}>
                    {activeUnit.quiz[quizIndex].q}
                  </div>
                </div>

                {!showAnswer ? (
                  <div style={{textAlign: "center"}}>
                    <button
                      onClick={() => setShowAnswer(true)}
                      style={{background: activeUnit.color, color: "white", border: "none", padding: "10px 28px", borderRadius: 20, cursor: "pointer", fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.5rem"}}
                    >
                      정답 확인
                    </button>
                  </div>
                ) : (
                  <div>
                    <div style={{background: "#E8F5E9", border: "2px solid #4CAF50", borderRadius: 12, padding: "1rem 1.2rem", marginBottom: "1rem"}}>
                      <div style={{fontSize: "0.78rem", color: "#388E3C", fontWeight: 700, marginBottom: 6}}>✅ 정답</div>
                      <div style={{fontSize: "0.92rem", color: "#222", lineHeight: 1.8, whiteSpace: "pre-wrap"}}>{activeUnit.quiz[quizIndex].a}</div>
                    </div>
                    <div style={{display: "flex", gap: 8, justifyContent: "center"}}>
                      {quizIndex > 0 && (
                        <button onClick={() => { setQuizIndex(quizIndex - 1); setShowAnswer(false); }} style={{background: "#EEE", color: "#444", border: "none", padding: "9px 20px", borderRadius: 20, cursor: "pointer", fontWeight: 600}}>
                          ← 이전
                        </button>
                      )}
                      <button onClick={handleNextQuiz} style={{background: activeUnit.color, color: "white", border: "none", padding: "9px 24px", borderRadius: 20, cursor: "pointer", fontWeight: 700}}>
                        {quizIndex < activeUnit.quiz.length - 1 ? "다음 →" : "완료 ✓"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Done Tab */}
            {activeTab === "done" && (
              <div style={{background: "white", borderRadius: 12, padding: "2rem", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)"}}>
                <div style={{fontSize: "3rem", marginBottom: "1rem"}}>🎉</div>
                <h3 style={{color: activeUnit.color, fontFamily: "'Noto Serif KR', serif"}}>단원 학습 완료!</h3>
                <p style={{color: "#666", fontSize: "0.9rem"}}>
                  <strong>{activeUnit.title}</strong> 단원의 핵심 내용과 퀴즈 {activeUnit.quiz.length}문제를 모두 학습했습니다.
                </p>
                <div style={{display: "flex", gap: 10, justifyContent: "center", marginTop: "1.5rem", flexWrap: "wrap"}}>
                  <button onClick={() => { setQuizIndex(0); setShowAnswer(false); setActiveTab("quiz"); }} style={{background: "#EEE", color: "#444", border: "none", padding: "9px 20px", borderRadius: 20, cursor: "pointer", fontWeight: 600}}>
                    🔄 퀴즈 다시 풀기
                  </button>
                  <button onClick={() => setActiveUnit(null)} style={{background: activeUnit.color, color: "white", border: "none", padding: "9px 24px", borderRadius: 20, cursor: "pointer", fontWeight: 700}}>
                    다른 단원 학습하기
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{textAlign: "center", padding: "1rem", color: "#bbb", fontSize: "0.78rem"}}>
        중국어학의 이해 중간고사 대비 학습 프로그램 • 총 {units.length}개 단원 • 총 {units.reduce((s, u) => s + u.quiz.length, 0)}개 퀴즈
      </div>
    </div>
  );
}
