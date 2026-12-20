# Yddrasil 홍보 페이지

Wisp, Flit, Irisa Bridge 등 요정 컨셉 앱을 만드는 Yddrasil 소개용 정적 웹페이지입니다.
빌드 과정 없이 HTML / CSS / JS 파일만으로 동작합니다.

## 구조

HTML 파일은 주소가 바뀌지 않도록 맨 위 폴더에 둡니다 (개인정보처리방침 주소는 Play Console과 앱에 등록되어 있음).

```
index.html        홈 (Yddrasil 소개, 요정 격자, 새 소식, 약속, 연락)
<id>.html         요정별 상세 페이지 (wisp.html, flit.html …)
privacy.html      개인정보처리방침
install.html      APK 설치 안내 (앱 페이지 버튼 아래와 바닥글에서 링크)
world.html        세계수 이야기 (세계수 지도는 js/apps.js로 그림, 요정 이야기 카드는 직접 씀)
theater.html      요정 극장: 4컷 만화 목록과 한 화 뷰어 (js/theater.js가 그림, 주소 #ep<번호>로 한 화를 엶)
board.html        요정 우체통: 게시판 (js/board.js, 서버는 functions/api/board). 아래 "요정 우체통" 참고
en/               영문판. 위 페이지와 같은 이름의 영어 페이지 (아래 "영문판" 참고)

js/apps.js        요정 목록. 위쪽 "요정들" 메뉴, 홈 요정 격자, 상세 페이지 아래 이전·다음 링크를 여기서 그림
js/version.js     /api/versions(안 되면 GitHub)에서 버전 배지, APK 링크, 홈의 "새 소식"을 받아 와 채움 (10분 캐시)
js/script.js      별·빛가루 배경, 스크롤 등장 효과
js/toons.js       요정 극장 만화 목록 (제목, 소개, 나오는 요정, 대사). 새 화는 맨 아래에 더함
js/toons-en.js    요정 극장 영어 대본 (toons.js 와 같은 순서). 영문판에서만 toons.js 앞에 불러옴
js/theater.js     요정 극장 목록과 뷰어
js/board.js       요정 우체통 화면
css/style.css     공통 스타일
css/app.css       상세 페이지 스타일 (스크린샷 갤러리 .shots 포함)
css/board.css     요정 우체통 스타일

functions/api/board/[[path]].js   요정 우체통 API (Cloudflare Pages Functions)
functions/api/versions.js         요정 버전 API: GitHub 릴리스를 서버가 대신 읽어 10분 저장. 홈페이지와 Yddrasil 앱이 씀 (새 요정은 REPOS에 더함)
assets/           로고, 앱 아이콘(<id>.svg), 스크린샷(shots/), 공유 이미지(og/<id>.jpg, 영어 og/en/<id>.jpg)
assets/theater/   만화 그림: ep<번호>-<이름>.jpg (원본 PNG를 1080px로), ep<번호>-<이름>-thumb.jpg (첫 칸, 640×202)
tools/og-card.html    요정별 공유 이미지를 찍는 틀
tools/board-schema.sql  요정 우체통 데이터베이스 표
tools/lang-links.js     모든 페이지에 언어 전환 링크(EN / 한국어)와 hreflang 을 넣는 스크립트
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
2. `js/apps.js`의 `YDDRASIL_APPS` 목록에 한 줄을 더합니다 (이름, 한 줄 소개, 강조색, 릴리스 저장소, 버전).
   메뉴, 홈 격자, 이전·다음 링크, "○○ 요정이 일하고 있습니다"의 숫자는 자동으로 바뀝니다.
3. 기존 상세 페이지 하나(예: `dew.html`)를 복사해 `<id>.html`로 만들고 내용을 바꿉니다.
4. 홈 `index.html`의 `fairy-fallback` 목록에 링크 한 줄을 더합니다
   (스크립트가 꺼진 환경에서만 보이는 목록이라, 빠뜨려도 화면에는 영향이 없습니다).
5. `privacy.html`에 그 앱의 개인정보처리방침 항목(`id="<id>"`)을 더합니다.
6. 아래 "공유 이미지"대로 `assets/og/<id>.jpg`를 만들고, 상세 페이지의 `og:image`를 그 주소로 바꿉니다.
7. `world.html`에 그 요정의 이야기 카드(`id="lore-<id>"`)를 더하고, 그 파일 아래쪽 스크립트의 `PLACE`에 사는 곳을 적습니다.
8. 영문판에도 같은 것을 더합니다: `js/apps.js` 항목의 `en: { kind, blurb }`, `en/<id>.html`, `en/privacy.html`·`en/world.html` 항목, `assets/og/en/<id>.jpg`. 그리고 `node tools/lang-links.js .` 를 한 번 돌립니다.

세계수에 가지가 없는 **떠돌이 요정**(예: Trova Browser)은 `js/apps.js` 항목에 `wanderer: true`를 붙입니다. 세계수 지도와 요정 수(`data-fairy-count`)에서 빠지고, 홈에서는 "세계수 밖을 떠도는 요정"에 따로 나옵니다. 7번 대신 `world.html`의 "이어진 이야기"에 그 요정 이야기를 적습니다.
   뿌리에 사는 요정이면 `ROOTS`에도 넣습니다. 세계관은 각 앱 기획서의 "컨셉"과 Dew Cradle 기획서 1장을 따릅니다.

요정이 아니라 **세계수 자신**인 허브 앱 Yddrasil 은 `js/apps.js` 항목에 `hub: true`를 붙였습니다. 떠돌이 요정처럼 세계수 지도와 요정 수에서 빠지고, 홈에서는 떠돌이 요정 아래 "요정들이 모이는 세계수"에 따로 나옵니다. 메뉴, 이전·다음 링크, 새 소식, 우체통에는 다른 요정과 같이 나옵니다.

스크린샷은 `assets/shots/<id>-*.jpg`에 넣고, 상세 페이지의 `.shots` 갤러리에 `<figure class="shot">`로 붙입니다.

## 영문판

`en/` 폴더에 모든 페이지의 영어판이 같은 이름으로 있습니다 (`en/wisp.html` …). 주소는 `/en/` 이고, 위쪽 바의 EN / 한국어 링크로 오갑니다 (보던 `?쿼리`와 `#위치`를 그대로 가져감).

