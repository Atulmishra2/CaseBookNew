import { test, expect } from 'playwright/test';

const viewports = [
  { name: 'mobile-412x915', width: 412, height: 915, isMobile: true },
  { name: 'mobile-392x872', width: 392, height: 872, isMobile: true },
  { name: 'desktop-1280x800', width: 1280, height: 800, isMobile: false },
];

test.describe('Todo tab modals responsive & lifecycle verification', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('/index.html', { waitUntil: 'load' });

    await page.evaluate(async () => {
      if (typeof window.createAdminSession === 'function') {
        window.createAdminSession('admin', false);
      }
      if (typeof window.showTab === 'function') {
        await window.showTab('todo');
      }
      document.getElementById('appSkeletonOverlay')?.remove();
      window.caseTasks = [
        {
          id: 'test-task-1',
          caseNo: 'CS/101/2026',
          caseName: 'State vs. Demo',
          court: 'District Court',
          taskTitle: 'File Written Statement',
          deadlineDate: '2026-12-10',
          priority: 'high',
          completed: false,
          workflowType: 'standard',
        },
      ];
      if (typeof window.renderCaseTasks === 'function') {
        window.renderCaseTasks();
      }
    });

    await expect(page.locator('#todo .todo-master-head')).toBeVisible({ timeout: 15000 });
    await page.locator('#appSkeletonOverlay').waitFor({ state: 'detached', timeout: 15000 }).catch(() => {});
  });

  for (const vp of viewports) {
    test(`${vp.name}: Create, Details, and Reminder modals meet touch-target, Escape, and overflow rules`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(200);

      if (vp.isMobile) {
        await expect(page.locator('#todo .todo-checkbox-wrapper').first()).toBeVisible({ timeout: 10000 });
        const cardMetrics = await page.evaluate(() => {
          const cb = document.querySelector('#todo .todo-checkbox-wrapper').getBoundingClientRect();
          const content = document.querySelector('#todo .todo-item-content').getBoundingClientRect();
          const actions = document.querySelector('#todo .todo-item-actions').getBoundingClientRect();
          return {
            cbRight: cb.right,
            cbHeight: cb.height,
            cbWidth: cb.width,
            contentLeft: content.left,
            contentBottom: content.bottom,
            actionsTop: actions.top,
          };
        });
        expect(cardMetrics.cbWidth).toBeGreaterThanOrEqual(44);
        expect(cardMetrics.cbHeight).toBeGreaterThanOrEqual(44);
        expect(cardMetrics.cbRight).toBeLessThanOrEqual(cardMetrics.contentLeft + 1);
        expect(cardMetrics.actionsTop).toBeGreaterThanOrEqual(cardMetrics.contentBottom - 1);
      }

      // 1. New Task Modal
      await page.evaluate(() => window.openTodoTaskModal());
      await expect(page.locator('#todoTaskCreateModal')).toBeVisible();
      await page.waitForTimeout(250);
      await expect(page.locator('body')).toHaveClass(/todo-task-modal-open/);

      if (vp.isMobile) {
        const createMetrics = await page.evaluate(() => {
          const closeRect = document.querySelector('#todoTaskCreateModalCloseBtn').getBoundingClientRect();
          const cancelRect = document.querySelector('#todoTaskCreateModalCancelBtn').getBoundingClientRect();
          const saveRect = document.querySelector('#saveTodoBtn').getBoundingClientRect();
          return {
            closeH: closeRect.height,
            closeW: closeRect.width,
            cancelH: cancelRect.height,
            saveH: saveRect.height,
            overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
          };
        });
        expect(createMetrics.closeW).toBeGreaterThanOrEqual(44);
        expect(createMetrics.closeH).toBeGreaterThanOrEqual(44);
        expect(createMetrics.cancelH).toBeGreaterThanOrEqual(44);
        expect(createMetrics.saveH).toBeGreaterThanOrEqual(44);
        expect(createMetrics.overflow).toBe(false);
      }

      await page.keyboard.press('Escape');
      await expect(page.locator('#todoTaskCreateModal')).toBeHidden();
      await expect(page.locator('body')).not.toHaveClass(/todo-task-modal-open/);

      // 2. Task Details Modal
      await page.evaluate(() => window.openTaskDetailsModal('test-task-1'));
      await expect(page.locator('#taskDetailsModal')).toBeVisible();
      await page.waitForTimeout(250);
      await expect(page.locator('#taskDetailsModalFooter .primary-btn')).toBeVisible();
      await expect(page.locator('#taskDetailsModalFooter .secondary-btn')).toHaveCount(3);

      if (vp.isMobile) {
        const detailButtons = await page.evaluate(() =>
          Array.from(document.querySelectorAll('#taskDetailsModalFooter button, #taskDetailsModal .modal-close-btn')).map(
            (btn) => btn.getBoundingClientRect().height
          )
        );
        for (const h of detailButtons) {
          expect(h).toBeGreaterThanOrEqual(44);
        }
      }

      await page.keyboard.press('Escape');
      await expect(page.locator('#taskDetailsModal')).toBeHidden();
      await expect(page.locator('body')).not.toHaveClass(/todo-task-modal-open/);

      // 3. Reminder Modal
      await page.evaluate(() => window.openTaskReminderModal('test-task-1'));
      await expect(page.locator('#todoReminderModal')).toBeVisible();
      await page.waitForTimeout(250);

      if (vp.isMobile) {
        const remButtons = await page.evaluate(() =>
          Array.from(document.querySelectorAll('#todoReminderModal .modal-footer button:not([style*="display: none"]), #todoReminderModal .modal-close-btn')).map(
            (btn) => btn.getBoundingClientRect().height
          )
        );
        for (const h of remButtons) {
          expect(h).toBeGreaterThanOrEqual(44);
        }
      }

      await page.keyboard.press('Escape');
      await expect(page.locator('#todoReminderModal')).toBeHidden();
      await expect(page.locator('body')).not.toHaveClass(/todo-task-modal-open/);

      // 4. Nested flow: Task Details -> Alert -> Reminder Modal (must stack ABOVE Task Details) -> Save -> Refresh
      await page.evaluate(() => window.openTaskDetailsModal('test-task-1'));
      await expect(page.locator('#taskDetailsModal')).toBeVisible();
      await page.locator('#taskDetailsModalFooter button', { hasText: /Alert/i }).click();
      await expect(page.locator('#todoReminderModal')).toBeVisible();
      await page.waitForTimeout(200);

      const stackingCheck = await page.evaluate(() => {
        const details = document.getElementById('taskDetailsModal');
        const reminder = document.getElementById('todoReminderModal');
        const create = document.getElementById('todoTaskCreateModal');
        const container = document.getElementById('caseModalsContainer');
        const remBox = reminder.querySelector('.modal-card').getBoundingClientRect();
        const topEl = document.elementFromPoint(remBox.left + remBox.width / 2, remBox.top + 20);
        return {
          allMountedInContainer:
            create?.parentElement === container &&
            details?.parentElement === container &&
            reminder?.parentElement === container,
          remZ: Number(getComputedStyle(reminder).zIndex),
          detZ: Number(getComputedStyle(details).zIndex),
          topHitInsideReminder: Boolean(topEl && reminder.contains(topEl)),
        };
      });
      expect(stackingCheck.allMountedInContainer).toBe(true);
      expect(stackingCheck.remZ).toBeGreaterThan(stackingCheck.detZ);
      expect(stackingCheck.topHitInsideReminder).toBe(true);

      await page.locator('#todoReminderModal .modal-footer .primary-btn').click();
      await expect(page.locator('#todoReminderModal')).toBeHidden();
      await expect(page.locator('#taskDetailsModal')).toBeVisible();
      await expect(page.locator('#taskDetailsModalFooter button', { hasText: /Edit Alert/i })).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#taskDetailsModal')).toBeHidden();

      // 5. Create Task submit closes modal and renders new task
      await page.locator('#openTodoTaskModalBtn').click();
      await expect(page.locator('#todoTaskCreateModal')).toBeVisible();
      await page.locator('#todoCaseSelectTrigger').click();
      await page.locator('#todoCaseOptionsList .todo-general-option').click();
      await page.fill('#todoTitle', 'Verify Modal Submit Close');
      await page.fill('#todoDeadline', '2026-12-20');
      await page.locator('#saveTodoBtn').click();
      await expect(page.locator('#todoTaskCreateModal')).toBeHidden();
      await expect(page.locator('body')).not.toHaveClass(/todo-task-modal-open/);
      await expect(page.locator('#todoListContainer')).toContainText('Verify Modal Submit Close');
    });
  }
});
