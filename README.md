<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:FFB547,100:F5762B&height=200&section=header&text=DS%20Explorer&fontSize=60&fontColor=ffffff&desc=%EB%8D%95%EC%84%B1%EC%9D%98%20%EB%8F%99%EC%95%84%EB%A6%AC,%20%EC%89%BD%EA%B3%A0%20%EB%B9%A0%EB%A5%B4%EA%B2%8C%20%ED%83%90%ED%97%98%ED%95%98%EB%8B%A4&descSize=18&descAlignY=72" alt="DS Explorer banner" />

### 🚀 덕성여대 동아리 탐색·모집 플랫폼 **DS Explorer : 동아리 탐험대**

덕성여대 멋쟁이사자처럼 12기 '사계(개)절' 팀 프로젝트의 **프론트엔드·백엔드 통합 정리본**

<img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/React%20Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white" />
<img src="https://img.shields.io/badge/styled--components-DB7093?style=flat-square&logo=styledcomponents&logoColor=white" />
<img src="https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white" />
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" />
<img src="https://img.shields.io/badge/Django-092E20?style=flat-square&logo=django&logoColor=white" />
<img src="https://img.shields.io/badge/DRF-A30000?style=flat-square&logo=django&logoColor=white" />
<img src="https://img.shields.io/badge/Figma-F24E1E?style=flat-square&logo=figma&logoColor=white" />

</div>

