# Yddrasil 홍보 페이지

Wisp, Flit, Irisa Bridge 등 요정 컨셉 앱을 만드는 Yddrasil 소개용 정적 웹페이지입니다.
빌드 과정 없이 HTML / CSS / JS 파일만으로 동작합니다.

## 구조

```
index.html        홈 (Yddrasil 소개, 요정 격자, 약속, 연락)
<id>.html         요정별 상세 페이지 (wisp.html, flit.html …)
privacy.html      개인정보처리방침
install.html      APK 설치 안내 (앱 페이지 버튼 아래와 바닥글에서 링크)
apps.js           요정 목록. 위쪽 "요정들" 메뉴, 홈 요정 격자, 상세 페이지 아래 이전·다음 링크를 여기서 그림
version.js        GitHub 최신 릴리스에서 버전 배지와 APK 링크를 받아 와 채움
script.js         별·빛가루 배경, 스크롤 등장 효과
style.css         공통 스타일
app.css           상세 페이지 스타일 (스크린샷 갤러리 .shots 포함)
assets/           로고, 앱 아이콘(<id>.svg), 스크린샷(shots/)
```


## 로컬에서 보기

`index.html`을 브라우저로 열면 됩니다.

## GitHub Pages로 배포

1. GitHub에 새 저장소를 만들고 이 폴더 내용을 올립니다.
2. 저장소 **Settings → Pages**에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 고릅니다.
3. 잠시 뒤 `https://<계정>.github.io/<저장소>/` 주소로 열립니다.
   저장소 이름을 `<계정>.github.io`로 하면 `https://<계정>.github.io/` 주소가 됩니다.

## 새 요정(앱) 추가

1. `assets/<id>.svg`에 아이콘을 넣습니다.
2. `apps.js`의 `YDDRASIL_APPS` 목록에 한 줄을 더합니다 (이름, 한 줄 소개, 강조색, 릴리스 저장소, 버전).
   메뉴, 홈 격자, 이전·다음 링크, "○○ 요정이 일하고 있습니다"의 숫자는 자동으로 바뀝니다.
3. 기존 상세 페이지 하나(예: `dew.html`)를 복사해 `<id>.html`로 만들고 내용을 바꿉니다.
4. 홈 `index.html`의 `fairy-fallback` 목록에 링크 한 줄을 더합니다
   (스크립트가 꺼진 환경에서만 보이는 목록이라, 빠뜨려도 화면에는 영향이 없습니다).
5. `privacy.html`에 그 앱의 개인정보처리방침 항목(`id="<id>"`)을 더합니다.

스크린샷은 `assets/shots/<id>-*.jpg`에 넣고, 상세 페이지의 `.shots` 갤러리에 `<figure class="shot">`로 붙입니다.
