// README용 화면 캡처 스크립트
//
// (frontend 폴더에서 실행)
// 1) 목업 모드로 개발 서버 실행:   REACT_APP_USE_MOCK=true npm start
// 2) 다른 터미널에서:             npm install --no-save playwright && npx playwright install chromium
//                                  node scripts/capture-screens.mjs
// 결과: 저장소 루트의 docs/screenshots/*.png (README가 이 파일들을 참조합니다)
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = fileURLToPath(new URL("../../docs/screenshots/", import.meta.url)); // 저장소 루트의 docs/screenshots

// [파일 이름, 경로, 로그인 상태로 볼지]
const SCREENS = [
  ["home", "/", false],
  ["login", "/users/login/", false],
  ["register", "/users/register/", false],
  ["clubs", "/clubs", true],
  ["club-detail", "/clubs/detail", true],
  ["recruit", "/recruit/", true],
  ["recruit-detail", "/recruit/1/", true],
  ["news", "/news", true],
  ["news-detail", "/news/1/", true],
  ["profile", "/users/profile/20230001/", true],
  ["profile-edit", "/users/profile/20230001/profileEdit", true],
  ["recruitment", "/recruit/recruitment", true],
];

// 화면 캡처용 가짜 로그인 정보 (실제 계정 아님)
const DEMO_USER = { name: "김덕성", student_id: "20230001", major: "컴퓨터공학전공" };

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
for (const [name, path, loggedIn] of SCREENS) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "ko-KR" });
  await context.addInitScript(
    ([on, user]) => {
      if (on) {
        localStorage.setItem("token", "demo");
        localStorage.setItem("userData", JSON.stringify(user));
      } else {
        localStorage.clear();
      }
    },
    [loggedIn, DEMO_USER]
  );
  const page = await context.newPage();
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}${name}.png` });
  console.log("saved", `${OUT}${name}.png`);
  await context.close();
}
await browser.close();