> [!NOTE]
> 팀 저장소 두 곳을 포트폴리오용으로 통합한 저장소이다.
> - `frontend/` ← [likelion-DS-Explorer/DS-Explorer](https://github.com/likelion-DS-Explorer/DS-Explorer) (`FE_jh` 브랜치 기준, 팀원 커밋 이력 유지)
> - `backend/` → [likelion-DS-Explorer/back-repo](https://github.com/likelion-DS-Explorer/back-repo)를 **git 서브모듈로 연결** (**팀원 @HeewonJo, @egaeuni 작업**)
>
> 팀원이 작성한 코드가 포함되어 있으며, 작업 구분은 [팀 구성 및 기여](#-팀-구성-및-기여)에 기술하였다.

<br>

## 📌 프로젝트 개요

| 항목 | 내용 |
| :-- | :-- |
| **프로젝트** | DS Explorer : 동아리 탐험대 |
| **한 줄 소개** | 덕성여대 동아리 정보, 모집 공고, 활동 소식 조회와 지원을 통합한 웹 서비스 |
| **소속** | 덕성여대 멋쟁이사자처럼 12기 2학기 '사계(개)절' 프로젝트 |
| **기간** | 2024.11.13 ~ 2024.12.20 (팀 저장소 첫 커밋 ~ 프론트 최종 커밋) |
| **팀 구성** | 프론트엔드 3명, 백엔드 2명, 기획·디자인 |
| **담당 역할** | 프론트엔드 (회원가입·로그인·프로필 수정·동아리 상세·모집 공고 상세 화면) |

<br>

## 🧭 주요 기능

| 기능 | 설명 |
| :-- | :-- |
| 🔐 회원가입 / 로그인 | 단계별 회원가입 폼, 토큰 로그인, 로그인 상태별 헤더 표시 |
| 🗂️ 동아리 둘러보기 | 동아리 전체 목록, 동아리 상세(소개·활동·모집 정보), 관심 동아리(좋아요) |
| 📢 모집 공고 | 공고 목록 및 필터, 공고 상세(이미지 슬라이더, 스크랩·지원), 공고 작성·수정 |
| 📰 활동 소식 | 동아리 활동 소식 목록·상세, 소식 작성·수정·삭제 |
| 👤 마이페이지 | 프로필, 프로필 수정, 지원한 동아리, 소속 동아리, 작성 글 관리 |
| 🛠️ 동아리 관리자 | 동아리 소개 등록, 모집 공고·활동 소식 작성 |

<br>

## 🖥️ 구현 화면

> 목업 데이터 기준 화면 ([캡처 방법](#-실행-방법))

| 메인 | 로그인 | 회원가입 |
| :--: | :--: | :--: |
| <img src="docs/screenshots/home.png" width="300" /> | <img src="docs/screenshots/login.png" width="300" /> | <img src="docs/screenshots/register.png" width="300" /> |
| **동아리 목록** | **동아리 상세** | **프로필 수정** |
| <img src="docs/screenshots/clubs.png" width="300" /> | <img src="docs/screenshots/club-detail.png" width="300" /> | <img src="docs/screenshots/profile-edit.png" width="300" /> |
| **모집 공고** | **모집 공고 상세** | **모집 공고 작성** |
| <img src="docs/screenshots/recruit.png" width="300" /> | <img src="docs/screenshots/recruit-detail.png" width="300" /> | <img src="docs/screenshots/recruitment.png" width="300" /> |
| **활동 소식** | **활동 소식 상세** | **마이페이지** |
| <img src="docs/screenshots/news.png" width="300" /> | <img src="docs/screenshots/news-detail.png" width="300" /> | <img src="docs/screenshots/profile.png" width="300" /> |

<br>

## 🙋‍♀️ 담당 업무

**박민주 ([@mingging27](https://github.com/mingging27))** · Frontend

| 화면 | 구현 내용 |
| :-- | :-- |
| **회원가입** | 학번·학과 등 입력 항목이 많은 가입 과정을 3단계 폼으로 분리하여 구현 |
| **로그인** | 로그인 화면 UI 및 입력 폼 구현 |
| **프로필 수정** | 회원 정보 수정 화면 구현, 운영진의 소속 동아리 입력을 통한 작성 권한 획득 흐름 포함 (최종 코드 109줄 중 106줄) |
| **동아리 상세** | 카테고리·활동 시간·장소·회비·문의처 등 동아리 정보 상세 화면 구현 |
| **모집 공고 상세** | 이미지 슬라이더(react-slick), 좋아요·북마크 버튼을 포함한 공고 상세 화면 구현 |
| **동아리 전체 목록** | 동아리 카드 목록 화면 초기 버전 구현 |

- 위 화면은 개인 저장소 [mingging27/likelion_project](https://github.com/mingging27/likelion_project)에서 먼저 구현한 후(2024.11.22 ~ 11.30) 팀원이 팀 저장소에 통합하였으며, `FE_minju` 브랜치에서 세부 사항을 보완하여(2024.12.18) 최종 브랜치에 병합되었다.
- 로그인·회원가입의 **API 연동은 팀원(@JungHyunHann)** 이 담당하였으며, 본인은 화면과 폼을 구현하였다.
- 최종 코드 기준 본인 작성 분량(공백·괄호만 있는 줄 제외)은 회원가입 약 230 / 307줄, 로그인 약 70 / 110줄, 동아리 상세 약 70 / 173줄, 모집 공고 상세 컴포넌트 약 55 / 79줄이다. 파일 이동으로 커밋 작성자가 변경된 줄은 개인 저장소 원본과 대조하여 산정하였다.
- 개인 저장소의 **문의하기 페이지**는 최종 앱에서 제외되어 이 저장소에 포함되지 않는다.

<br>

## 👥 팀 구성 및 기여

| 역할 | GitHub | 주요 작업 |
| :-- | :-- | :-- |
| Frontend | [@mingging27](https://github.com/mingging27) (박민주) | 회원가입, 로그인, 프로필 수정, 동아리 상세, 모집 공고 상세 화면 |
| Frontend | [@minji0824](https://github.com/minji0824) | 초기 세팅, 헤더·푸터, 메인 화면, 모집 공고·활동 소식 작성/수정, 동아리 소개 등록(API 연동), 페이지 통합 |
| Frontend | [@JungHyunHann](https://github.com/JungHyunHann) | 마이페이지(지원·소속 동아리, 작성 글), 모집 공고·활동 소식 목록, 필터, 동아리 데이터, 로그인·회원가입·마이페이지 API 연동, 최종 통합 |
| Backend | [@HeewonJo](https://github.com/HeewonJo), [@egaeuni](https://github.com/egaeuni) | Django REST Framework API ([back-repo](https://github.com/likelion-DS-Explorer/back-repo)) |
| 기획·디자인 | – | 서비스 기획, Figma 디자인 |

<br>

## 🛠️ 기술 스택

| 분류 | 사용 기술 |
| :-- | :-- |
| **Frontend** | React, React Router v6, styled-components, Axios, react-slick, react-datepicker, react-modal (Create React App) |
| **Backend** (팀원) | Django, Django REST Framework, Token 인증 |
| **협업** | GitHub, Figma |

<br>

## 🔌 API 연동

| 화면 | 메서드 · 엔드포인트 |
| :-- | :-- |
| 회원가입 / 로그인 | `POST /users/register/` · `POST /users/login/` |
| 동아리 상세 (좋아요) | `POST /clubs/{id}/like/` |
| 동아리 소개 등록 | `POST /clubs/` |
| 모집 공고 목록 / 작성 / 수정 | `GET /recruit/` · `POST /recruit/` · `PATCH /recruit/{id}/` |
| 활동 소식 목록 / 상세 / 작성 / 수정 / 삭제 | `GET /news/` · `GET /news/{id}/` · `POST /news/` · `PUT /news/{id}/` · `DELETE /news/{id}/` |

API 서버 주소는 `frontend/.env`의 `REACT_APP_API_BASE_URL`로 변경한다. 모집 공고 목록은 로그인 후 조회할 수 있으며, 동아리 목록과 마이페이지의 스크랩·관심 동아리 영역은 예시 데이터로 표시된다.

<br>

## 🚀 실행 방법

**0. 저장소 클론** (백엔드 서브모듈 포함)

```bash
git clone --recurse-submodules https://github.com/mingging27/ds-explorer-frontend.git
cd ds-explorer-frontend
```

**1. 백엔드** (Python 3.10 이상)

```bash
cd backend
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
grep -v pywin32 requirements.txt > req.txt && pip install -r req.txt   # pywin32는 Windows 전용
printf 'SECRET_KEY=change-me\nDEBUG=True\n' > .env                     # 원본 저장소에 예시 파일이 없어 직접 생성
python manage.py migrate
python manage.py runserver    # http://127.0.0.1:8000
```

**2. 프론트엔드** (Node 18 이상, 새 터미널)

```bash
cd frontend
npm install
cp .env.example .env          # REACT_APP_API_BASE_URL=http://127.0.0.1:8000
npm start                     # http://localhost:3000
```

초기 DB는 비어 있으므로 회원가입부터 진행한다. 백엔드 없이 화면만 확인하려면 `frontend/.env`에서 `REACT_APP_USE_MOCK=true`로 설정하며, 이 경우 활동 소식·모집 공고 화면은 예시 데이터로 표시된다.

README의 화면 캡처는 `frontend` 폴더에서 다음 명령으로 생성한다.

```bash
REACT_APP_USE_MOCK=true npm start          # 터미널 1
npm install --no-save playwright           # 터미널 2
npx playwright install chromium
node scripts/capture-screens.mjs           # 저장소 루트의 docs/screenshots/*.png 생성
```

<br>

## 📁 폴더 구조

```
.
├── frontend            # React 앱 (팀 FE 저장소)
│   └── src
│       ├── components  # 헤더, 푸터, 카드·목록 아이템, 필터, 모집 공고 상세 컴포넌트
│       ├── data        # 동아리 데이터(club.json), 목업 데이터(mockData.js)
│       ├── img         # 아이콘, 동아리·예시 이미지
│       ├── lib         # API 주소 설정(api.js), 색상 팔레트
│       ├── pages       # 라우트별 화면
│       └── styles      # 화면별 CSS, styled-components 스타일
├── backend             # Django REST Framework API (팀원 작업, 원본 저장소를 서브모듈로 연결)
│   ├── users           # 회원가입·로그인·프로필
│   ├── clubs           # 동아리·좋아요·부원
│   ├── recruit         # 모집 공고·스크랩·지원
│   ├── news            # 활동 소식
│   └── project         # 설정, URL
└── docs                # 정리 기록, 화면 캡처
```

<br>

## 🧹 저장소 통합 과정

팀 저장소의 프론트엔드 코드는 여러 브랜치(`FE`, `newFE`, `FE_minju`, `FE_API`, `FE_jh`)로 분산되어 있었다. 최종 브랜치 `FE_jh`를 기준으로 누락된 `FE_API`의 마지막 커밋(동아리 소개 등록 API)을 병합하고, 데모용 데이터로 대체되어 있던 활동 소식·모집 공고 화면을 API에 다시 연결하였다. 백엔드는 원본 저장소를 서브모듈로 연결하고, 회원가입·로그인·조회 API의 정상 응답을 로컬 환경에서 확인하였다. 세부 변경 내용은 [docs/MERGE_NOTES.md](docs/MERGE_NOTES.md)에 기술하였다.

<br>

<div align="center">

**원본 저장소** · [Frontend (DS-Explorer)](https://github.com/likelion-DS-Explorer/DS-Explorer) · [Backend (back-repo)](https://github.com/likelion-DS-Explorer/back-repo)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:F5762B,100:FFB547&height=100&section=footer" />

</div>
