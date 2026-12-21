# ★ Junhyung Cho's Home Page ★

[PhOracle](https://openreview.net/forum?id=MfUUE2aJTB)과 SiV tuning, 에세이, 음악을 담은 Web 1.0 스타일의 개인 홈페이지입니다. HTML, CSS, JavaScript와 로컬 이미지로 구성되어 있습니다.

## 미리보기

[public/index.html](public/index.html)을 브라우저로 열거나 저장소 루트에서 다음 명령으로 로컬 서버를 시작하고 [localhost:8000](http://localhost:8000/)을 엽니다.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

## Vercel 배포

저장소 루트(`./`)를 프로젝트로 가져와 Framework Preset을 `Other`로 선택합니다. [vercel.json](vercel.json)이 배포 폴더를 `public`으로 지정합니다. 패키지 설치나 빌드, 환경 변수는 필요 없습니다.

## 홈페이지 사용법

- 양옆의 다이아몬드나 **Fire photon!** 을 누르면 검출 횟수가 늘어납니다. 카운터는 브라우저의 로컬 저장소에 기록됩니다.
- 픽셀 컴퓨터를 클릭하면 빛의 궤적을 그린 작품 세 점을 볼 수 있습니다. 화살표 키로 넘기거나 Esc로 창을 닫을 수 있습니다.
- 주크박스는 재생 버튼을 누를 때 브라우저에서 세 곡의 연주음을 합성합니다.
- 방명록은 메일 앱에 초안을 여는 방식입니다. 홈페이지에 메시지를 저장하거나 공개하지 않습니다.
- 전광판 오른쪽 버튼으로 애니메이션을 끄거나 켭니다. 운영체제에서 동작 줄이기를 설정했다면 정지된 상태로 시작합니다.

## 수정할 파일

| 파일 | 내용 |
| --- | --- |
| [public/index.html](public/index.html) | 연구 프로젝트, 글 목록, 소개, 연락처와 메뉴 |
| [public/style.css](public/style.css) | 별 배경, 윈도우 스타일, 모바일 레이아웃 |
| [public/main.js](public/main.js) | 광자 카운터, 시계, 화면 보호기, 팝업과 애니메이션 제어 |
| [public/jukebox.js](public/jukebox.js) | Web Audio 기반 주크박스의 악보와 재생 동작 |
| [public/assets](public/assets) | 워드아트, 회전하는 다이아몬드, 픽셀 아이콘과 일러스트 |

연구 그림은 홈페이지를 위해 그린 일러스트입니다. PhOracle의 코드와 데이터는 [프로젝트 저장소](https://github.com/algo0419/PhOracle-ICLR2027)에 있습니다.
