# 꼬마 화가 그림방

다섯 살 아이를 위한 그리기·한글·숫자 놀이 웹 앱이에요. 휴대폰 홈 화면에 설치할 수 있어요.

- `src/index.html` 앱 본문
- `src/pics.js` 따라 그리는 선과 입체 그림 / `src/photos.js` 실제 사진 (둘 다 만들어진 파일)
- `tools/voice.js` 목소리 재생과 고르기 / `tools/tts/` 녹음 만들기와 묶기
- `tools/art/`, `tools/photo/` 그림과 사진을 만든 스크립트
- `tools/account.js` 구글 로그인과 기록 저장 (Firebase)
- `firebase-config.js` Firebase 웹 앱 설정값
- `firestore.rules` 기록은 본인만 읽고 쓸 수 있게 하는 규칙 (바꾸면 Firebase 콘솔에도 붙여 넣어야 해요)
- `docs/` 만들어진 앱 (GitHub Pages가 보여 주는 폴더)

만들기: `cd tools && npm ci`, 그다음 저장소 맨 위에서 `python3 build.py`

## 출처

- 목소리는 AI로 만들었어요. [Supertonic 2](https://huggingface.co/Supertone/supertonic-2) (모델 OpenRAIL-M)를 [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx)로 실행해 녹음했어요.
- 사진은 [Open Images V7](https://storage.googleapis.com/openimages/web/index.html)에 실린 [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) 사진이에요. 배경을 지우고 크기를 줄였고 일부는 색을 바꿨어요. 사진마다의 제목·글쓴이·주소는 `src/photos.js`의 `PHOC`와 앱 설정의 "사진·그림 출처"에 있어요.
- 그림은 [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT)와 직접 그린 그림이에요.
