# Yddrasil 홍보 페이지

Wisp, Flit, Irisa Bridge 등 요정 컨셉 앱을 만드는 Yddrasil 소개용 정적 웹페이지입니다.
빌드 과정 없이 HTML / CSS / JS 파일만으로 동작합니다.

## 구조

```
index.html        홈 (Yddrasil 소개, 요정 격자, 새 소식, 약속, 연락)
<id>.html         요정별 상세 페이지 (wisp.html, flit.html …)
privacy.html      개인정보처리방침
install.html      APK 설치 안내 (앱 페이지 버튼 아래와 바닥글에서 링크)
world.html        세계수 이야기 (세계수 지도는 apps.js로 그림, 요정 이야기 카드는 직접 씀)
theater.html      요정 극장: 4컷 만화 목록과 한 화 뷰어 (theater.js가 그림, 주소 #ep<번호>로 한 화를 엶)
toons.js          요정 극장 만화 목록 (제목, 소개, 나오는 요정, 대사). 새 화는 맨 아래에 더함
assets/theater/   만화 그림: ep<번호>-<이름>.jpg (원본 PNG를 1080px로), ep<번호>-<이름>-thumb.jpg (첫 칸, 640×202)
apps.js           요정 목록. 위쪽 "요정들" 메뉴, 홈 요정 격자, 상세 페이지 아래 이전·다음 링크를 여기서 그림
version.js        GitHub 릴리스에서 버전 배지, APK 링크, 홈의 "새 소식"을 받아 와 채움 (10분 캐시)
script.js         별·빛가루 배경, 스크롤 등장 효과
style.css         공통 스타일
app.css           상세 페이지 스타일 (스크린샷 갤러리 .shots 포함)
assets/           로고, 앱 아이콘(<id>.svg), 스크린샷(shots/), 공유 이미지(og/<id>.jpg)
tools/og-card.html  요정별 공유 이미지를 찍는 틀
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
6. 아래 "공유 이미지"대로 `assets/og/<id>.jpg`를 만들고, 상세 페이지의 `og:image`를 그 주소로 바꿉니다.
7. `world.html`에 그 요정의 이야기 카드(`id="lore-<id>"`)를 더하고, 그 파일 아래쪽 스크립트의 `PLACE`에 사는 곳을 적습니다.

세계수에 가지가 없는 **떠돌이 요정**(예: Trova Browser)은 `apps.js` 항목에 `wanderer: true`를 붙입니다. 세계수 지도와 요정 수(`data-fairy-count`)에서 빠지고, 홈에서는 "세계수 밖을 떠도는 요정"에 따로 나옵니다. 7번 대신 `world.html`의 "이어진 이야기"에 그 요정 이야기를 적습니다.
   뿌리에 사는 요정이면 `ROOTS`에도 넣습니다. 세계관은 각 앱 기획서의 "컨셉"과 Dew Cradle 기획서 1장을 따릅니다.

스크린샷은 `assets/shots/<id>-*.jpg`에 넣고, 상세 페이지의 `.shots` 갤러리에 `<figure class="shot">`로 붙입니다.

## 새 소식

홈의 "새 소식"은 `apps.js`에 있는 요정들의 GitHub 릴리스를 날짜순으로 보여 줍니다 (요정마다 최대 2개, 모두 6개).
릴리스 노트에서 제목이 아닌 첫 줄을 요약으로 쓰니, 노트 맨 위에 한 문장 소개를 두면 깔끔하게 나옵니다.
릴리스만 올리면 따로 고칠 것은 없습니다.

## 공유 이미지

카톡·SNS에 링크를 붙일 때 보이는 이미지(1200×630)입니다. `tools/og-card.html`이 `apps.js`의 이름·소개·색으로 그립니다.
Edge(또는 Chrome)로 찍어서 JPEG로 바꿔 `assets/og/<id>.jpg`에 둡니다.

```
msedge --headless --hide-scrollbars --virtual-time-budget=6000 --window-size=1200,630 ^
  --screenshot=C:/temp/<id>.png "file:///.../tools/og-card.html?id=<id>"
```
