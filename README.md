# ★ Junhyung Cho's Home Page ★

[PhOracle](https://openreview.net/forum?id=MfUUE2aJTB)과 SiV tuning, 에세이, 음악을 담은 Web 1.0 스타일의 개인 홈페이지입니다. 정적 홈페이지에서 방명록을 열 때만 Vercel Function을 호출합니다.

## 미리보기

Node.js 24에서 다음 명령으로 서버를 시작하고 [로컬 방명록](http://127.0.0.1:8000/#guestbook)을 엽니다. 미리보기 글은 Git에서 제외한 `.local/guestbook.json`에만 저장됩니다. 운영 데이터와 분리되어 있습니다.

```sh
node scripts/dev.js
```

## Vercel 배포

1. 저장소 루트(`./`)를 프로젝트로 가져와 Framework Preset을 `Other`로 설정합니다. [vercel.json](vercel.json)은 정적 파일 폴더를 `public`으로, 함수 리전을 서울(`icn1`)로 지정합니다.
2. 프로젝트의 **Storage → Create Database → Blob**에서 서울 리전과 **Private**을 선택합니다. Production과 Preview에 기본 접두사로 연결합니다. 기존 전용 저장소가 연결돼 있으면 이 단계는 생략합니다.
3. 연결 후 새로 배포합니다. Vercel이 의존성을 설치하며, 서버는 `BLOB_STORE_ID`와 Vercel OIDC로 인증합니다. 별도 장기 토큰이나 브라우저용 키는 필요 없습니다.

## 방명록 관리

- `/#guestbook`으로 바로 열 수 있습니다. 이름, 도장, 내용, 글 번호와 작성 시간이 공개됩니다. 운영 글은 비공개 Blob의 `guestbook.json`, 프리뷰 글은 `preview/guestbook.json`에 저장합니다.
- 같은 IP에서 1분에 세 건까지 받습니다. 서버는 원본 IP를 글에 기록하지 않습니다. 요청 제한에 사용하는 해시와 시각은 공개하지 않으며, 다음 저장 때 1분이 지난 기록을 정리합니다.
- 작은 개인 홈페이지에 맞춰 방명록 전체를 한 파일로 읽고 버전을 확인해 갱신합니다. 동시 등록 시 최신 데이터를 다시 읽습니다. 이미지와 HTML은 글에 삽입할 수 없습니다.
- 운영 글을 삭제하려면 프로젝트에 연결된 Vercel CLI와 설치된 의존성(`pnpm install`)이 필요합니다. 아래 명령의 `42`를 삭제할 글 번호로 바꾸고, 표시된 내용을 확인한 뒤 번호를 다시 입력합니다. 삭제한 글은 되돌릴 수 없습니다.

```sh
vercel env run -e production -- node scripts/remove-entry.js 42
```

API 테스트는 `node --test`로 실행합니다. 테스트에는 실제 저장소가 필요 없습니다.

## 홈페이지 사용법

- 양옆의 다이아몬드나 **Fire photon!** 을 누르면 검출 횟수가 늘어납니다. 카운터는 브라우저의 로컬 저장소에 기록됩니다.
- 픽셀 컴퓨터를 클릭하면 빛의 궤적을 그린 작품 세 점을 볼 수 있습니다. 화살표 키로 넘기거나 Esc로 창을 닫을 수 있습니다.
- 주크박스는 재생 버튼을 누를 때 브라우저에서 세 곡의 연주음을 합성합니다.
- **Sign my Guestbook!** 에서 닉네임과 도장을 고르고 글을 남깁니다. 다른 방문자의 글은 최신순으로 5개씩 표시됩니다. **Refresh**로 새 글을 확인합니다.
- 전광판 오른쪽 버튼으로 애니메이션을 끄거나 켭니다. 운영체제에서 동작 줄이기를 설정했다면 정지된 상태로 시작합니다.

## 수정할 파일

| 파일 | 내용 |
| --- | --- |
| [public/index.html](public/index.html) | 연구 프로젝트, 글 목록, 소개, 연락처와 메뉴 |
| [public/style.css](public/style.css) | 별 배경, 윈도우 스타일, 모바일 레이아웃 |
| [public/main.js](public/main.js) | 광자 카운터, 시계, 화면 보호기, 팝업과 애니메이션 제어 |
| [public/guestbook.js](public/guestbook.js) | 방명록 작성, 도장 선택, 페이지 이동 |
| [api/guestbook.js](api/guestbook.js)와 [lib](lib) | 방명록 API, 입력 검사와 저장 처리 |
| [public/jukebox.js](public/jukebox.js) | Web Audio 기반 주크박스의 악보와 재생 동작 |
| [public/assets](public/assets) | 워드아트, 회전하는 다이아몬드, 픽셀 아이콘과 일러스트 |

연구 그림은 홈페이지를 위해 그린 일러스트입니다. PhOracle의 코드와 데이터는 [프로젝트 저장소](https://github.com/algo0419/PhOracle-ICLR2027)에 있습니다.
