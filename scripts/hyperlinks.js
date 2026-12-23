// References are permanent book slugs or original Naver IDs, independent of print order.
// Source, 1-based block, first exact Korean and English phrases, destination.
export const phrases = [
  // 낙뢰
  ["lightning", 1, "거센 비", "rain", "223454342810"],
  ["lightning", 1, "창문", "window", "self-collage-2"],
  ["lightning", 3, "화재경보 사이렌", "fire siren", "umbrella"],
  ["lightning", 53, "담배 한 개비", "a cigarette", "223503552969"],
  // 스물다섯 스물하나
  ["twenty-five", 3, "교도소", "Prison", "222097579281"],
  ["twenty-five", 9, "흡연장", "smoking area", "223617825443"],
  ["twenty-five", 74, "자기계발", "self-improvement", "223468267490"],
  ["twenty-five", 135, "가 보지 못한 길에 대한 환상", "romanticizes the road they didn’t take", "222097580894"],
  // 죽음을 그리워하며
  ["longing", 19, "어쩌면 우리는 죽음을 그리워하는지도 모른다", "Perhaps what we long for is death", "222776460658"],
  ["longing", 26, "예비군", "reservists", "reservist"],
  ["longing", 32, "전철역", "subway station", "station"],
  ["longing", 33, "잡생각", "idle thoughts", "223653061577"],
  ["longing", 52, "사이렌", "a siren", "223686535809"],
  // 작동
  ["operation", 43, "일기", "diary", "diary"],
  ["operation", 98, "책임과 원인 제공", "responsibility and causation", "222097579281"],
  ["operation", 110, "재떨이", "ashtray", "223503552969"],
  // 당신은 행복하십니까?
  ["happy", 1, "행복해지는 방법", "The way to be happy", "feel-good"],
  ["happy", 70, "혁명", "revolution", "revolution"],
  ["happy", 91, "절도 및 강도", "theft and robbery", "222097579281"],
  // 도덕 더덕
  ["deodeok", 5, "처음 아니지", "your first time", "first-time"],
  ["deodeok", 9, "잊으려고 적어 왔다는 것", "writing things down in order to forget", "222594656414"],
  // 음모/크리스마스의 기적
  ["christmas", 4, "양자역학", "quantum mechanics", "quantum-computers"],
  ["christmas", 4, "영생", "eternal life", "eternity"],
  ["christmas", 7, "하루키", "Haruki Murakami", "222682947621"],
  ["christmas", 12, "보르헤스", "Borges", "ficciones"],
  ["christmas", 12, "이 세상에 새로운 것은 더 이상 없었다", "nothing new left in the world", "prophecy"],
  ["christmas", 76, "예수의 재림", "the Second Coming of Christ", "universality"],
  // 천국의 비밀
  ["heaven", 5, "지옥", "hell", "223584048414"],
  ["heaven", 18, "멋진 신세계", "Brave New World", "feel-good"],
  ["heaven", 21, "사람은 빵만으로 살지 않는다", "Man shall not live by bread alone", "223823417542"],
  // 가방 안의 위협
  ["backpack", 1, "무언가를 자주 잃어버리다", "losing things so regularly", "223546603426"],
  ["backpack", 2, "지하철", "subway", "station"],
  ["backpack", 9, "고양이", "cat", "222509885821"],
  // 노르웨이 전기
  ["norway", 2, "감각 스케치", "A Sketch of Sensations", "sketch"],
  ["norway", 22, "언어학", "linguistics", "223791672836"],
  ["norway", 58, "팔레스타인", "Palestine", "ramallah"],
  ["norway", 73, "내가 진실로 진실로 너희에게 말한다", "verily verily I say unto you", "self-collage-5"],
  ["norway", 73, "키린지", "Kirinji", "223769162143"],
  // 예술과 외설의 경계에 관한 스케치
  ["sketch", 2, "현대미술관", "contemporary art museum", "museums-1"],
  ["sketch", 10, "소변기", "urinal", "operation"],
  ["sketch", 13, "보르헤스", "Borges", "ficciones"],
  ["sketch", 86, "침묵", "silence", "223769246682"],
  ["sketch", 93, "멈춰", "Stop", "still"],
  ["sketch", 147, "팔레스타인", "Palestinian", "ramallah"],
  // 교차쓰기 실험 01 - '눕는 사자'
  ["reclining-lion", 2, "친구 Y", "a friend of mine, Y", "223931443578"],
  ["reclining-lion", 34, "마인츠", "Mainz", "mainz"],
  ["reclining-lion", 149, "천부적인 재능", "innate gift", "222144452160"],
  // 땅에 머물다
  ["ground", 9, "라말라", "Ramallah", "ramallah"],
  // Feel Good Inc.
  ["feel-good", 3, "SF", "science fiction", "223621532480"],
  ["feel-good", 7, "행복", "happiness", "happy"],
  ["feel-good", 25, "빌 게이츠", "Bill Gates", "remote-control"],
  // (정보) COVID-19 백신을 맞으면 Bill Gates에게 조종당하는 확실한 증거
  ["remote-control", 17, "일루미나티, 혹은 프리메이슨", "the Illuminati, or the Freemasons", "wizard"],
  // 백승주, 「부끄러우면 팬티벗고 공중제비를 도는 몽골리안 그녀와 보내는 밤들이 너무 자극적인 나머지 이세계로 전이된 나는 그만 마나회복스탯 MAX를 찍고 마법사로 전직해버렸답니다」
  ["wizard", 12, "라이트노벨", "light novels", "222097585406"],
  ["wizard", 15, "외설", "pornography", "sketch"],
  ["wizard", 15, "무라카미 하루키", "Haruki Murakami", "222682947621"],
  ["wizard", 23, "에밀 아자르", "Émile Ajar", "222594651809"],
  ["wizard", 24, "이 또한 이미 예견되어 있었는가", "Had this too been foretold", "prophecy"],
  ["wizard", 36, "픽션들", "Ficciones", "ficciones"],
  ["wizard", 41, "일루미나티, 혹은 프리메이슨", "the Illuminati or the Freemasons", "remote-control"],
  // 영생에 관한 화재
  ["eternity", 1, "예수의 실존", "existence of Jesus", "universality"],
  ["eternity", 5, "천국", "heaven", "heaven"],
  ["eternity", 8, "백승주", "Baek Seung-ju", "wizard"],
  // 모든 것이 모든 것의 모든 것을 예견하는 세상
  ["prophecy", 7, "예수", "Jesus", "universality"],
  ["prophecy", 9, "하나님의 교회", "The Church of God", "tank"],
  ["prophecy", 19, "그 또한 이미 예견되어 있었기 때문", "that too had already been foreseen", "wizard"],
  ["prophecy", 21, "호르헤 루이스 보르헤스", "Jorge Luis Borges", "ficciones"],
  ["prophecy", 21, "틀뢴, 우크바르, 오르비스 테르티우스", "Tlön, Uqbar, Orbis Tertius", "egypt"],
  ["prophecy", 32, "이 세상에 새로운 것은 없다는 사실", "nothing new under the sun", "christmas"],
  ["prophecy", 33, "양자역학적 관측", "quantum mechanical observation", "quantum-computers"],
  ["prophecy", 38, "이 또한 미리 예견되어 있었다", "this too, of course, had been foreseen", "feel-good"],
  // Self Collage
  ["self-collage", 3, "포토덤프", "photo dumps", "223539787661"],
  ["self-collage", 3, "스페셜 짧은 글 덤프", "special little dump of short pieces", "self-collage-2"],
  ["self-collage", 54, "언어학", "linguistics", "223791672836"],
  ["self-collage", 186, "생각하기에 따라 누구나 랍비", "Anyone can be a rabbi, depending on how you look at it", "rabbi"],
  ["self-collage", 381, "자기계발", "self-improvement", "223468267490"],
  ["self-collage", 386, "굴다리 아래서", "under the railway bridge", "223454342511"],
  ["self-collage", 443, "핫찐의 시대", "The age of the hot dork", "hot-jjin"],
  // Self Collage 2
  ["self-collage-2", 3, "Self Collage", "Self Collage", "self-collage"],
  ["self-collage-2", 3, "미완성의 시들과 문장들", "every unfinished poem and sentence", "self-collage-3"],
  ["self-collage-2", 6, "나의 머릿속엔 창문이 있어", "there’s a window in my head", "seven-thirty-eight"],
  ["self-collage-2", 180, "일기장", "diary", "diary"],
  ["self-collage-2", 218, "크리스마스", "Christmas", "christmas"],
  ["self-collage-2", 284, "오타쿠", "otaku", "223686442369"],
  // Self Collage 3
  ["self-collage-3", 7, "소변기", "urinal", "operation"],
  ["self-collage-3", 54, "지옥", "hell", "223584048414"],
  ["self-collage-3", 362, "비판과 비난", "criticism and condemnation", "criticism"],
  ["self-collage-3", 457, "우덜식으로", "how we do things ’round here", "jamboree"],
  ["self-collage-3", 473, "텍스트에 의미를 부여하는", "gives that text meaning", "music-after-ai"],
  ["self-collage-3", 560, "4편", "part four", "self-collage-4"],
  // Self Collage 4
  ["self-collage-4", 3, "오려붙여야", "cut things out", "self-collage-5"],
  ["self-collage-4", 237, "고양이", "cat", "222509885821"],
  ["self-collage-4", 287, "딸기", "strawberry", "strawberry-whale"],
  ["self-collage-4", 292, "침묵", "silent", "223769246682"],
  // Self Collage 5
  ["self-collage-5", 3, "5개의 이야기", "five stories", "self-collage"],
  ["self-collage-5", 9, "내가 진실로 진실로 너희에게 말한다", "Verily verily I say unto you", "machinery"],
  ["self-collage-5", 22, "기분전환", "change of pace", "change-of-pace"],
  ["self-collage-5", 23, "재떨이", "Ashtrays", "223503552969"],
  ["self-collage-5", 50, "컨템포러리", "contemporary", "contemporary"],
  ["self-collage-5", 74, "기차역", "train station", "station"],
  ["self-collage-5", 124, "행복은", "happiness", "happy"],
  ["self-collage-5", 177, "크리스마스의 기적", "a Christmas miracle", "christmas"],
  ["self-collage-5", 178, "노르웨이", "Norway", "norway"],
  ["self-collage-5", 207, "일기", "diary", "diary"],
  // 딸기 고래밥
  ["strawberry-whale", 12, "외설", "obscenity", "sketch"],
  ["strawberry-whale", 15, "범죄자가 줄어드려면", "reducing crime", "222097579281"],
  ["strawberry-whale", 15, "성매매", "prostitution", "ground"],
  ["strawberry-whale", 18, "인공지능", "AI", "music-after-ai"],
  // 최첨단기계장치로이루어진작은사회
  ["machinery", 2, "핫찐", "a hot dork", "hot-jjin"],
  ["machinery", 3, "우덜식의 미학", "The aesthetics of how we do things ’round here", "jamboree"],
  ["machinery", 3, "아제르바이잔", "Azerbaijan", "223483954467"],
  // 처음이라는 착각
  ["first-time", 41, "그렇게 생각하니 한결 마음이 편해졌다", "felt considerably better at the thought", "machinery"],
  // 멈춤
  ["still", 2, "세상은 멈춰있는데", "The world stood still", "223806502490"],
  ["still", 144, "잠시 대기", "Please wait", "223686535809"],
  // 아랍, 스캠, 우덜식의 향연
  ["egypt", 8, "버킷리스트", "bucket list", "late-summer"],
  ["egypt", 12, "비판 아닌 비판", "critique", "criticism"],
  ["egypt", 28, "보르헤스", "Borges", "ficciones"],
  ["egypt", 28, "단 하나의 농담", "one single joke", "one-joke"],
  ["egypt", 28, "틀뢴, 우크바르, 오르비스 테르티우스", "Tlön, Uqbar, Orbis Tertius", "cyber-archaeology"],
  // 독일 철도는 왜 이모양일까?
  ["german-rail", 2, "중앙역", "Hauptbahnhof", "station"],
  ["german-rail", 5, "독일 철도", "German Railways", "223823305661"],
  ["german-rail", 17, "민영화", "privatization", "stuttgart"],
  // 로마 단상
  ["rome", 2, "현대미술관", "contemporary art museums", "museums-1"],
  ["rome", 7, "유명 관광지", "a famous tourist attraction", "hamburg"],
  // 나는 감탄을 위해 여행하지 않는다
  ["hamburg", 3, "낯선 도시", "strange city", "cities"],
  ["hamburg", 5, "관광객들이 기피하는", "tourists avoid", "gaze"],
  ["hamburg", 6, "교환학생", "on exchange", "alexanderplatz"],
  ["hamburg", 8, "길고양이", "stray cat", "222509885821"],
  ["hamburg", 14, "함부르크", "Hamburg", "hamburg-bar"],
  // 유럽의 살고 싶은 (혹은 별로 안 살고 싶은) 도시들에 관하여(上)
  ["cities", 2, "교환학생", "my semester abroad", "alexanderplatz"],
  ["cities", 12, "로마", "Rome", "rome"],
  ["cities", 20, "테이트모던", "Tate Modern", "223823417542"],
  ["cities", 26, "헬싱키", "Helsinki", "museums-2"],
  // (스압, 작성중) 봉하마을 방문기
  ["bongha", 1, "버킷리스트", "bucket list", "late-summer"],
  ["bongha", 5, "대전역", "Daejeon Station", "station"],
  ["bongha", 43, "인터넷 문화", "internet culture", "223806151304"],
  ["bongha", 127, "가방", "bag", "backpack"],
  // 생각하기에 따라 누구나 랍비
  ["rabbi", 9, "찍히는 것에 대단히 민감하다", "extremely sensitive about having their picture taken", "self-collage"],
  ["rabbi", 29, "거리의 노숙자", "the homeless man on the street", "gaze"],
  // Mainz Fassenacht 그리고 Kim Kwang Seok
  ["mainz", 4, "교환학생", "on exchange", "alexanderplatz"],
  ["mainz", 5, "프랑크프루트 역", "Frankfurt station", "german-rail"],
  ["mainz", 11, "천국", "heaven", "heaven"],
  // 기차역
  ["station", 12, "철도 파업", "a rail strike", "german-rail"],
  ["station", 30, "흡연구역", "smoking area", "223617825443"],
  ["station", 49, "스마트폰", "smartphone", "phono-sapiens"],
  // '픽션들'은 포스트모더니즘 시대의 성경이다
  ["ficciones", 4, "딸기", "strawberry", "strawberry-whale"],
  ["ficciones", 18, "밤의 여행자들", "The Disaster Tourist", "night-travelers"],
  ["ficciones", 20, "스페인어", "Spanish", "la-puerta"],
  ["ficciones", 20, "교환학생", "on exchange", "alexanderplatz"],
  ["ficciones", 22, "김아영", "Ayoung Kim", "museums-2"],
  ["ficciones", 34, "소변기", "urinal", "operation"],
  // 김희재 '탱크', 신이 없는 시대의 믿음에 관하여
  ["tank", 3, "DMZ", "the DMZ", "longing"],
  ["tank", 13, "무진기행", "A Journey to Mujin", "222594649802"],
  ["tank", 13, "시골로 출장을 나온 공무원", "civil servant out in the country on business", "jamboree"],
  ["tank", 14, "하나님의 교회", "the Church of God", "prophecy"],
  ["tank", 16, "보르헤스", "Borges", "ficciones"],
  ["tank", 16, "영감", "inspiration", "222097576243"],
  ["tank", 27, "예수", "Jesus", "universality"],
  ["tank", 29, "천국", "heaven", "heaven"],
  // 그는 라말라에서 무엇을 보았는가
  ["ramallah", 2, "이집트", "Egypt", "egypt"],
  ["ramallah", 2, "일기", "diary", "diary"],
  ["ramallah", 2, "라말라", "Ramallah", "ground"],
  // 윤고은, '밤의 여행자들'에 관해 짧게 하고픈 이야기들
  ["night-travelers", 4, "형식", "form", "ficciones"],
  ["night-travelers", 24, "장르소설", "Genre fiction", "222097585406"],
  ["night-travelers", 24, "1Q84", "1Q84", "222682947621"],
  // 나쓰메 소세키 『마음』
  ["kokoro", 6, "도덕", "moral", "deodeok"],
  ["kokoro", 6, "명작", "masterpieces", "222425775390"],
  ["kokoro", 19, "범죄자", "criminals", "222097579281"],
  // 김영하, '나는 나를 파괴할 권리가 있다'
  ["destroy-myself", 4, "허세", "swagger", "naengmyeon"],
  ["destroy-myself", 5, "하루키", "Haruki Murakami", "222682947621"],
  // 지난 한달간의 독서 기록(+ 영화)
  ["reading-list", 4, "명작", "A masterpiece", "222425775390"],
  ["reading-list", 10, "하루키병", "Haruki fever", "222682947621"],
  ["reading-list", 10, "무진기행", "A Journey to Mujin", "222594649802"],
  ["reading-list", 13, "외설", "obscenity", "sketch"],
  // 미키 17은 왜?
  ["mickey-17", 2, "챗지피티", "ChatGPT", "223084772834"],
  ["mickey-17", 5, "SF", "science fiction", "223621532480"],
  ["mickey-17", 24, "농담", "joke", "one-joke"],
  ["mickey-17", 40, "씹덕", "otaku", "222891866429"],
  // Science Fiction 평양냉면 맛있게 먹는 법(How to)
  ["naengmyeon", 1, "SF", "science fiction", "223621532480"],
  ["naengmyeon", 1, "포스트모더니즘", "postmodernism", "ficciones"],
  ["naengmyeon", 3, "DMZ", "the DMZ", "longing"],
  ["naengmyeon", 3, "짬밥", "mess hall food", "224090377061"],
  ["naengmyeon", 3, "나는 나를 파괴할 권리가 있다", "I Have the Right to Destroy Myself", "destroy-myself"],
  ["naengmyeon", 4, "다시 평양냉면 얘기로 돌아와서", "Back to Pyongyang naengmyeon", "attic/broth.html"],
  ["naengmyeon", 7, "모든 것이 모든 것의 모든 것을 예언하는 생각", "The Idea That Everything Predicts Everything About Everything", "prophecy"],
  // 유럽의 현대미술관 (上)
  ["museums-1", 16, "컨템포러리", "contemporary art", "contemporary"],
  ["museums-1", 17, "파리에선 한국어가 힙하다", "In Paris, Korean Is Hip", "223823417542"],
  ["museums-1", 46, "베를린", "Berlin", "cities"],
  // 유럽의 현대미술관 (中)
  ["museums-2", 12, "파리", "Paris", "223823417542"],
  ["museums-2", 13, "독일 철도는 왜 이모양일까?", "What’s Wrong with the German Railways?", "german-rail"],
  ["museums-2", 16, "헬싱키", "Helsinki", "cities"],
  ["museums-2", 48, "김아영", "Ayoung Kim", "ficciones"],
  ["museums-2", 48, "씹덕", "otaku", "222891866429"],
  ["museums-2", 49, "농담", "Jokes", "one-joke"],
  // 컨템포러리 아트란 무엇인가: 경계를 허무는 것이다
  ["contemporary", 1, "KTX 첫차", "the first KTX", "station"],
  ["contemporary", 3, "밤을 새운 채", "stayed up all night", "seven-thirty-eight"],
  // 혁명의 시대
  ["revolution", 3, "키린지", "Kirinji", "223769162143"],
  ["revolution", 6, "혁명", "revolution", "223447015735"],
  ["revolution", 6, "기득권", "establishment", "222425771434"],
  ["revolution", 9, "고양이", "cat", "222509885821"],
  ["revolution", 10, "가방", "bags", "backpack"],
  // 최근 며칠간의 음감 기록
  ["listening-1", 3, "양자역학", "quantum mechanics", "quantum-computers"],
  ["listening-1", 3, "앨범을 대충 10개", "ten albums or so", "listening-2"],
  ["listening-1", 3, "전날 밤을 새고", "after the all-nighter", "seven-thirty-eight"],
  ["listening-1", 9, "재능", "gift", "222144452160"],
  // 오랜만에 다시 올리는 음감 기록
  ["listening-2", 1, "버즈를 잃어버려서", "Lost my Galaxy Buds", "backpack"],
  ["listening-2", 29, "키린지", "Kirinji", "223769162143"],
  ["listening-2", 38, "음감 기록", "listening log", "listening-1"],
  // 사람이 절대 AI보다 나은 음악을 만들 수 없는 때가 올 것이다.
  ["music-after-ai", 18, "의미를 부여한다", "gives it meaning", "self-collage-3"],
  ["music-after-ai", 19, "독자의 가치관과 경험", "The reader’s values and experiences", "entropy"],
  ["music-after-ai", 25, "콜라주 작업", "making a collage", "self-collage-4"],
  ["music-after-ai", 41, "AI가 쓴 글", "AI writing", "dawn"],
  // 노래로 스페인어 공부하기 - La puerta es el amor (Frozen: Una  Aventura Congelada)
  ["la-puerta", 2, "라틴 스페인어", "Latin American Spanish", "223786938523"],
  // 오직 하나의 좋은 농담을 생각해내기 위해 아주 긴 시간과 노력을 바치고 싶다
  ["one-joke", 5, "재미있는 영화", "entertaining film", "mickey-17"],
  ["one-joke", 6, "좋은 음악", "Good music", "listening-2"],
  ["one-joke", 6, "좋은 글", "Good writing", "diary"],
  // 현대사회의 기록에 관하여
  ["cyber-archaeology", 7, "예전에 내가 쓴 글들", "things I wrote years ago", "222144456424"],
  ["cyber-archaeology", 11, "일기", "diary", "diary"],
  ["cyber-archaeology", 19, "인공지능", "AI", "metaphor"],
  ["cyber-archaeology", 26, "호르헤 루이스 보르헤스", "Jorge Luis Borges", "ficciones"],
  ["cyber-archaeology", 26, "틀뢴, 우크바르, 오르비스 테르티우스", "Tlön, Uqbar, Orbis Tertius", "prophecy"],
  // 고등학생 수준에서 양자컴퓨터를 알아보자
  ["quantum-computers", 57, "슈뢰딩거의 고양이", "Schrödinger’s cat", "222509885821"],
  ["quantum-computers", 71, "비선형광학", "nonlinear optics", "224019368217"],
  // 인공지능을 활용한 대립적 기표의 병치와 은유적 유사성 탐구: 이질적 대상 간 내러티브의 잠재적 변주
  ["metaphor", 134, "에너지", "energy", "energy"],
  ["metaphor", 150, "보르헤스", "Borges", "ficciones"],
  ["metaphor", 191, "컨템포러리", "contemporary", "contemporary"],
  ["metaphor", 233, "영감", "inspiration", "222097576243"],
  // 포노 사피엔스: 혁명인가, 허상인가?
  ["phono-sapiens", 2, "디지털 네이티브", "Digital Natives", "cyber-archaeology"],
  ["phono-sapiens", 12, "ChatGPT", "ChatGPT", "music-after-ai"],
  ["phono-sapiens", 12, "사회과학", "social sciences", "entropy"],
  // 자연과학의 용어가 사회과학에 남용되고 있다는 문제제기에 관한 비판
  ["entropy", 8, "양자역학", "quantum mechanics", "quantum-computers"],
  ["entropy", 8, "비판하려고", "criticize", "criticism"],
  ["entropy", 18, "텍스트에 의미를 부여하는", "giving a text meaning", "music-after-ai"],
  ["entropy", 19, "SF", "SF", "223621532480"],
  ["entropy", 19, "메타포", "metaphor", "metaphor"],
  // Stuttgart’s Economic Resilience Stemming From Civil Society
  ["stuttgart", 13, "Stuttgart 21", "Stuttgart 21", "german-rail"],
  // 에.-너.-지의 중심과 공.-간.의 사.고 안녕하세요. 반갑습니다. 이 견해는 고 문.-익-.환 목.-사님
  ["energy", 15, "생각으로 토론", "a debate by thought", "223806151304"],
  // 모르는 만큼 보인다
  ["blind-spot", 6, "보르헤스", "Borges", "ficciones"],
  ["blind-spot", 7, "영감", "inspiration", "222097576243"],
  ["blind-spot", 7, "과학적 사고", "scientific thought", "entropy"],
  ["blind-spot", 13, "지구가 평평하다고 믿는 사람들", "People who believe the earth is flat", "223806151304"],
  ["blind-spot", 13, "상대방을 설득", "persuade the other side", "criticism"],
  // 제너럴리스트
  ["generalist", 4, "실험실", "lab", "blind-spot"],
  ["generalist", 11, "교수님", "professors", "223793095382"],
  // 삭발에 관하여
  ["arusha", 12, "미용실", "barbershop", "two-old-men"],
  // 두 노인
  ["two-old-men", 1, "삭발", "buzz cut", "arusha"],
  ["two-old-men", 2, "노인", "old man", "223566982980"],
  ["two-old-men", 15, "독일로 교환학생", "Germany on an exchange", "alexanderplatz"],
  ["two-old-men", 21, "베를린", "Berlin", "cities"],
  // 시선으로부터
  ["gaze", 5, "서울역", "Seoul Station", "station"],
  ["gaze", 6, "지구 평평론자들", "flat-earthers", "223806151304"],
  ["gaze", 14, "관광객들이 기피하는 장소들", "places tourists steer clear of", "hamburg"],
  // Conversation With German Gays 독일 게이들과의 대화
  ["hamburg-bar", 2, "함부르크의 한 노포", "a restaurant in Hamburg that’s been around forever", "hamburg"],
  ["hamburg-bar", 10, "재밌는 농담이네", "that’s a good one", "one-joke"],
  // 교환학생, 무역전쟁, 비대한 자의식
  ["alexanderplatz", 4, "관세 정책", "tariff policy", "stuttgart"],
  // 카이스트 과학기술예비군 1년차 후기
  ["reservist", 14, "오목", "Gomoku", "223473140297"],
  ["reservist", 17, "사격교육장", "the marksmanship training area", "224090377061"],
  ["reservist", 40, "교환학생", "my semester abroad", "alexanderplatz"],
  // 잼버리, 우덜식의 미학
  ["jamboree", 5, "무진기행", "A Journey to Mujin", "222594649802"],
  ["jamboree", 5, "시골에 출장을 나온 공무원", "civil servant out in the country on business", "tank"],
  ["jamboree", 6, "제너럴리스트들", "Generalists", "generalist"],
  ["jamboree", 8, "담배를 피우기 시작하는", "take up smoking", "quitting"],
  // 제 눈에 안경
  ["umbrella", 7, "비가 사람을 감상적으로 만든 탓도 있다", "The rain’s partly to blame. It makes you sentimental", "223454342810"],
  ["umbrella", 8, "사이렌 소리", "A siren", "tank"],
  ["umbrella", 10, "혁명", "revolutions", "223447015735"],
  ["umbrella", 10, "화를 내는", "getting angry", "criticism"],
  // 넋두리
  ["complaints", 6, "스트레스", "stress", "223653061577"],
  ["complaints", 8, "일기장", "diary", "diary"],
  ["complaints", 11, "구린 글을 쓰지 않고 싶었다", "didn’t want to write stuff that stank", "dawn"],
  // '나 하나쯤이야'
  ["just-me", 2, "불법 다운로드", "Illegal downloads", "222358033153"],
  // 명분에 관하여
  ["justification", 6, "차별", "discrimination", "222439829944"],
  ["justification", 6, "평등", "equality", "222425781915"],
  // 재분배
  ["redistribution", 6, "재능", "talent", "222144452160"],
  ["redistribution", 14, "능력주의", "Meritocracy", "222425781915"],
  // 금연 캠페인에는 혁신이 필요하다
  ["campaign", 3, "이참에금연", "MightAsWellQuit", "223503552969"],
  ["campaign", 9, "담배를 끊어야겠다는 생각", "I really ought to quit smoking", "last-month"],
  ["campaign", 11, "담배를 피우기 시작하는지", "start smoking", "quitting"],
  // 핫찐의 시대
  ["hot-jjin", 6, "보르헤스", "Borges", "ficciones"],
  ["hot-jjin", 6, "일기장", "diary", "diary"],
  ["hot-jjin", 6, "하루키", "Haruki Murakami", "222682947621"],
  // 예수가 갖지 못한 보편성
  ["universality", 7, "지옥", "hell", "223584048414"],
  ["universality", 8, "양자역학", "quantum mechanics", "quantum-computers"],
  // 부도덕한 성관계를 금지해야 할까?
  ["morality", 43, "범죄자", "criminal", "222097579281"],
  // 가성비 인생
  ["value", 6, "우산", "umbrella", "umbrella"],
  ["value", 10, "기울기", "slope of your emotional curve", "quitting"],
  ["value", 12, "Ja! 담배", "Ja! cigarette", "last-month"],
  // 비판이나 비난이나 그게 뭐 그리 다르다고
  ["criticism", 4, "국립국어원", "National Institute of Korean Language", "223099523299"],
  ["criticism", 12, "지구평평론", "flat-earthism", "223806151304"],
  ["criticism", 32, "광학", "optics", "224019368217"],
  // 20201219 밤을 샌 직후 오전 7:38
  ["seven-thirty-eight", 1, "재능", "talent", "222144452160"],
  ["seven-thirty-eight", 1, "문학은 자아성찰의 창이다", "Literature is a window onto the self", "self-collage-2"],
  ["seven-thirty-eight", 8, "자기계발서", "self-help book", "223468267490"],
  // 지난 달, 담배를 끊었다.
  ["last-month", 8, "흡연구역", "smoking area", "223617825443"],
  ["last-month", 8, "금단현상", "withdrawal", "223454247286"],
  ["last-month", 17, "기울기", "slope", "value"],
  // 롤링 타바코 리뷰
  ["rolling", 4, "금단증상", "withdrawal", "quitting"],
  ["rolling", 11, "기초독일어", "Elementary German", "223787972316"],
  ["rolling", 11, "교수님", "Professor", "223793095382"],
  // 금연에 관하여
  ["quitting", 3, "금연", "quitting smoking", "224343508636"],
  ["quitting", 7, "금단증상", "withdrawal", "223454247286"],
  ["quitting", 20, "레종 프렌치 요고", "Raison French Yogo", "224263154002"],
  ["quitting", 20, "옥천", "Okcheon", "223566982980"],
  ["quitting", 25, "DMZ", "the DMZ", "longing"],
  ["quitting", 34, "롤링타바코", "roll-your-owns", "rolling"],
  ["quitting", 37, "기울기", "slope of the curve", "value"],
  ["quitting", 37, "이전에 금연에 대한 글", "an earlier post on quitting", "last-month"],
  // 일기는 문학이 될 수 있을까
  ["diary", 6, "현대미술관", "contemporary art museums", "museums-1"],
  ["diary", 6, "무역전쟁", "The trade war", "alexanderplatz"],
  ["diary", 19, "다자이 오사무", "Osamu Dazai", "222594651221"],
  ["diary", 19, "재능", "talent", "222144452160"],
  ["diary", 21, "농담", "jokes", "one-joke"],
  ["diary", 21, "수필과 소설 속 등장인물들", "the people who turn up in so many of my essays and stories", "223399204049"],
  // 늦여름 버킷리스트
  ["late-summer", 17, "베를린", "Berlin", "cities"],
  // 기분전환
  ["change-of-pace", 8, "금연껌", "nicotine gum", "224343508636"],
  ["change-of-pace", 8, "담배를 끊은 사람들", "people quit smoking", "last-month"],
  ["change-of-pace", 11, "커피와 빵", "coffee and a pastry", "223823417542"],
  // 유통기한이 지난 음식
  ["expiration", 3, "독일어", "German", "223787972316"],
  ["expiration", 6, "뜯지 않은 택배", "unopened Coupang packages", "222425783656"],
  ["expiration", 8, "이집트", "Egypt", "egypt"],
  // 새벽에 쓰는 글
  ["dawn", 1, "감상적", "sentimental", "umbrella"],
  ["dawn", 3, "논문", "a paper", "metaphor"],
  ["dawn", 6, "AI", "AI", "music-after-ai"],
  // 금연 188일차 라는 마일스톤 달성 기념 흡연 문화에 관한 짧은 소고
  ["224343508636", 2, "연초", "yeoncho", "224263154002"],
  ["224343508636", 6, "중독과 몰입", "addiction, something to get lost in", "change-of-pace"],
  ["224343508636", 7, "금연 광고", "anti-smoking ads", "campaign"],
  // (금연 110일차에 쓰는) 레종 프렌치 요고에 관하여
  ["224263154002", 11, "인공지능", "AI", "music-after-ai"],
  ["224263154002", 12, "담배를 처음 피울 때", "When I first took up smoking", "quitting"],
  ["224263154002", 13, "재능", "talent", "222144452160"],
  // 학생예비군 2년차 후기
  ["224090377061", 2, "사격", "Shooting", "223686535809"],
  ["224090377061", 4, "짬밥", "Army chow", "naengmyeon"],
  ["224090377061", 5, "학생예비군훈련", "student reserve training", "reservist"],
  ["224090377061", 5, "금연 시도 중", "while I was trying to quit smoking", "quitting"],
  ["224090377061", 6, "DMZ", "DMZ", "longing"],
  // 흡연구역
  ["223617825443", 13, "군대", "army", "224090377061"],
  ["223617825443", 35, "잡생각", "your mind to wander", "223653061577"],
  ["223617825443", 48, "재떨이", "ashtray", "223503552969"],
  // 파리에선 한국어가 힙하다
  ["223823417542", 3, "에밀 아자르", "Émile Ajar", "222594651809"],
  ["223823417542", 5, "개념예술", "Conceptual art", "contemporary"],
  ["223823417542", 8, "콜라주", "collage", "self-collage-4"],
  ["223823417542", 11, "현대미술관", "modern art museums", "museums-1"],
  ["223823417542", 15, "사람은 빵만으로 살지 않는다", "Man shall not live by bread alone", "heaven"],
  // 친환경 습관
  ["223823305661", 3, "파리 마레지구", "the Marais", "223823417542"],
  ["223823305661", 7, "대중교통", "public transit", "german-rail"],
  ["223823305661", 13, "무단횡단", "jaywalking", "just-me"],
  // 오랜만에
  ["223787972316", 8, "필터 없는 담배", "Cigarettes with no filter", "rolling"],
  ["223787972316", 13, "S Bahn", "S-Bahn", "german-rail"],
  ["223787972316", 44, "아침에", "in the morning", "223786938523"],
  // [공유] 교차 쓰기 실험 02 - 6월의 크리스마스
  ["223931443578", 1, "눕는 사자", "The Reclining Lion", "reclining-lion"],
  // 요즘 고민은?
  ["223653061577", 9, "잠에 들지 못하는", "losing sleep", "complaints"],
  ["223653061577", 41, "시를 쓰지", "writing a poem", "223503552969"],
  // 고오물 할배
  ["223566982980", 2, "사이렌처럼", "like a siren", "umbrella"],
  ["223566982980", 30, "옥천", "Okcheon", "223539787661"],
  // 스페셜 포토덤프
  ["223539787661", 2, "옥천", "Okcheon", "223566982980"],
  // 잠시 대기.
  ["223686535809", 2, "잠시 대기", "Stand by a moment", "still"],
  ["223686535809", 47, "자기 총", "his rifle", "223681149404"],
  ["223686535809", 47, "50m 100m 200m 사격", "fired at targets at 50m 100m 200m", "reservist"],
  ["223686535809", 84, "산불", "wildfire", "tank"],
  // [2025 마이 블로그 리포트] 데이터로 채워보는 내 블로그 취향 리포트
  ["224118953076", 3, "블로그", "blog", "223465672075"],
  // 블로그 대문
  ["223465672075", 2, "호르헤 루이스 보르헤스", "Jorge Luis Borges", "ficciones"],
  ["223465672075", 2, "키린지", "Kirinji", "223769162143"],
  // 왜 독일어에서는 관사가 관계대명사 역할을 할까?
  ["223791672836", 13, "스페인어", "Spanish", "la-puerta"],
  ["223791672836", 14, "라틴어", "Latin", "223786938523"],
  // 왜 일부 언어에서는 '내일'이 곧 '아침' 일까?
  ["223786938523", 1, "스페인어", "Spanish", "la-puerta"],
  ["223786938523", 1, "독일어", "German", "223791672836"],
  ["223786938523", 3, "라틴어", "Latin", "223083209531"],
  // Province vs State vs Region
  ["223099523299", 2, "사전", "dictionary", "223099464905"],
  ["223099523299", 7, "어원", "etymology", "223099498998"],
  // [Pun] 김부식과 아제르바이잔
  ["223483954467", 3, "터키어", "Turkish", "223791672836"],
  ["223483954467", 5, "이름 때문", "his name", "one-joke"],
  // 그래서 sounding이 뭔데?
  ["223099464905", 1, "뜻이 너무 많은", "a ridiculous number of definitions", "223099523299"],
  // (짧) Chat GPT, Sarcastic한 영어 단어는 뭐가 있을까?
  ["223084772834", 4, "Chat GPT", "ChatGPT", "223083209531"],
  // Chat GPT, 왜 medium의 복수형이 media인지 알려줘.
  ["223083209531", 2, "어원", "etymology", "223099523299"],
  ["223083209531", 2, "medium", "Medium", "223553651864"],
  // 교수의 본업은 강의가 아니다?
  ["223793095382", 12, "연구는 절대 솔로플레이가 안 되는 분야다", "Research is one field where you absolutely can’t play solo", "generalist"],
  // SF, 과학을 현실로 만드는 소통의 매개체
  ["223621532480", 3, "SF라는 장르", "SF", "naengmyeon"],
  ["223621532480", 3, "교통 체증", "traffic jam", "223823305661"],
  ["223621532480", 5, "논리적 글쓰기", "Logical Writing", "contemporary"],
  // 오나 봅니다
  ["223454342810", 1, "비가 오나 봅니다", "It must be raining", "lightning"],
  ["223454342810", 9, "봄이 사람을 바보로 만드나 봅니다", "Spring seems to make fools of us", "dawn"],
  // 굴다리 아래서
  ["223454342511", 1, "으슥한 굴다리 아래서", "Under a dark and lonely railway bridge", "self-collage"],
  ["223454342511", 11, "나는 이 도시를 사랑한다고", "I love this city", "lightning"],
  // 시(를 의도하고 쓰긴 했으나 수필 또는 단편으로 읽힐 수도 있다)
  ["223617824023", 2, "불확정성 원리", "uncertainty principle", "quantum-computers"],
  ["223617824023", 2, "환경적 요인", "environmental factor", "222097579281"],
  // 南으로 窓을 내겠소
  ["222439836377", 1, "窓", "Window", "self-collage-2"],
  // 재떨이
  ["223503552969", 21, "담타", "a smoke break", "223617825443"],
  ["223503552969", 23, "이참에, 금연", "Might as well quit", "campaign"],
  // 금단현상
  ["223454247286", 17, "혁명의 금단증상", "withdrawal from revolution", "revolution"],
  // Revolution is my name
  ["223447015735", 6, "그 총", "the guns", "223681149404"],
  ["223447015735", 14, "혁명의 시대", "age of revolution", "revolution"],
  ["223447015735", 23, "자의식이 과잉이다", "my ego’s too big", "alexanderplatz"],
  // BFG(Big Fuxxing Gun)
  ["223681149404", 4, "군인들", "soldiers", "223686535809"],
  // 죽음을 그리워하며
  ["222776460658", 22, "어쩌면 우리는 죽음을 그리워하는지도 모른다", "Perhaps what we long for is death", "longing"],
  // 무제
  ["222594656414", 14, "글쓰기에", "writing", "cyber-archaeology"],
  // 20201215 잡생각
  ["222469302101", 3, "무라카미 하루키", "Haruki Murakami", "222682947621"],
  ["222469302101", 3, "기록하는 것", "record", "cyber-archaeology"],
  // 산
  ["222168161781", 2, "산들", "mountains", "222439836377"],
  // 고전 명작이 주는 재미에 관한 생각('앵무새 죽이기'를 읽고)
  ["222693536679", 2, "명작", "a masterpiece", "222425775390"],
  // 1Q84년의 세계는 어떤 곳인가
  ["222682947621", 6, "완급조절", "a sense of pace", "mickey-17"],
  ["222682947621", 6, "좋은 소설", "a good novel", "222097585406"],
  ["222682947621", 7, "노르웨이의 숲", "Norwegian Wood", "norway"],
  // 산베 케이 '나만이 없는 거리'
  ["222594653464", 8, "추리만화", "mystery manga", "222144454236"],
  // 에밀 아자르 '자기 앞의 생'
  ["222594651809", 3, "명작", "a masterpiece", "222425775390"],
  ["222594651809", 5, "프랑스", "France", "223823417542"],
  // 다자이 오사무 '인간 실격'
  ["222594651221", 15, "죄의 반대말", "the opposite of sin", "kokoro"],
  // 김승옥 '무진기행'
  ["222594649802", 6, "도피", "escape", "hamburg"],
  ["222594649802", 7, "천국", "paradise", "heaven"],
  // 좋은 만화라는 건 무엇일까
  ["222144454236", 4, "명작", "masterpieces", "222425775390"],
  ["222144454236", 6, "주인공들의 심경 변화", "changes in the main characters’ states of mind", "222594653464"],
  // 「쿠드랴프카의 차례」를 읽고 든 압도적인 재능에 관한 생각
  ["222144452160", 2, "직업 선택", "choosing a career", "223468267490"],
  ["222144452160", 4, "남을 이기는", "beating other people", "222425781915"],
  // 장르 문학에 대한 잡다한 생각
  ["222097585406", 1, "빙과", "Hyouka", "222144452160"],
  ["222097585406", 3, "순수문학", "literary fiction", "222425775390"],
  // 자기계발서도 책이다
  ["223468267490", 2, "제대로 살아가라", "start living right", "222439837841"],
  // 고전
  ["222425775390", 1, "시간에 의해 검증된 책", "books have stood the test of time", "222693536679"],
  // 고쳐쓰기
  ["222144456424", 1, "자기가 쓴 글을 다시 보면", "going back to something he’d written", "cyber-archaeology"],
  // 독서와 영감
  ["222097576243", 3, "메모지", "a notepad", "diary"],
  // 밸런스 게임
  ["223806502490", 28, "세상을 멈출", "stop the world", "still"],
  // 왜 렙틸리언이냐구요?
  ["223806151304", 3, "음모론", "conspiracy theories", "remote-control"],
  ["223806151304", 6, "모든 진리는 농담과 한 끗 차이", "Every truth was a hair’s breadth away from a joke", "one-joke"],
  // 용기가 필요해
  ["223565797501", 3, "할까 말까", "Should I? Shouldn’t I?", "223806502490"],
  // 정리의 신
  ["223546603426", 4, "가슴이 뛰지 않고", "your heart no longer beats any faster", "222443401175"],
  ["223546603426", 7, "중학교", "middle school", "222443387536"],
  ["223546603426", 8, "콜라주", "collage", "self-collage-4"],
  ["223546603426", 8, "분실", "losing things", "backpack"],
  // [공유] 오타쿠에게는 꾸고 싶은 꿈이 있다는 사실이 있다
  ["223686442369", 1, "오타쿠", "otaku", "223557165811"],
  // '사랑의 하츄핑' 리뷰
  ["223557165811", 3, "오타쿠", "otaku", "223686442369"],
  ["223557165811", 38, "겨울왕국", "Frozen", "la-puerta"],
  // 오목의 심도깊은 이해
  ["223488093776", 10, "오목의 이해", "Understanding Gomoku", "223473140297"],
  // 오목의 이해
  ["223473140297", 12, "오목을 잘 하고 싶다는 어렴풋한 목표", "vague ambition of getting good at Gomoku", "223488093776"],
  // 스팸의 시대
  ["223495324327", 1, "스팸", "spam", "self-collage-3"],
  ["223495324327", 5, "팔레스타인", "Palestine", "ramallah"],
  ["223495324327", 6, "차별", "Discrimination", "222439829944"],
  // 지옥으로 가는 길
  ["223584048414", 5, "무신론자", "atheist", "universality"],
  ["223584048414", 6, "세부아노어", "Cebuano", "223260546288"],
  ["223584048414", 8, "교수님", "professor", "223793095382"],
  // 뚯뚜루~
  ["222891866429", 2, "씹덕애니", "weeb anime", "223686442369"],
  ["222891866429", 5, "타임리프", "time travel", "223806502490"],
  // 어, 다른 문제를 풀고 있었네?
  ["222848144709", 4, "관점", "perspective", "blind-spot"],
  ["222848144709", 6, "시험지", "exam paper", "222097582126"],
  // 인생 사는 방법에 대한 강의의 문제점
  ["222439837841", 1, "어떻게 살아야", "how to live", "223468267490"],
  // 캣맘에 대한 내 생각
  ["222509885821", 7, "흡연자", "smokers", "campaign"],
  // 수포자
  ["222097582126", 6, "대학가서도 수학을 계속 해야 된다고", "keep doing math even in college", "223793095382"],
  // 6월 말 한겨레 헤드라인 모음 +내 생각
  ["222425783656", 1, "군복무중인 친구", "a friend doing his military service", "224090377061"],
  ["222425783656", 6, "백신", "vaccination", "remote-control"],
  // 여러분이 범죄자를 이해하지 못하는 이유
  ["222097579281", 5, "범죄가 예방되지 않습니다", "prevent crime", "just-me"],
  ["222097579281", 8, "환경적 요인", "someone’s circumstances", "223617824023"],
  // 능력주의에 대한 내 생각
  ["222425781915", 1, "재능", "talent", "222144452160"],
  ["222425781915", 3, "자본주의", "capitalism", "redistribution"],
  ["222425781915", 4, "재분배", "redistribution", "222152658911"],
  // 재분배와 복지에 관하여
  ["222152658911", 1, "재분배", "redistribution", "redistribution"],
  // 기득권
  ["222425771434", 1, "열등감", "inferiority", "222425781915"],
  // 집단의 극단화
  ["222152706733", 3, "지배층", "the ruling class", "justification"],
  // 당연하지만 중요한 사실
  ["222439840600", 1, "정치적 목적", "political objectives", "justification"],
  // 페미니즘에 대한 내 생각
  ["222439829944", 1, "사회 문제", "a social problem", "222439840600"],
  // 전통
  ["222439834215", 2, "편견", "prejudices", "222443418719"],
  // 사소함의 무게
  ["222358033153", 4, "불법 다운로드", "illegal downloads", "just-me"],
  ["222358033153", 5, "만화", "manga", "222144454236"],
  // 일기 아카이브
  ["222443387536", 1, "일기", "diary", "diary"],
  ["222443387536", 1, "숨겨진 진주같은 명문", "hidden masterpieces", "222443389895"],
  // 흐름(2015일기 中)
  ["222443389895", 3, "무엇을 하고 싶은지", "what I want to do", "222443401175"],
  ["222443389895", 6, "일기", "diary", "diary"],
  ["222443389895", 7, "진로에 관한 생각", "my thoughts about what to do with my life", "generalist"],
  // 내 가슴을 뛰게 하는 일(2015일기 中)
  ["222443401175", 3, "소설", "Novels", "ficciones"],
  // 상록수
  ["222443411840", 1, "상록수", "evergreen", "222439836377"],
  ["222443411840", 9, "일기", "diary", "diary"],
  // 장기려 박사(2015일기 中)
  ["222443399370", 1, "의사", "doctor", "222425781915"],
  ["222443399370", 4, "일기", "diary", "diary"],
  // 도서 정가제에 관하여(2015일기 中)
  ["222443408224", 1, "책을 너무 싸게", "books too cheaply", "just-me"],
  // 오체불만족(2015일기 中)
  ["222443418719", 2, "편견", "prejudice", "222439834215"],
  ["222443418719", 7, "재능", "talent", "222144452160"],
  // 결핍
  ["222097580894", 5, "가 보지 못한 길에 대한 환상", "fantasizes a little about the roads they never took", "twenty-five"],
  // 긍정적으로 생각하는 법
  ["222072066016", 8, "자기계발서", "self-help books", "223468267490"],
  ["222072066016", 12, "긍정적으로 생각하기", "Thinking positive", "222439837841"],
];

