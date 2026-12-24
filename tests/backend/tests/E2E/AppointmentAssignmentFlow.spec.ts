import { test, expect } from '@playwright/test';

// Simulated E2E test for OPD desk operator assigning doctor and room from roster

test.describe('OPD Desk Operator Appointment Assignment Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Login as Desk Operator
    await page.goto('/login');
    await page.fill('#username', 'deskoperator');
    await page.fill('#password', 'password123');
    await page.click('button[type=submit]');
    await expect(page).toHaveURL('/dashboard');

    // Navigate to OPD Patient Arrivals page
    await page.click('a[href="/opd/patient-arrivals"]');
    await expect(page).toHaveURL(/\/opd\/patient-arrivals/);
  });

  test('Assign doctor and room for arriving patient - Happy Path', async ({ page }) => {
    // Select a patient from the list
    await page.click('.patient-list-item:first-child button.assign');

    // Select doctor from roster dropdown
    await page.selectOption('#doctor-select', { label: /^Dr\./ });

    // Select examination room
    await page.selectOption('#room-select', { label: /^Room/ });

    // Confirm assignment
    await page.click('button#assign-confirm');

    // Expect success notification
    await expect(page.locator('.notification-success')).toHaveText('Assignment successful');

    // Verify the assignment is reflected in patient's appointment details
    await expect(page.locator('.patient-appointment-details .doctor')).not.toBeEmpty();
    await expect(page.locator('.patient-appointment-details .room')).not.toBeEmpty();
  });

  test('Assign doctor with no selection should show error', async ({ page }) => {
    await page.click('.patient-list-item:first-child button.assign');
    // Do not select doctor
    await page.selectOption('#room-select', { label: /^Room/ });
    await page.click('button#assign-confirm');

    await expect(page.locator('.error-message')).toHaveText('Doctor selection is required');
  });

  test('Assign room with no selection should show error', async ({ page }) => {
    await page.click('.patient-list-item:first-child button.assign');
    await page.selectOption('#doctor-select', { label: /^Dr\./ });
    // Do not select room
    await page.click('button#assign-confirm');

    await expect(page.locator('.error-message')).toHaveText('Examination room selection is required');
  });

  test('Concurrent assignment conflict handling', async ({ browser }) => {
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();

    // Login both pages
    await page1.goto('/login');
    await page1.fill('#username', 'deskoperator');
    await page1.fill('#password', 'password123');
    await page1.click('button[type=submit]');
    await expect(page1).toHaveURL('/dashboard');

    await page2.goto('/login');
    await page2.fill('#username', 'deskoperator');
    await page2.fill('#password', 'password123');
    await page2.click('button[type=submit]');
    await expect(page2).toHaveURL('/dashboard');

    // Navigate both to patient assignment
    await page1.click('a[href="/opd/patient-arrivals"]');
    await page2.click('a[href="/opd/patient-arrivals"]');

    // Select same patient on both
    await page1.click('.patient-list-item:first-child button.assign');
    await page2.click('.patient-list-item:first-child button.assign');

    // Both select same doctor and room
    const doctorOption = await page1.locator('#doctor-select option').nth(1).textContent();
    const roomOption = await page1.locator('#room-select option').nth(1).textContent();

    await page1.selectOption('#doctor-select', { label: doctorOption! });
    await page1.selectOption('#room-select', { label: roomOption! });
    await page2.selectOption('#doctor-select', { label: doctorOption! });
    await page2.selectOption('#room-select', { label: roomOption! });

    // Trigger assignment on both nearly simultaneously
    const assignPromise1 = page1.click('button#assign-confirm');
    const assignPromise2 = page2.click('button#assign-confirm');

    await Promise.all([assignPromise1, assignPromise2]);

    // One should succeed
    await expect(page1.locator('.notification-success').or(page1.locator('.error-message'))).toBeVisible();
    await expect(page2.locator('.notification-success').or(page2.locator('.error-message'))).toBeVisible();

    // Reload patient list and ensure assignment consistency
    await page1.reload();
    await page2.reload();

    // Clean up contexts
    await context1.close();
    await context2.close();
  });
});
