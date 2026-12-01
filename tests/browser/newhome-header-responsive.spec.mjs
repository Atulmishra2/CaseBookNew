import { test, expect } from 'playwright/test';

const mobileViewports = [
  { name: 'mobile-412x915', width: 412, height: 915 },
  { name: 'mobile-392x872', width: 392, height: 872 },
  { name: 'mobile-375x812', width: 375, height: 812 },
  { name: 'mobile-915x412', width: 915, height: 412 },
];

const desktopViewports = [
  { name: 'desktop-1280x800', width: 1280, height: 800 },
  { name: 'desktop-1440x900', width: 1440, height: 900 },
];

test.describe('NewHome Today\'s Schedule header responsive layout', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('/index.html', { waitUntil: 'domcontentloaded' });

    await page.evaluate(async () => {
      if (typeof window.createAdminSession === 'function') {
        window.createAdminSession('admin', false);
      }
      if (typeof window.showTab === 'function') {
        await window.showTab('newhome');
      }
    });

    await expect(page.locator('#newhome .newhome-timeline-card .newhome-card-header')).toBeVisible({ timeout: 15000 });
    await page.locator('#appSkeletonOverlay').waitFor({ state: 'detached', timeout: 15000 }).catch(() => {});
  });

  for (const vp of mobileViewports) {
    test(`${vp.name} has no pill collision, no caption truncation, >=44px refresh button, and zero overflow`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(300);

      const metrics = await page.evaluate(() => {
        const header = document.querySelector('#newhome .newhome-timeline-card .newhome-card-header');
        const title = header.querySelector('.newhome-card-title');
        const liveChip = header.querySelector('.newhome-live-chip');
        const caption = header.querySelector('.newhome-card-caption');
        const badge = header.querySelector('#newhomeTimelineBadge');
        const syncBtn = header.querySelector('#newhomeTimelineSyncBtn');

        const liveRect = liveChip.getBoundingClientRect();
        const badgeRect = badge.getBoundingClientRect();
        const btnRect = syncBtn.getBoundingClientRect();
        const titleRect = title.getBoundingClientRect();
        const captionStyle = getComputedStyle(caption);

        const rectsOverlap = !(
          liveRect.right <= badgeRect.left ||
          badgeRect.right <= liveRect.left ||
          liveRect.bottom <= badgeRect.top ||
          badgeRect.bottom <= liveRect.top
        );

        return {
          viewportWidth: window.innerWidth,
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          rectsOverlap,
          liveBottom: liveRect.bottom,
          badgeTop: badgeRect.top,
          btnWidth: btnRect.width,
          btnHeight: btnRect.height,
          titleWidth: titleRect.width,
          captionTextOverflow: captionStyle.textOverflow,
          captionScrollWidth: caption.scrollWidth,
          captionClientWidth: caption.clientWidth,
          captionRectWidth: caption.getBoundingClientRect().width,
        };
      });

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1);
      expect(metrics.rectsOverlap).toBe(false);
      if (vp.width <= 640) {
        expect(metrics.badgeTop).toBeGreaterThanOrEqual(metrics.liveBottom);
        expect(metrics.btnWidth).toBeGreaterThanOrEqual(44);
        expect(metrics.btnHeight).toBeGreaterThanOrEqual(44);
      }
      expect(metrics.captionTextOverflow).not.toBe('ellipsis');
      expect(metrics.captionScrollWidth).toBeLessThanOrEqual(Math.max(metrics.captionClientWidth, metrics.captionRectWidth) + 1);
    });
  }

  for (const vp of desktopViewports) {
    test(`${vp.name} preserves single-row desktop header layout`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(300);

      const metrics = await page.evaluate(() => {
        const header = document.querySelector('#newhome .newhome-timeline-card .newhome-card-header');
        const liveChip = header.querySelector('.newhome-live-chip');
        const badge = header.querySelector('#newhomeTimelineBadge');
        const headerStyle = getComputedStyle(header);

        const liveRect = liveChip.getBoundingClientRect();
        const badgeRect = badge.getBoundingClientRect();

        return {
          display: headerStyle.display,
          liveRight: liveRect.right,
          badgeLeft: badgeRect.left,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        };
      });

      expect(metrics.display).toBe('flex');
      expect(metrics.badgeLeft).toBeGreaterThan(metrics.liveRight);
      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1);
    });
  }
});
