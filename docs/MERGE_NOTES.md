# 정리 기록 (2026-12-20)

팀 저장소의 프론트 코드를 한 저장소로 모으면서 무엇을 최종본으로 봤는지, 무엇을 합치고 고쳤는지 적어 둡니다.
원본 저장소는 읽기만 했고 바꾸지 않았습니다.

## 살펴본 저장소

| 저장소 / 브랜치 | 마지막 커밋 | 내용 |
| :-- | :-- | :-- |
| likelion-DS-Explorer/DS-Explorer `main` | 2024-11-23 | 초기 세팅, 메인 컴포넌트 PR과 되돌리기 |
| `1-MainPage_Component` | 2024-11-21 | 메인 동아리 컴포넌트 (main에 병합 후 되돌림) |
| `FE` | 2024-11-30 | 마이페이지 초안. 브랜치 자체는 병합되지 않았지만 컴포넌트(FavoriteClubItem, ScrapAnnouncementItem)는 같은 내용으로 FE_jh에 들어 있음 |
| `newFE` | 2024-11-30 | 팀원 화면 통합 ("페이지 합체"). 이후 브랜치들의 공통 기반 |
| `FE_minju` | 2024-12-18 | 박민주 작업 (동아리 상세, 회원가입·로그인·프로필 수정 디테일). FE_jh에 병합됨 |
| `FE_API` | 2024-12-20 15:10 | API 연동 초안(12-18)은 FE_jh에 병합됨. **마지막 커밋 acca7b3(동아리 소개 등록 API)은 병합되지 않음** |
| `FE_jh` | 2024-12-20 17:52 | FE_minju, FE_API(12-18까지) 병합 + 로그인·회원가입·마이페이지 API 연동 + "프론트 최종 코드" |
| mingging27/likelion_project | 2024-11-30 | 박민주 개인 저장소. 로그인·회원가입·마이페이지 수정·모집 상세·문의·동아리 목록 화면의 원본 |
| likelion-DS-Explorer/back-repo | 2024-12-20 | Django REST Framework 백엔드 (API 명세 확인용) |

## 최종본 판단

- `FE_jh`가 가장 늦은 커밋이고 다른 FE 브랜치를 병합했으므로 최종본으로 봤습니다.
- 다만 마지막 커밋 794157e("프론트 최종 코드")에서 **활동 소식 목록·상세, 모집 공고 목록**이 API 호출 대신 하드코딩된 데모 데이터를 쓰도록 바뀌었습니다. 그 직전 커밋 5754838("코드 완료")에는 API 호출이 있었습니다.
- 프론트가 부르는 엔드포인트는 모두 back-repo의 URL과 맞았습니다 (`/users/register/`, `/users/login/`, `/clubs/`, `/clubs/{id}/like/`, `/recruit/`, `/news/`, `/news/{id}/`).

## 이 저장소에서 한 일 (커밋 순서)

1. `FE_jh` 이력을 그대로 가져옴 (팀원 커밋 작성자 유지).
2. `FE_API` 병합: 동아리 소개 등록 화면의 `POST /clubs/` 연동. `Rocket.jsx` 충돌은 FE_jh의 "탐험하기" 이동과 FE_API의 새 로켓 아이콘 크기를 함께 살려 해결.
3. `explorer-app/` 폴더를 저장소 루트로 이동.
4. API 주소를 `src/lib/api.js`의 `API_BASE_URL`(환경 변수 `REACT_APP_API_BASE_URL`)로 통일하고, 연동 버그 수정:
   - 모집 공고 수정(PATCH)이 프론트 개발 서버 `localhost:3000`으로 가던 문제
   - 동아리 좋아요 요청이 `Bearer` 헤더를 보내 백엔드 `TokenAuthentication`(`Token` 형식)과 맞지 않던 문제
   - 토큰과 비밀번호를 콘솔에 출력하던 로그 제거
5. 활동 소식 목록·상세, 모집 공고 목록을 다시 API에 연결. 최종 커밋의 화면 디자인은 유지하고, 데모 데이터는 `src/data/mockData.js`로 옮겨 `REACT_APP_USE_MOCK=true`일 때 쓰도록 함. 목록에서 상세로 갈 때 id가 넘어가지 않던 부분도 고침.
6. 마이페이지 예시 이미지가 서비스가 종료된 via.placeholder.com을 쓰고 있어 저장소 안의 예시 이미지로 교체.
7. `package.json`의 `react` 버전(^18.3.1)이 `react-dom`(^19.0.0), lock 파일(19.0.0)과 달라 ^19.0.0으로 맞춤. `@testing-library/react` 13이 React 18을 요구해 `.npmrc`에 `legacy-peer-deps=true`를 둠.

## 빌드

- `npm install && npm run build` 성공 (2026-12-20, Node 22). 팀 코드에 원래 있던 사용하지 않는 변수 경고(no-unused-vars)는 그대로 둠.
- 비밀키·토큰·`.env` 파일은 이력 전체에서 발견되지 않음. API 주소만 `.env.example`로 분리.

## 들어가지 않은 것

- 개인 저장소의 **문의하기 페이지(Inquiry.jsx)**: 팀 통합(newFE) 때 빠져 최종 앱에 없음.
- `FE` 브랜치의 `Mypage.css`: 최종 마이페이지는 `Profile.css`를 써서 제외.

## 백엔드 연결 (2026-12-20)

- [likelion-DS-Explorer/back-repo](https://github.com/likelion-DS-Explorer/back-repo)를 복사하지 않고 `backend/`에 git 서브모듈로 연결함 (`main`, 72a03e1, 2024-12-20). 백엔드 코드는 원본 저장소에만 있고, 이 저장소는 그 커밋을 가리키기만 함.
- 프론트는 `frontend/`로 옮김.
- 원본 백엔드에 비밀키·DB 비밀번호는 없음. `SECRET_KEY`, `DEBUG`는 `.env`에서 읽고, DB는 SQLite이며 `db.sqlite3`, `media/`는 `.gitignore`에 있음.
- 서브모듈이라 원본 파일은 고치지 않음. 대신 README 실행 방법에서 Windows 전용 `pywin32`를 빼고 설치하고, `.env`를 직접 만들도록 안내함.
- 로컬 확인 (Python 3.13): 설치, `migrate`, `runserver` 성공. 프론트와 같은 요청으로 회원가입 → 로그인(토큰 발급) → `GET /news/`, `GET /recruit/`(Token 헤더), `GET /clubs/` 응답 확인. `Bearer` 헤더는 401, `Token` 헤더는 통과해 프론트 수정이 맞았음을 확인.
- 알아 둘 점: `GET /recruit/`는 로그인해야 응답함. 처음 DB는 비어 있음.

## 원본 공개 여부와 라이선스

- 세 원본 저장소 모두 공개 저장소이고, LICENSE 파일은 없음.
