import { test, expect } from '@playwright/test';

// Baseline behaviour that predates the factory. Change tests go in tests/<change-id>.spec.ts, one test per
// spec scenario, tagged @<change-id>/<scenario-slug> (the "#### Scenario:" title in kebab-case).
test.describe('Checkout', { tag: '@baseline' }, () => {
  test('shows the cart total', { tag: '@baseline/checkout-shows-the-cart-total' }, async ({ page }) => {
    await page.goto('/checkout?cart=seed-cart-1');
    await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
    await expect(page.getByTestId('total')).toHaveText('$100.00');
  });

  test('an unknown cart is not found', { tag: '@baseline/unknown-cart' }, async ({ page }) => {
    const res = await page.goto('/checkout?cart=nope');
    expect(res?.status()).toBe(404);
  });
});
