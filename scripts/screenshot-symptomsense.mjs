import pkg from '/Users/prolifiqmezie/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.js';
const { chromium } = pkg;
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '../public/symptomsense');

const shot = async (page, name) => {
  await page.waitForTimeout(650);
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: false });
  console.log(`✓ ${name}.png`);
};

// Click the icon-only FAB in the bottom nav
const clickFAB = (page) =>
  page.evaluate(() => {
    const nav = document.querySelector('.fixed.bottom-0');
    const btns = nav ? Array.from(nav.querySelectorAll('button')) : [];
    const fab = btns.find(b => !(b.textContent || '').trim());
    if (fab) { fab.click(); return true; }
    return false;
  });

// Click the custom checkbox div
const clickCheckbox = (page, last = false) =>
  page.evaluate((last) => {
    const divs = Array.from(document.querySelectorAll('div[class*="rounded-md border-2"]'));
    const target = last ? divs[divs.length - 1] : divs[0];
    if (target) { target.click(); return true; }
    return false;
  }, last);

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 390, height: 844 });

  // ── 1. Sign Up ─────────────────────────────────────────────────────────────
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState('networkidle');
  await shot(page, 'auth-signup');

  await page.fill('input[placeholder*="Alex Johnson"]', 'Alex Johnson');
  await page.fill('input[type="email"]', 'alex@example.com');
  await page.fill('input[type="password"]', 'Password123!');
  await shot(page, 'auth-signup-filled');

  await clickCheckbox(page, false);
  await page.waitForTimeout(300);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(1800); // 1200ms loading + buffer

  // ── 2. Verify Email ────────────────────────────────────────────────────────
  await shot(page, 'auth-verify');

  // Fill 5 digits manually (6th triggers auto-submit)
  const otpInputs = page.locator('input[maxlength="1"]');
  for (let i = 0; i < 5; i++) {
    await otpInputs.nth(i).click();
    await otpInputs.nth(i).fill(String(i + 1));
    await page.waitForTimeout(80);
  }
  await shot(page, 'auth-verify-filled');

  // 6th digit triggers auto-verify
  await otpInputs.nth(5).click();
  await otpInputs.nth(5).fill('6');
  await page.waitForTimeout(1800); // 1000ms setTimeout + buffer

  // ── 3. Dashboard ───────────────────────────────────────────────────────────
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot(page, 'dashboard');
  await page.evaluate(() => window.scrollTo(0, 420));
  await shot(page, 'dashboard-tips');
  await page.evaluate(() => window.scrollTo(0, 0));

  // ── 4. Step 1: Symptom Input ───────────────────────────────────────────────
  await page.locator('button').filter({ hasText: 'Start symptom check' }).first().click();
  await page.waitForTimeout(800);
  await shot(page, 'input');

  await page.fill('textarea', "I've had a persistent headache since yesterday morning with sensitivity to light and a mild fever. I feel quite tired and my neck feels a bit stiff.");
  await page.waitForTimeout(300);
  await shot(page, 'input-filled');

  for (const sym of ['Headache', 'Fever', 'Fatigue']) {
    await page.locator('button').filter({ hasText: sym }).first().click().catch(() => {});
    await page.waitForTimeout(200);
  }
  await shot(page, 'input-symptoms');
  await page.evaluate(() => window.scrollTo(0, 500));
  await shot(page, 'input-severity');
  await page.evaluate(() => window.scrollTo(0, 0));

  await page.locator('button').filter({ hasText: 'Continue' }).first().click();
  await page.waitForTimeout(800);

  // ── 5. Step 2: Context ─────────────────────────────────────────────────────
  await shot(page, 'context');
  await page.locator('button').filter({ hasText: 'Diabetes' }).first().click().catch(() => {});
  await page.waitForTimeout(200);
  await clickCheckbox(page, true); // consent
  await page.waitForTimeout(300);
  await shot(page, 'context-filled');

  await page.locator('button').filter({ hasText: 'Analyse my symptoms' }).first().click();
  await page.waitForTimeout(500);

  // ── 6. Loading ─────────────────────────────────────────────────────────────
  await shot(page, 'loading');
  await page.waitForTimeout(3800);

  // ── 7. Results ─────────────────────────────────────────────────────────────
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot(page, 'results');
  await page.evaluate(() => window.scrollTo(0, 380));
  await shot(page, 'results-conditions');
  await page.evaluate(() => window.scrollTo(0, 780));
  await shot(page, 'results-actions');
  await page.evaluate(() => window.scrollTo(0, 1200));
  await shot(page, 'results-warnings');
  await page.evaluate(() => window.scrollTo(0, 0));

  // ── 8. History ─────────────────────────────────────────────────────────────
  await page.locator('button').filter({ hasText: 'History' }).first().click();
  await page.waitForTimeout(700);
  await shot(page, 'history');

  // ── 9. Profile ─────────────────────────────────────────────────────────────
  await page.locator('button').filter({ hasText: 'Profile' }).first().click();
  await page.waitForTimeout(700);
  await shot(page, 'profile');
  await page.evaluate(() => window.scrollTo(0, 400));
  await shot(page, 'profile-settings');
  await page.evaluate(() => window.scrollTo(0, 0));

  // ── 10. Emergency scenario ─────────────────────────────────────────────────
  await page.locator('button').filter({ hasText: 'Home' }).first().click();
  await page.waitForTimeout(600);
  await clickFAB(page);
  await page.waitForTimeout(800);

  await page.fill('textarea', 'I have severe chest pain radiating to my left arm and I feel very dizzy and sweaty.');
  await page.waitForTimeout(200);
  for (const sym of ['Chest pain', 'Dizziness']) {
    await page.locator('button').filter({ hasText: sym }).first().click().catch(() => {});
    await page.waitForTimeout(200);
  }
  await page.locator('button').filter({ hasText: 'Continue' }).first().click();
  await page.waitForTimeout(600);
  await clickCheckbox(page, true);
  await page.waitForTimeout(300);
  await page.locator('button').filter({ hasText: 'Analyse my symptoms' }).first().click();
  await page.waitForTimeout(500);
  await shot(page, 'loading-emergency');
  await page.waitForTimeout(3800);
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot(page, 'results-emergency');

  // ── 11. Cover — dashboard with history ────────────────────────────────────
  await page.locator('button').filter({ hasText: 'Home' }).first().click();
  await page.waitForTimeout(700);
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot(page, 'cover');

  await browser.close();
  console.log('\n✅ All screenshots saved to public/symptomsense/');
})();
