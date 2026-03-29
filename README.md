# mental-scale

`mental-scale`는 정신건강 척도 기반 종단연구를 가볍게 운영하기 위한 정적 웹앱 저장소입니다.

## 구성

- `webapp/`: GitHub Pages로 배포하는 공개 웹앱
- `apps-script/`: Google Sheets 연동용 Apps Script
- `docs/`: 운영 메모와 설계 문서

## 공개 주소

- 웹앱: `https://ryusia7-bit.github.io/mental-scale/`

## 데이터 저장

- 프런트는 브라우저 로컬 저장소와 Google Sheets를 함께 사용합니다.
- 기본 대상 시트는 아래 스프레드시트입니다.
- `https://docs.google.com/spreadsheets/d/1ncAJrPOZHmkDxnEzN8_QxWi_Pcj2vZPplAK7uMtLyJc/edit?usp=sharing`

## 배포 방식

- `main` 브랜치에 푸시하면 `.github/workflows/deploy-pages.yml`이 `webapp/` 폴더를 GitHub Pages로 배포합니다.
- Apps Script는 `apps-script/` 폴더에서 `clasp`로 별도 배포합니다.
