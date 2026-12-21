# ★ Junhyung Cho's Home Page ★

[PhOracle](https://openreview.net/forum?id=MfUUE2aJTB)과 SiV tuning, 에세이, 음악을 담은 Web 1.0 스타일의 개인 홈페이지입니다. 정적 홈페이지에서 방명록을 열 때만 Vercel Function을 호출합니다.

## 미리보기

Node.js 24에서 다음 명령으로 서버를 시작하고 [홈페이지](http://127.0.0.1:8000/)나 [방명록](http://127.0.0.1:8000/guestbook.html)을 엽니다. 미리보기 글은 Git에서 제외한 `.local/guestbook.json`에만 저장됩니다. 운영 데이터와 분리되어 있습니다.

```sh
node scripts/dev.js
```

## Vercel 배포

1. 저장소 루트(`./`)를 프로젝트로 가져와 Framework Preset을 `Other`로 설정합니다. [vercel.json](vercel.json)은 정적 파일 폴더를 `public`으로, 함수 리전을 서울(`icn1`)로 지정합니다.
2. 프로젝트의 **Storage → Create Database → Blob**에서 서울 리전과 **Private**을 선택합니다. Production과 Preview에 기본 접두사로 연결합니다. 기존 전용 저장소가 연결돼 있으면 이 단계는 생략합니다.
3. 연결 후 새로 배포합니다. Vercel이 의존성을 설치하며, 서버는 `BLOB_STORE_ID`와 Vercel OIDC로 인증합니다. 별도 장기 토큰이나 브라우저용 키는 필요 없습니다.

## 방명록 관리

- `/guestbook.html`에서 열 수 있고 예전 `/#guestbook` 링크도 이 페이지로 연결됩니다. 이름, 도장, 내용, 글 번호와 작성 시간이 공개됩니다. 운영 글은 비공개 Blob의 `guestbook.json`, 프리뷰 글은 `preview/guestbook.json`에 저장합니다.
- 같은 IP에서 1분에 세 건까지 받습니다. 서버는 원본 IP를 글에 기록하지 않습니다. 요청 제한에 사용하는 해시와 시각은 공개하지 않으며, 다음 저장 때 1분이 지난 기록을 정리합니다.
- 작은 개인 홈페이지에 맞춰 방명록 전체를 한 파일로 읽고 버전을 확인해 갱신합니다. 동시 등록 시 최신 데이터를 다시 읽습니다. 이미지와 HTML은 글에 삽입할 수 없습니다.
- 운영 글을 삭제하려면 프로젝트에 연결된 Vercel CLI와 설치된 의존성(`pnpm install`)이 필요합니다. 아래 명령의 `42`를 삭제할 글 번호로 바꾸고, 표시된 내용을 확인한 뒤 번호를 다시 입력합니다. 삭제한 글은 되돌릴 수 없습니다.

```sh
vercel env run -e production -- node scripts/remove-entry.js 42
```

방명록 API와 정적 페이지의 링크, 파일 경로, 순환 탐색 테스트는 `node --test`로 실행합니다. 테스트에는 실제 저장소가 필요 없습니다.

## 홈페이지 사용법

- 양옆의 다이아몬드나 **Fire photon!** 을 누르면 검출 횟수가 늘어납니다. 카운터는 브라우저의 로컬 저장소에 기록됩니다.
- 방 그림에서 스마일, 창문, 프리즘 포스터, 레코드, 책장, 모니터, 공책, 베이스를 누르면 해당 페이지로 갑니다. 그림 대신 **Site Map**에서 전체 목록을 볼 수 있습니다.
- 하단의 **Prev**와 **Next**는 모든 페이지를 순서대로 돌고 **Random**은 다른 페이지를 무작위로 고릅니다. 새 페이지를 추가할 때는 앞뒤 페이지의 링크와 `map.html`, `common.js`의 목록도 함께 수정합니다.
- 모니터를 클릭하면 디렉터리 형식의 사이트맵이 열립니다.
- 책장을 누르면 [Stay Tune](public/writing.html) 목차가 열립니다. 세 장의 삽화와 각 문장의 링크로 글을 찾아갈 수 있습니다. 발췌문 아래에서 한국어 원문을 펼치거나 제목을 눌러 네이버 블로그에서 전문을 읽을 수 있습니다.
- 음악실에서 주크박스의 세 곡을 듣거나 베이스 줄을 클릭해 연주합니다. 키보드의 E, A, D, G 키로도 소리가 납니다.
- **Sign my Guestbook!** 에서 닉네임과 도장을 고르고 글을 남깁니다. 다른 방문자의 글은 최신순으로 5개씩 표시됩니다. **Refresh**로 새 글을 확인합니다.
- 전광판 오른쪽 버튼으로 애니메이션을 끄거나 켭니다. 운영체제에서 동작 줄이기를 설정했다면 정지된 상태로 시작합니다.

## 수정할 파일

| 파일 | 내용 |
| --- | --- |
| [public/index.html](public/index.html) | 대문, 그림 지도, 메뉴와 연구 바로가기 |
| [public/map.html](public/map.html) | 개별 HTML 문서의 전체 목록 |
| [public/style.css](public/style.css) | 별 배경, 윈도우 스타일, 모바일 레이아웃 |
| [public/pages.css](public/pages.css) | 연구실, 글 목록, 음악실 등 각 페이지의 테마 |
| [public/writing.html](public/writing.html)과 [public/stay-tune.css](public/stay-tune.css) | Stay Tune 목차와 발췌 페이지의 서식 |
| [The Fourth Floor](public/fourth-floor.html), [A Paper Boat](public/paper-boat.html), [Helsinki](public/helsinki.html) | 영어 번역, 한국어 발췌문과 네이버 원문 링크 |
| [public/main.js](public/main.js) | 광자 카운터, 시계, 그림 지도, 기존 주소 연결 |
| [public/common.js](public/common.js) | 무작위 이동, 메일 주소 복사, 애니메이션 제어 |
| [public/guestbook.js](public/guestbook.js) | 방명록 작성, 도장 선택, 페이지 이동 |
| [api/guestbook.js](api/guestbook.js)와 [lib](lib) | 방명록 API, 입력 검사와 저장 처리 |
| [public/jukebox.js](public/jukebox.js) | Web Audio 기반 주크박스의 악보와 재생 동작 |
| [public/assets](public/assets) | 도트 글자, 방 그림, 88×31 배너, 다이아몬드, 픽셀 아이콘과 일러스트 |

## 참고한 사이트와 자료

- 글은 Junhyung Cho의 [Stay Tune](https://blog.naver.com/algo7112)에서 발췌했습니다. 세 편의 제목은 이 홈페이지의 묶음 제목입니다. 각 글의 원제와 발행일은 본문에 표시합니다. 영어 번역과 삽화는 AI로 제작했습니다.

- [Space Jam 1996](https://www.spacejam.com/1996/)의 그림 지도와 [텍스트 목차](https://www.spacejam.com/1996/cmp/sitemap.html), [초기 웹](https://www.w3.org/History/19921103-hypertext/hypertext/WWW/TheProject.html)의 문장 속 링크를 참고했습니다.
- [Wortelus](https://wortelus.eu/)의 방명록 초대, [Clifford Pickover](https://sprott.physics.wisc.edu/pickover/home.htm)와 [Murderous Maths](https://www.murderousmaths.co.uk/)의 탐색형 실험을 참고했습니다.
- [assets/mosaic](public/assets/mosaic)의 GIF는 Kevin Hughes 등이 만든 [Mosaic 및 Apache의 퍼블릭 도메인 아이콘](https://github.com/apache/httpd/blob/trunk/docs/icons/README)입니다.
- PhOracle 상세 페이지의 그림은 [프로젝트 공식 저장소의 Fig. 1](https://github.com/algo0419/PhOracle-ICLR2027/blob/main/assets/phoracle-overview.png)입니다. 연구 목록의 그림은 홈페이지용 일러스트이며 SiV 조절기는 개념을 설명하는 모의 예제입니다.