// A reader may join a thread anywhere. List the entries in reading order.
export const threads = [
  ["밖에 비 오는데", "Is that rain I hear?",
    ["lightning", "223454342810", "222443411840", "umbrella", "222439836377"]],
  ["사이렌 소리의 출처를 찾아서", "Where’s that siren coming from?",
    ["umbrella", "lightning", "223686535809", "tank", "longing", "223566982980"]],
  ["이발하고 입대하고 또 불려가고", "A haircut, a draft notice, a call back",
    ["arusha", "complaints", "twenty-five", "223617825443", "reservist", "224090377061", "two-old-men"]],
  ["시에서 소설로, 다시 사격장으로", "A poem, a story, a firing range",
    ["longing", "222776460658", "223686535809", "223681149404"]],
  ["행복도 기울기가 있습니까", "Does happiness have a slope?",
    ["happy", "value", "last-month", "feel-good", "heaven"]],
  ["처음인 척 한 번 더", "For the first time, again",
    ["first-time", "deodeok", "222594656414", "still", "223806502490"]],
  ["6월에도 크리스마스", "Christmas in June",
    ["christmas", "223931443578", "reclining-lion", "self-collage-2"]],
  ["천국까지 가는 길에", "On the way to heaven",
    ["heaven", "eternity", "223393302540", "universality", "223584048414", "tank", "prophecy"]],
  ["양자역학이 왜 여기서 나와", "What’s quantum mechanics doing here?",
    ["quantum-computers", "christmas", "prophecy", "universality", "entropy", "223617824023"]],
  ["가방에 분명히 넣어 뒀는데", "I could’ve sworn it was in my bag",
    ["backpack", "listening-2", "223546603426", "expiration"]],
  ["그걸 버려도 됐을까", "Was it safe to throw that out?",
    ["expiration", "value", "223823305661", "223566982980", "223546603426"]],
  ["독일에서 엽서가 왔습니다", "A postcard from Germany",
    ["reclining-lion", "223931443578", "mainz", "223787972316", "norway"]],
  ["소변기 앞에서 예술을 논함", "Art criticism at the urinal",
    ["operation", "sketch", "ficciones", "self-collage-3"]],
  ["라말라에서 보낸 소식", "Reading Ramallah",
    ["ground", "ramallah", "norway", "sketch", "223495324327"]],
  ["빌 게이츠는 이 사실을 아는가", "Does Bill Gates know about this?",
    ["remote-control", "feel-good", "prophecy", "223806151304", "wizard"]],
  ["보르헤스를 피해 가는 법", "How to avoid Borges",
    ["ficciones", "christmas", "tank", "hot-jjin", "egypt", "wizard", "metaphor", "cyber-archaeology", "prophecy"]],
  ["가위질은 계속된다", "More scissors, more glue",
    ["self-collage", "self-collage-2", "self-collage-3", "self-collage-4", "self-collage-5", "strawberry-whale", "machinery"]],
  ["뜯어 보면 전부 콜라주", "Collage all the way down",
    ["music-after-ai", "self-collage", "223539787661", "rabbi", "self-collage-5", "223823417542", "self-collage-4"]],
  ["우덜식으로 해 보자", "Let’s do it our way",
    ["jamboree", "egypt", "bongha", "machinery", "self-collage-3"]],
  ["기차가 아직 안 왔습니다", "Your train is still not here",
    ["german-rail", "stuttgart", "station", "gaze", "223787972316", "mainz", "223823305661"]],
  ["여기서 살아도 될까", "Could I live here?",
    ["cities", "hamburg", "rome", "museums-1", "museums-2", "223823417542"]],
  ["관광객이 잘 안 가는 데", "Off the tourist map",
    ["hamburg", "hamburg-bar", "gaze", "rabbi", "egypt", "bongha"]],
  ["동네 사람 구경", "People-watching",
    ["two-old-men", "223566982980", "223539787661", "late-summer", "bongha", "station"]],
  ["교환학생의 장바구니", "The exchange student’s shopping basket",
    ["alexanderplatz", "223787972316", "value", "rolling", "expiration"]],
  ["입장료는 한 번만 받습니다", "One ticket gets you into all the galleries",
    ["museums-1", "museums-2", "contemporary", "223823417542", "sketch"]],
  ["소설의 형식으로 말하자면", "Speaking of the shape of a novel",
    ["ficciones", "night-travelers", "222682947621", "destroy-myself", "reading-list", "222097585406"]],
  ["이게 다 SF입니다", "This too is science fiction",
    ["naengmyeon", "223621532480", "mickey-17", "feel-good", "222891866429"]],
  ["읽고 나서 마음에 걸린 것들", "What stayed with me after the last page",
    ["kokoro", "222594651221", "222717385543", "222594651809", "222594649802", "destroy-myself"]],
  ["명작에도 유통기한이 있을까", "Do classics expire?",
    ["222693536679", "222939911839", "222425775390", "reading-list", "kokoro", "222594651809"]],
  ["지금 귀에 꽂힌 것", "In the headphones",
    ["listening-1", "listening-2", "222717158913", "223769162143", "revolution", "224263154002"]],
  ["노래 한 곡으로 외국어 공부", "One song, one language lesson",
    ["la-puerta", "223260546288", "223584048414", "223786938523"]],
  ["쓰라는 글은 안 쓰고", "Anything but finishing the draft",
    ["one-joke", "222144456424", "deodeok", "222097576243", "cyber-archaeology", "diary"]],
  ["챗GPT 선생님께 여쭤 봄", "Let’s ask Professor ChatGPT",
    ["223084772834", "223083209531", "naengmyeon", "mickey-17", "music-after-ai", "dawn"]],
  ["과학 용어 사용 설명서", "Instructions for the use of scientific terms",
    ["metaphor", "entropy", "energy", "223806151304", "blind-spot"]],
  ["연구실 옆 강의실", "The lecture hall next to the lab",
    ["223793095382", "224019368217", "quantum-computers", "222716436540", "blind-spot", "generalist"]],
  ["지금 무슨 문제 풀고 계세요", "Which problem are you solving?",
    ["222848144709", "222097582126", "223793095382", "222439837841", "generalist"]],
  ["누가 더 잘났는지 따지다가", "Keeping score",
    ["alexanderplatz", "redistribution", "222152658911", "222425771434", "222425781915", "222144452160"]],
  ["불 꺼 놓고 읽기", "Read with the lights off",
    ["224149062897", "lightning", "223454342511", "christmas"]],
  ["어차피 잠은 다 잤고", "So much for getting any sleep",
    ["seven-thirty-eight", "222469302101", "223653061577", "complaints", "dawn"]],
  ["나 하나쯤이야, 곱하기 몇 명", "Just this once, times how many people?",
    ["just-me", "222358033153", "222443408224", "223823305661", "222509885821"]],
  ["설득에 실패하였습니다", "Persuasion attempt failed",
    ["criticism", "blind-spot", "222152706733", "justification", "222439829944", "222439834215"]],
  ["일단 헤드라인부터", "Starting with the headlines",
    ["222425783656", "222439840600", "222152706733", "222439829944", "justification"]],
  ["이해하면 봐주는 건가", "Does understanding let you off the hook?",
    ["222097579281", "morality", "223617824023", "strawberry-whale", "operation"]],
  ["금연 중에 쓰는 담배 리뷰", "Cigarette reviews by a quitter",
    ["campaign", "last-month", "rolling", "quitting", "224263154002", "224343508636"]],
  ["한 대 피울 시간에", "In the time it takes to smoke one",
    ["223503552969", "223454247286", "223447015735", "223681149404", "223617825443", "revolution"]],
  ["담배 대신 뭘 하지", "What do I do instead of smoking?",
    ["change-of-pace", "quitting", "224343508636", "value", "223503552969"]],
  ["여기까지 와서 일기를 뒤지다니", "So you found the diaries",
    ["222443387536", "222443389895", "222443401175", "222443411840", "222443399370", "222443408224", "222443418719"]],
  ["블로그는 계속됩니다", "The blog lives on",
    ["223465672075", "223692099558", "224118953076", "cyber-archaeology", "223495324327", "222901312123"]],
  ["일단 올리고 나중에 고침", "Post first, revise later",
    ["222144456424", "223399204049", "diary", "222443387536", "222097576243", "self-collage"]],
  ["단어 하나 찾으러 왔다가", "Looking up just one word",
    ["223099464905", "223099523299", "223099498998", "223483954467", "223791672836", "223786938523"]],
  ["미디엄의 복수는 미디어라며", "I thought the plural of medium was media",
    ["223083209531", "223553651864", "223553651852", "223553651846", "223553651830", "contemporary"]],
  ["농담을 설명하면", "If you have to explain the joke",
    ["one-joke", "223483954467", "223084772834", "hot-jjin", "machinery", "hamburg-bar"]],
  ["시가 되려다가", "Almost a poem",
    ["223454342810", "222594656414", "223769246682", "222439836377", "222168161781", "223454342511", "223617824023"]],
  ["결국 재능 문제인가", "Is it a matter of talent after all?",
    ["222144452160", "222425781915", "222443418719", "223468267490", "listening-1", "reclining-lion"]],
  ["장르를 묻지 마시오", "Don’t ask me what genre it is",
    ["222097585406", "222144454236", "222594653464", "222891866429", "223686442369", "wizard"]],
  ["한 편만 더 보고 자자", "Just one more episode",
    ["223544574741", "223557165811", "la-puerta", "223686442369", "222891866429", "222594653464"]],
  ["시험 기간에 오목을 463판 두면", "463 games of Gomoku during finals",
    ["223473140297", "223488093776", "reservist", "222848144709"]],
  ["그때 다른 걸 골랐더라면", "What if I’d picked the other one?",
    ["twenty-five", "222097580894", "223565797501", "223806502490", "222072066016"]],
  ["이렇게 살면 되나요", "Am I doing life right?",
    ["223468267490", "222072066016", "222439837841", "happy", "223653061577"]],
  ["사진첩을 열었다가", "Digging through the photo album",
    ["223539787661", "late-summer", "223546603426", "222168161781", "222443401175"]],
  ["기록은 누가 하나", "Who’s keeping the record?",
    ["phono-sapiens", "cyber-archaeology", "223692099558", "224118953076", "diary"]],
];
