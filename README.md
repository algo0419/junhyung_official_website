# Junhyung Cho’s Home Page

[조준형의 홈페이지](public/index.html) 대문에 [대전 나우플레잉 오목대회 3등 소식](public/posts/223488093776.html)을 걸었습니다. [딸기라떼를 주문한 카페와 같은 건물 4층 연구실](https://blog.naver.com/algo7112/224151247766)에서 [PhOracle](https://openreview.net/forum?id=MfUUE2aJTB)과 다이아몬드 나노공정 및 SiV 튜닝을 소개합니다. 정적 홈페이지에서 방명록을 열 때만 Vercel Function을 호출합니다.

## 대문과 음악실

대문에서 TV를 누르면 [KAIST 인피니트의 ‘반말마’ 공연 풀버전](https://www.youtube.com/watch?v=aao6tO_BaUs)이 열리고, 음반을 누르면 [Spotify의 보컬 트랙](https://open.spotify.com/track/4LNuYEQhbpBDX9qZaQkIsk)이 열립니다. 미리보기는 두 서비스의 공식 썸네일을 로컬에 저장해 사용합니다. 가요제 출연 예고 문구는 [2024년 10월 16일 글](public/books/reading-list.html)에서 발췌했습니다. [음악실](public/music.html)에도 같은 두 링크가 있습니다.

## 오목 대국실

현수막과 시상식 사진을 누르면 대회 후기가 열립니다. 대국 사진을 누르면 [오목 대국실](public/attic/omok.html)로 갑니다. 금수 없이 다섯 알 이상 이으면 이기는 15줄 자유 오목입니다. 클릭, 터치 또는 방향키와 Enter로 둡니다. 기보와 승리 현수막에 넣을 이름은 이 탭의 `sessionStorage`에 보관합니다. 대국 중에 한국어와 영어를 전환해도 같은 수에서 이어집니다.

시상식과 대국 사진은 게시물의 원본을 불러옵니다. 경축 현수막 원단은 ImageGen으로 만들고 한국어와 영어 문구는 HTML로 올렸습니다. 대국실 아래의 2015년은 중학교 일기를 쓴 해입니다. 그 일기를 블로그에 공개한 해는 2021년입니다.

## Stay Tune 자료실

[한국어](public/archive.html?lang=ko) · [English](public/archive.html?lang=en) · [댓글과 답글](public/archive.html?type=comments) · [한영 대조 예시](public/archive.html?id=223892947584&compare=1#p32)

- 2026년 12월 22일 네이버 백업에서 가져온 글 191편과 직접 쓴 댓글 224건, 답글 175건을 수록했습니다. 공유 글 17건은 백업의 원문 링크와 작성자의 덧글을 보존합니다. 댓글 백업에는 대화 상대와 원글 주소가 없어 독립된 기록으로 정리했습니다.
- `public/archive-data.js`는 한국어와 영어를 문단별로 묶습니다. 기계 번역을 바탕으로 제목, 댓글, 시, 주요 수필 등을 별도로 번역하고 검토했습니다. 검색과 정렬은 브라우저에서 처리합니다. 본문이나 검색어를 번역 서비스에 전송하지 않습니다.
- 네이버 원문의 굵게, 기울임, 밑줄, 위첨자와 글자 크기·색상은 문단과 표 칸에 `koMarks`와 `enMarks`로 저장합니다. 각 구간은 해당 언어의 문자열을 기준으로 `[시작, 끝, 서식]` 순서입니다. 자바스크립트 `slice`와 같이 UTF-16 단위로 세고 끝 위치는 제외합니다. 원문을 고칠 때는 해당 구간도 맞춰 주세요. `public/typography.js`를 자료실과 개별 글에서 함께 씁니다.
- 첨부 사진 272개와 영상 1개는 `public/archive-media/`에 있습니다. 사진 속 픽셀은 유지하고 위치 정보가 있던 10개의 공개 사본에서 EXIF를 제거했습니다. 별도 파일 없이 외부 참조로만 남은 이미지는 원래 링크를 제공하고, 기기 내부 경로와 접근 키가 든 주소는 제외했습니다.
- 처음에는 브라우저 언어가 한국어면 한국어로, 그 외에는 영어로 엽니다. 대문 오른쪽 위의 언어 링크로 바꾸거나 `?lang=ko` 또는 `?lang=en` 주소를 열면 이 탭에만 선택을 기억합니다. `?id=글번호&compare=1#p3`으로 한영 대조 화면의 세 번째 문단으로 이동합니다.
- 추가할 때는 항목마다 고유한 ID와 작성일을 유지하고 본문과 번역을 같은 블록에 넣습니다. `node --test`로 첨부 경로, 번역 누락, 발췌문 출처와 페이지 연결을 확인합니다. 원본 백업과 변환용 파일은 배포 디렉터리에 넣지 않습니다.

## 검색과 연도별 목록

[연도별 전체 목록](public/posts/all.html)에서 글 191편을 볼 수 있습니다. 첫 열 권에 실린 90편은 `books/` 주소, 나머지 101편은 `posts/글번호.html` 주소로 엽니다. HTML에 두 언어의 본문과 첨부 파일을 담아 스크립트를 꺼도 읽을 수 있습니다. 기존 `archive.html?id=글번호#p문단번호` 주소로 들어오면 검색 조건과 문단 번호를 유지해 이동합니다.

`node scripts/print.js`가 각 글의 대표 주소와 설명, `public/sitemap.xml`, `public/robots.txt`도 생성합니다. 기본 주소를 바꾸면 `scripts/print.js`의 `site`와 테스트의 도메인을 갱신하고 다시 생성합니다. 검색 조건과 개별 댓글 주소는 사이트맵에 추가하지 않습니다. 댓글은 자료실에서 계속 공개됩니다.

대문 곳곳에 숨겨 둔 댓글은 `scripts/clippings.js`에서 골라 한영판을 만듭니다. 아카이브의 글이나 댓글을 고친 뒤 `node scripts/print.js`를 실행하면 `public/attic/`의 해당 페이지들도 갱신됩니다. 이 페이지들은 사이트맵과 무작위 탐방에서 제외합니다.

## 그림 목차

[그림 목차](public/books.html)에 191편을 17권으로 나누어 실었습니다. 첫 열 권의 글과 우표는 1~90번을 그대로 씁니다. 모든 글에 표지 그림과 같은 그림을 배경에 깔았습니다. [노르웨이 전기](public/books/norway.html?lang=ko#p7)처럼 영구 주소에 `?lang=ko`, `?lang=en`, `?compare=1`과 `#p문단번호`를 조합할 수 있습니다.

- `scripts/volumes.js`에서 원문 ID, 주소, 색상, 그림과 연결한 문단 번호를 관리합니다. 주소 칸이 `null`이면 기존 `posts/글번호.html`을 씁니다. 권별 삽화는 ImageGen으로 그린 `public/assets/folio-*.webp`입니다. 한 장에 3×3, 4×4 또는 4×3으로 배치하며 각 권의 마지막 값에 가로 칸 수를 적습니다. 기본값은 3입니다. 그림 순서가 글 순서와 다르면 각 글의 마지막 값에 0부터 센 그림 위치를 씁니다.
- 대전 날짜 기준으로 매일 권마다 한 장씩 우표가 바뀝니다. 대문, 자료실, 그림 목차, 편지함, 방명록의 우표는 글 첫머리로 연결합니다. 글 안의 표지 그림을 누르면 그 장면이 나오는 문단을 강조합니다. 방명록에서 우표를 고르는 화면은 선택한 그림을 작성 양식에 붙입니다.
- 삽화나 글 순서가 바뀌면 ImageMagick 7을 설치한 환경에서 `node scripts/print.js --stamps`로 우표용 축소본 `public/assets/postage.webp`까지 다시 만듭니다. 그림 목차 순서대로 한 줄에 9장씩 배치합니다. 총 줄 수가 바뀌면 `public/postage.css`의 배경 위치와 크기도 맞춥니다.
- 대문의 `first-reads` 안에 있는 다섯 링크가 추천 글 순서를 정합니다. 이 순서대로 각 글 끝에 다음 글 링크가 붙고, 마지막 글에서는 그림 목차로 이어집니다.
- [글 사이 링크](scripts/hyperlinks.js)의 `phrases`에는 출발 글, 1부터 세는 본문 블록 번호, 한국어와 영어에서 각각 링크를 걸 구절, 도착 글을 적습니다. 글은 `books/` 아래 파일 이름에서 확장자를 뺀 값이나 네이버 글 번호로 찾습니다. 지정한 문단에서 처음 나오는 구절에만 링크를 겁니다. 이미 링크가 걸린 블록이나 서식 경계를 가로지르는 구절은 인쇄할 때 오류로 알려 줍니다.
- 같은 파일의 `threads`에 두 언어로 소제목을 달고 관련 글을 읽을 순서로 나열합니다. 글 끝에서 각 갈래의 양방향으로 가장 가까운 글을 보여 줍니다. 본문에 이미 나온 글은 건너뛰고 최대 두 갈래를 싣습니다. 새 글을 넣을 때도 글 끝에서 다른 두 편 이상으로 이어지게 합니다. 글 사이 링크는 언어와 나란히 보기를 유지하며 글 첫머리로 연결합니다.
- 글만 바꾼 뒤에는 `node scripts/print.js`로 대문의 글 링크 191개, 그림 목차, 우표 목록, 주소 목록, 개별 HTML을 다시 만들고 `node --test`로 검사합니다. 대문에서는 `BEGIN BOOK LINKS`와 `END BOOK LINKS` 주석 사이만 다시 씁니다. Vercel에는 생성된 파일을 그대로 올립니다. 글만 열면 전체 자료실을 내려받지 않습니다. 검색 결과에서 열면 앞뒤 글과 검색 결과로 돌아가는 링크를 자료실과 같은 순서로 맞춥니다.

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

- [건물](public/index.html)의 물건 16개를 눌러 다른 문서로 이동합니다. 옥상의 물탱크나 3층 타자기에도 링크가 걸려 있습니다. 예전 서재는 3층 모니터로 들어갑니다.
- [서재 그림](public/assets/study.webp)의 해님, 창문, 프리즘, 레코드, 책장, 컴퓨터, 종이배, 방명록, 베이스는 각각 다른 링크입니다. 마우스를 올리거나 Tab 키로 선택하면 그림 아래에 힌트가 나옵니다. **Site Map**에서 전체 목록도 볼 수 있습니다.
- [Self Collage](public/collage.html)에서는 서로 다른 날짜의 글에서 오린 문장 21개를 섞습니다. 문장을 누르면 한 줄만, 가위를 누르면 세 줄 모두 바뀝니다. 날짜는 해당 글을 첫머리부터 엽니다. `?cut=0.1.2`처럼 조합마다 주소가 있어 뒤로 가거나 링크를 복사할 수 있습니다. 전깃줄에 앉은 새 세 마리를 누르면 특별한 조합이 나옵니다.
- 4층 레이저의 빛이 나오는 곳에 [다락방 실험대](public/attic/beam.html)를 숨겼습니다. **Fire a photon**을 누르면 검출 횟수가 늘어납니다. 횟수는 브라우저의 로컬 저장소에 기록됩니다.
- 하단의 **Prev**와 **Next**는 모든 페이지를 순서대로 돌고 **Random**은 다른 페이지를 무작위로 고릅니다. 새 페이지를 추가할 때는 앞뒤 페이지의 링크와 `map.html`, `common.js`의 목록도 함께 수정합니다.
- 책장을 누르면 [Stay Tune](public/writing.html) 목차가 열립니다. [4층](public/fourth-floor.html), [종이배](public/paper-boat.html), [헬싱키](public/helsinki.html)는 각각 5개, 6개, 5개 발췌문으로 이어지는 표지입니다. 발췌문은 독립된 한영 페이지이며 제목을 누르면 자료실의 글 전문이 처음부터 열립니다.
- 발췌문과 순서는 [scripts/issues.js](scripts/issues.js)에서 고친 뒤 `node scripts/print.js`로 반영합니다. 기존 `fourth-floor.html#latte` 등의 북마크는 [public/issue.js](public/issue.js)가 같은 표지에 있는 하위 페이지로 연결합니다. 새 링크에는 [fourth-floor/latte.html](public/fourth-floor/latte.html)처럼 파일 경로를 직접 사용합니다.
- [음악실](public/music.html)에서는 음감 기록을 읽거나 베이스 줄을 클릭해 연주합니다. 키보드의 E, A, D, G 키로도 소리가 납니다.
- [Stay Tune Mail](public/mail.html)은 사물들이 보낸 편지 형식의 가상 우편함입니다. 제목과 발신자는 각색했고 편지마다 영어 번역과 한국어 발췌문, 네이버 원문 링크를 넣었습니다. 편지 읽음 표시, 냉장고를 열어 본 뒤 달라지는 대문 사진의 표시 여부, [Ficciones](public/mirror.html)에서 보여주는 최근 페이지 이름 6개는 이 탭의 세션 저장소에만 남습니다.
- [베를린](public/sea.html)에서는 캔버스 위에 손가락이나 마우스로 물결을 그린 뒤 PNG 엽서로 저장합니다. 그림은 서버에 전송하지 않습니다.
- 건물 1층 검은 고양이와 [딸기라떼 영수증](public/fourth-floor.html)은 [빨간 픽셀 찾기](public/secret.html)로 이어집니다. 사진을 세 번 찍거나 전체를 검사하면 인쇄본, 청록색 버전, 원본을 비교할 수 있습니다. 색 판정은 화면 크기에 따라 보간되기 전 432 × 288 픽셀을 기준으로 합니다. R이 G와 B 각각보다 크면 빨강으로 셉니다.
- 두 번째 판에는 빨간 픽셀을 한 개 넣습니다. 찍은 곳에서 정답까지의 방향과 거리를 표시하고, 14픽셀 안에 들어오면 확대합니다. 정답을 맞힌 뒤 복사하는 주소에는 좌표를 나타내는 번호만 들어갑니다. 제목의 빨간 글자에는 [옛 HTML의 색상 규칙으로 주문하는 카페](public/coffee.html)가 숨어 있습니다.
- [방명록](public/guestbook.html)에서 기본 도장 6개 또는 [우표첩](public/books.html?pick=1)의 그림 191개 중 하나를 골라 붙일 수 있습니다. 서버에 보관하는 그림 우표 값은 `post-원문ID`입니다. 우표를 고르러 가거나 언어를 바꾸면 쓰던 내용은 그 탭의 세션 저장소에만 남고 방명록을 다시 열면 복원 후 지웁니다. 다른 방문자의 글은 최신순으로 5개씩 표시됩니다. **Refresh**로 새 글을 확인합니다.

## 수정할 파일

| 파일 | 내용 |
| --- | --- |
| [public/index.html](public/index.html) | 대문, 그림 지도, 메뉴와 연구 바로가기 |
| [public/map.html](public/map.html) | 개별 HTML 문서의 전체 목록 |
| [public/style.css](public/style.css) | 공통 글꼴, 사물 오리기 그림과 이미지 지도 |
| [public/front.css](public/front.css) | 대문의 건물, 엽서, 글 목록과 모바일 배치 |
| [public/rooms.css](public/rooms.css) | 서재, 우편함, 냉장고, 도서관, 원고, 그림판의 스타일 |
| [public/mail.js](public/mail.js)과 [public/sea.js](public/sea.js), [public/dawn.js](public/dawn.js) | 읽음 표시, 물결 그리기와 로컬 저장, 타자기 |
| [public/pages.css](public/pages.css) | 연구실, 글 목록, 음악실 등 각 페이지의 테마 |
| [public/writing.html](public/writing.html)과 [public/stay-tune.css](public/stay-tune.css) | Stay Tune 목차와 발췌 페이지의 서식 |
| [The Fourth Floor](public/fourth-floor.html), [A Paper Boat](public/paper-boat.html), [Helsinki](public/helsinki.html) | 영어 번역, 한국어 발췌문과 네이버 원문 링크 |
| [public/eyes.js](public/eyes.js), [public/pixels.js](public/pixels.js), [public/coffee.js](public/coffee.js), [public/cafe.css](public/cafe.css) | 픽셀 찾기, 색 변환과 카페 메뉴 |
| [public/darkroom.html](public/darkroom.html), [public/sun.html](public/sun.html), [public/photons.js](public/photons.js), [public/lab.css](public/lab.css) | 고양이 위상 영상과 두 광자 간섭 실험, 실험 수식과 스타일 |
| [public/maple.html](public/maple.html), [public/maple.js](public/maple.js), [public/maple.css](public/maple.css) | 시럽과 테이프로 만드는 아다마르 게이트 |
| [public/graffiti.html](public/graffiti.html), [public/graffiti.js](public/graffiti.js), [public/crystal.js](public/crystal.js), [public/microscope.js](public/microscope.js), [public/tilt-gif.js](public/tilt-gif.js) | 다이아몬드 직접 쓰기, 결정 투영과 현미경 모형, GIF 저장 |
| [public/main.js](public/main.js) | 시계, 냉장고 공고, 기존 주소 연결 |
| [public/common.js](public/common.js) | 그림 힌트, 최근 문서, 무작위 이동, 메일 주소 복사, 방명록 초대 |
| [public/postage.js](public/postage.js), [public/postage.css](public/postage.css) | 오늘의 우표, 우표 그림 및 글 첫머리 링크 |
| [public/guestbook.js](public/guestbook.js) | 방명록 작성, 도장 및 우표 선택, 페이지 이동 |
| [api/guestbook.js](api/guestbook.js)와 [lib](lib) | 방명록 API, 입력 검사와 저장 처리 |
| [public/collage.html](public/collage.html), [public/collage.css](public/collage.css), [public/window.js](public/window.js) | Self Collage의 배치, 문장 조합과 원문 링크 |
| [public/reading.js](public/reading.js), [public/language.js](public/language.js) | 한영 선택과 문서별 링크 |
| [public/attic/beam.js](public/attic/beam.js) | 다락방의 광자 발사와 검출 횟수 |
| [public/bass.js](public/bass.js) | Web Audio 기반 베이스 연주 |
| [public/assets](public/assets) | 건물, 제호, 3×3 오브젝트 묶음, 냉장고, 서재 그림, 88×31 배너, 방명록 도장, 목차 아이콘과 삽화 |

## 참고한 사이트와 자료

- 글은 Junhyung Cho의 [Stay Tune](https://blog.naver.com/algo7112)에서 발췌했습니다. 세 편의 제목은 이 홈페이지의 묶음 제목입니다. 각 글의 원제와 발행일은 본문에 표시합니다. 영어 번역과 삽화는 AI로 제작했습니다. 건물, 제호, 오브젝트 묶음, 코끼리가 든 크박치즈, 서재, Self Collage 제호와 오려 붙인 그림, 다락방은 ImageGen으로 제작했습니다.
- [Melonking의 웹메일](https://melonking.net/melon?z=/email/mailclient)에서 글을 가상 편지로 읽는 형식을, [Murderous Maths 연구실](https://www.murderousmaths.co.uk/books/reslab.htm)에서 연습장 낙서와 그림을 타고 탐험하는 구성을 참고했습니다.
- [Murderous Maths](https://www.murderousmaths.co.uk/)의 하늘색과 남색, [다익스트라 아카이브](https://www.cs.utexas.edu/~EWD/)의 미색과 청록색 목차, [Donald Knuth](https://www-cs-faculty.stanford.edu/~knuth/)의 문장 속 장난스러운 링크를 참고했습니다.
- [Space Jam 1996](https://www.spacejam.com/1996/)의 그림 지도와 [텍스트 목차](https://www.spacejam.com/1996/cmp/sitemap.html), [초기 웹](https://www.w3.org/History/19921103-hypertext/hypertext/WWW/TheProject.html)의 문장 속 링크를 참고했습니다.
- [Wortelus](https://wortelus.eu/)의 방명록 초대, [Clifford Pickover](https://sprott.physics.wisc.edu/pickover/home.htm)와 [Murderous Maths](https://www.murderousmaths.co.uk/)의 탐색형 실험을 참고했습니다.
- [assets/mosaic](public/assets/mosaic)의 GIF는 Kevin Hughes 등이 만든 [Mosaic 및 Apache의 퍼블릭 도메인 아이콘](https://github.com/apache/httpd/blob/trunk/docs/icons/README)입니다.
- PhOracle 목록과 상세 페이지의 그림은 [프로젝트 공식 저장소의 Fig. 1](https://github.com/algo0419/PhOracle-ICLR2027/blob/main/assets/phoracle-overview.png)입니다.
- [다이아몬드 나노공정](public/siv.html)의 캔틸레버와 단면도는 [Burek 외, 보충 그림 S4](https://arxiv.org/pdf/1512.04166#page=29)의 경사 식각 공정을 참고해 그린 모식도입니다. SiV 그래프와 조절기는 개념을 설명하는 모의 예제입니다.
- [딸기와 검은 고양이](public/assets/strawberries.webp)는 딸기라떼 글과 첫 화면의 고양이를 모티프로 ImageGen에서 생성했습니다. 첫 판은 노랑과 자홍을 엇갈려 배치한 자체 구현이고, 청록 버전은 기타오카 아키요시의 [두 색을 사용한 실험](https://www.psy.ritsumei.ac.jp/akitaoka/two_color_method.html)을 참고했습니다. 카페는 브라우저의 [HTML 색상 해석 규칙](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#rules-for-parsing-a-legacy-colour-value)을 직접 사용합니다.

<details>
<summary>연구 페이지에 숨겨 둔 여덟 가지 이야기와 출처</summary>

1. 연구 목록 위의 고양이는 [Lemos 외, 그림 4](https://arxiv.org/pdf/1401.4318#page=9)로 이어집니다. 반 주기의 위상차를 주는 고양이 모양의 물체와 균일한 조명, 완전한 간섭을 가정한 모의 영상입니다. 위상 조절이나 경로 차단으로 고양이가 사라집니다.
2. 연구 목록의 딸기라떼 옆 기호와 카페의 숨은 주문은 [테킬라를 탄소원으로 쓴 다이아몬드 박막 성장](https://arxiv.org/abs/0806.1485)에서 따왔습니다. 주문서는 각색했습니다.
3. PhOracle의 광자 수 패턴은 [태양광과 양자점 광자의 간섭](https://arxiv.org/abs/1905.02868)을 소개합니다. 실제 실험값은 설명에 따로 적었습니다. 화면에서는 이상적인 50대 50 빔스플리터에 광자를 하나씩 넣어 편광에 따른 동시 검출 횟수를 비교합니다.
4. 공정 그림의 3단계에서는 [Burek 외, 그림 1](https://doi.org/10.1021/nl302541e)의 경사진 패러데이 케이지를 펼쳐볼 수 있습니다.
5. 캔틸레버 그림을 누르면 [다이아몬드 나노바늘의 굽힘 실험](https://doi.org/10.1126/science.aar4165)을 본뜬 모식도가 나타납니다.
6. SiV 두 피크가 겹치면 [Sipahigil 외, 그림 3](https://arxiv.org/pdf/1406.4268#page=2)의 선폭과 주파수 차이를 볼 수 있습니다.
7. 연구 목록의 ‘sugar rush’를 누르거나 카페에 ‘메이플시럽’을 주문하면 [Lefebvre의 연속광 모의 실험, 그림 30](https://doi.org/10.1088/1361-6552/ae7b9f)이 열립니다. 희석한 메이플시럽과 아가베시럽의 편광 회전각은 각각 −22.5°와 +22.5°입니다. 테이프의 위상 지연은 논문의 계산값 182°를 이상적인 반파장판의 180°로 근사했습니다.
8. 다이아몬드 공정 1단계의 ‘writes’와 바다 그리기 아래 링크로 [Martin 외, 그림 4](https://www.nature.com/articles/srep05022#Fig4)를 본뜬 실험에 갈 수 있습니다. 수증기를 이용한 전자빔 유도 식각으로 결정 세 면에 NANO를 새긴 연구입니다. 화면의 정팔면체와 축척은 모식도이며 실제 식각 속도와 깊이는 계산하지 않습니다. 세 면 이상에 그리면 기울어지는 GIF를 만들 수 있습니다. 그림과 파일은 브라우저에서만 처리합니다.

</details>
