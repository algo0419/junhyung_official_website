# Junhyung Cho

PhOracle과 SiV tuning 프로젝트, 글, 자기소개를 모은 영문 개인 홈페이지입니다. HTML, CSS, JavaScript로 구성되어 있으며 패키지 설치나 빌드가 필요 없습니다.

## 로컬 미리보기

저장소 루트에서 다음 명령을 실행한 뒤 [localhost:8000](http://localhost:8000/)을 엽니다.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

## Vercel 배포

Vercel에서 이 GitHub 저장소를 가져옵니다. 프로젝트 루트는 저장소 최상위인 `./`로 두고 Framework Preset은 `Other`를 선택합니다. Build Command와 Install Command는 기본값으로 둡니다. `vercel.json`이 정적 파일을 제공할 디렉터리를 `public`으로 지정합니다.

[Vercel 정적 사이트 설정](https://vercel.com/docs/builds/configure-a-build#output-directory)

## 내용 수정

- [public/index.html](public/index.html)에서 소개 문구, 프로젝트, 글, 이메일 주소와 링크를 변경합니다.
- [public/style.css](public/style.css)에서 색상, 글꼴과 반응형 레이아웃을 조정합니다.
- [public/main.js](public/main.js)에서 내비게이션, 대전 시계, 작품 전환, 이메일 복사 동작을 관리합니다.
- [public/assets](public/assets)에는 이미지, 로고, 폰트를 보관합니다. 첫 작품은 HTML에서 지정하고 다른 작품은 화살표를 누르면 불러옵니다.

## 자료

- 소개와 블로그 글 목록은 기존 개인 홈페이지를 바탕으로 구성했습니다.
- PhOracle 소개와 코드 링크는 [프로젝트 저장소](https://github.com/algo0419/PhOracle-ICLR2027)를 참고했습니다.
- 빛의 궤적과 프로젝트 이미지는 이 페이지를 위해 수식으로 그린 일러스트입니다.
- [Geist](https://github.com/vercel/geist-font)는 [SIL Open Font License 1.1](public/assets/Geist-OFL.txt)로 제공됩니다.
