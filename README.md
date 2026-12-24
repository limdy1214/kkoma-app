# 꼬마 화가 그림방

다섯 살 아이를 위한 그리기·한글·숫자 놀이 웹 앱이에요. 휴대폰 홈 화면에 설치할 수 있어요.

- `src/index.html` 앱 본문
- `tools/account.js` 구글 로그인과 기록 저장 (Firebase)
- `firebase-config.js` Firebase 웹 앱 설정값
- `firestore.rules` 기록은 본인만 읽고 쓸 수 있게 하는 규칙
- `docs/` 만들어진 앱 (GitHub Pages가 보여 주는 폴더)

만들기: `cd tools && npm ci`, 그다음 저장소 맨 위에서 `python3 build.py`