- 공용 JS·CSS·그림은 하나만 두고 `../` 로 불러옵니다. `js/apps.js`가 `<html lang="en">`을 보고 영어로 바꿔 그립니다 (`YD_EN`, `YD_ROOT`, `YD_T(한국어, 영어)`, `YD_KIND`, `YD_BLURB`).
- 요정 극장 영문판은 `js/toons-en.js`의 영어 대본을 씁니다. 만화 그림은 한국어 그대로라 대본을 펼쳐 보여 줍니다. 새 화를 더하면 `toons-en.js`에도 같은 순서로 더합니다.
- 요정 우체통 API는 `x-lang: en` 머리글이 오면 영어로 오류를 알려 줍니다.
- 한국어 페이지를 고치면 `en/` 의 같은 페이지도 고쳐 주세요. 영어 페이지는 직접 고치는 파일입니다.
- 새 페이지를 더했거나 머리글을 바꿨다면 `node tools/lang-links.js .` 로 언어 링크와 hreflang 을 다시 넣습니다 (여러 번 돌려도 같음).
- 영어 공유 이미지: `tools/og-card.html?id=<id>&lang=en` 을 아래 "공유 이미지"처럼 찍어 `assets/og/en/<id>.jpg` 에 둡니다.

## 새 소식

홈의 "새 소식"은 `js/apps.js`에 있는 요정들의 GitHub 릴리스를 날짜순으로 보여 줍니다 (요정마다 최대 2개, 모두 6개).
릴리스 노트에서 제목이 아닌 첫 줄을 요약으로 쓰니, 노트 맨 위에 한 문장 소개를 두면 깔끔하게 나옵니다.
릴리스만 올리면 따로 고칠 것은 없습니다.

## 공유 이미지

카톡·SNS에 링크를 붙일 때 보이는 이미지(1200×630)입니다. `tools/og-card.html`이 `js/apps.js`의 이름·소개·색으로 그립니다.
Edge(또는 Chrome)로 찍어서 JPEG로 바꿔 `assets/og/<id>.jpg`에 둡니다.

```
msedge --headless --hide-scrollbars --virtual-time-budget=6000 --window-size=1200,630 ^
  --screenshot=C:/temp/<id>.png "file:///.../tools/og-card.html?id=<id>"
```

## 요정 우체통 (게시판)

글은 Cloudflare D1에 저장되고, `functions/api/board/[[path]].js`가 API를 맡습니다. Cloudflare Pages가 GitHub 저장소를 받아 배포할 때 `functions/`도 함께 올라갑니다.
GitHub Pages(github.io)에는 서버가 없어서, 그쪽에서 연 게시판도 pages.dev 주소의 API를 부릅니다.

처음 한 번만 Cloudflare 대시보드에서 설정합니다.

1. **D1 데이터베이스 만들기**: Storage & Databases → D1 → Create, 이름 `yddrasil-board`.
2. **표 만들기**: 만든 데이터베이스 → Console 에 `tools/board-schema.sql`의 세 줄을 **한 줄씩** 붙여 넣고 실행 (Console 은 줄바꿈을 없애서 여러 줄·주석을 한 번에 넣으면 "No SQL statements detected"가 뜬다). `/tables`로 `posts`가 보이면 끝.

   표의 칸: app 요정 id 또는 site · kind idea/bug/question/thanks · secret 1이면 비밀글 · hidden 1이면 숨김 · pw_hash·pw_salt 비밀번호 PBKDF2 해시 · ip_hash 도배 막기용(30일 뒤 지움) · created_at·reply_at 유닉스 초 · reply Yddrasil 답장.
3. **연결**: Workers & Pages → 이 사이트 프로젝트 → Settings → Bindings → Add → D1 database, 변수 이름 `DB`, 데이터베이스 `yddrasil-board`.
4. **비밀 값**: 같은 Settings → Variables and Secrets 에 **Secret** 두 개를 더합니다.
   - `ADMIN_KEY`: 관리자 열쇠. 16자 이상 아무도 못 맞힐 문자열.
   - `IP_SALT`: 도배 막기용 IP 해시에 섞는 문자열 (아무 긴 문자열).
5. **다시 배포**: Deployments → 최신 배포 → Retry deployment (설정은 다음 배포부터 적용됨).

관리: `board.html?admin` 으로 열어 관리자 열쇠를 넣으면 숨긴 글과 비밀글까지 보이고, 글마다 답장·숨기기·지우기 버튼이 생깁니다. 열쇠는 그 탭에만 기억됩니다.

규칙: 1분에 한 글, 하루 열 글 (같은 IP 기준). 제목 80자, 내용 2,000자. IP 해시는 30일 뒤 지웁니다.

로컬 시험: `wrangler.toml`에 D1 바인딩 `DB`를 적은 복사본 폴더에서 `npx wrangler d1 execute DB --local --file tools/board-schema.sql` 후 `npx wrangler pages dev .` (비밀 값은 `.dev.vars`).
