import { test, expect } from 'playwright/test';

test.describe('Add Court Modal from Add Case Tab (#manage -> Add Case)', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('/index.html', { waitUntil: 'domcontentloaded' });

    await page.evaluate(() => {
      if (typeof window.createAdminSession === 'function') {
        window.createAdminSession('admin', false);
      }
    });

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof window.showTab === 'function', null, { timeout: 15000 });
    await page.locator('#appSkeletonOverlay').waitFor({ state: 'detached', timeout: 15000 }).catch(() => {});
    await page.waitForSelector('.tab.active', { timeout: 10000 }).catch(() => {});

    // Navigate directly to Add Case (which activates #manage -> Add Case) without ever visiting #courts
    await page.evaluate(async () => {
      await window.showTab('add');
    });
    await page.waitForSelector('#manage.tab.active #hubAdd_courtDropdown', { timeout: 10000 });
  });

  test('opens Add Court modal from Add Case and auto-selects newly added court on close (Civil & Family)', async ({ page }) => {
    const uniqueCivilCourt = `Test Civil Court ${Date.now()}`;
    const addCourtBtn = page.locator('#manage button.mini-court-btn[onclick*="hubAdd_court"]').first();
    await expect(addCourtBtn).toBeVisible();

    // 1. Click + Add Court button in Civil section
    await addCourtBtn.click();
    const modal = page.locator('#addCourtModal');
    await expect(modal).toBeVisible({ timeout: 10000 });

    // Verify we stayed on #manage tab (no tab switch to #courts)
    await expect(page.locator('#manage')).toHaveClass(/active/);

    // 2. Fill court name and save
    await page.fill('#courtInput', uniqueCivilCourt);
    await page.click('#saveCourtBtn');

    // Modal should close and #hubAdd_court + its custom dropdown trigger should have the newly added court selected
    await expect(modal).toBeHidden({ timeout: 10000 });
    await expect(page.locator('#hubAdd_court')).toHaveValue(uniqueCivilCourt);
    await expect(page.locator('#hubAdd_courtDropdown .custom-dropdown-trigger')).toContainText(uniqueCivilCourt);

    // 3. Switch to Family category and test defaultCadre + auto-select
    await page.evaluate(() => {
      const typeSelect = document.getElementById('caseHubTypeSelect');
      if (typeSelect) {
        typeSelect.value = 'family';
        if (typeof window.renderCaseHubAddForm === 'function') {
          window.renderCaseHubAddForm('family');
        }
      }
    });
    await page.waitForSelector('#manage button.mini-court-btn[onclick*="hubAdd_court"]', { state: 'visible', timeout: 5000 });
    await page.locator('#manage button.mini-court-btn[onclick*="hubAdd_court"]').first().click();
    await expect(modal).toBeVisible({ timeout: 10000 });

    // Cadre should default to Family Court
    await expect(page.locator('#courtCadreSelect')).toHaveValue('Family Court');

    const uniqueFamilyCourt = `Test Family Court ${Date.now()}`;
    await page.fill('#courtInput', uniqueFamilyCourt);
    await page.click('#saveCourtBtn');

    await expect(modal).toBeHidden({ timeout: 10000 });
    await expect(page.locator('#hubAdd_court')).toHaveValue(uniqueFamilyCourt);
    await expect(page.locator('#hubAdd_courtDropdown .custom-dropdown-trigger')).toContainText(uniqueFamilyCourt);
  });

  test('cancelling Add Court modal preserves existing dropdown selection and works on mobile dark mode', async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 915 });
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark');
    });

    const beforeVal = await page.locator('#hubAdd_court').inputValue();
    await page.locator('#manage button.mini-court-btn[onclick*="hubAdd_court"]').first().click();
    const modal = page.locator('#addCourtModal');
    await expect(modal).toBeVisible({ timeout: 10000 });

    // Zero horizontal overflow on mobile
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow).toBe(false);

    // Cancel via Cancel button
    await page.click('#addCourtModal .court-btn-cancel');
    await expect(modal).toBeHidden({ timeout: 5000 });
    await expect(page.locator('#hubAdd_court')).toHaveValue(beforeVal);
  });
});
