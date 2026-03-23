import { test, expect } from '@playwright/test';

test.describe('Purchase Flow', () => {
  test('should allow a user to add a product to cart and proceed to checkout', async ({ page }) => {
    // 1. Visit homepage
    await page.goto('/');
    
    // 2. Click on a product (Ethiopian Yirgacheffe)
    await page.click('text=Ethiopian Yirgacheffe');
    await expect(page).toHaveURL(/products\/ethiopian-yirgacheffe/);
    
    // 3. Add to cart
    await page.click('button:has-text("ADD TO CART")');
    
    // 4. Open cart drawer (Header handles this automatically, but let's verify)
    await page.click('button[aria-label="Toggle menu"]'); // Open menu if on mobile
    await page.click('button:has(svg.lucide-shopping-cart)');
    
    // 5. Verify item in cart
    await expect(page.locator('text=Your Cart')).toBeVisible();
    await expect(page.locator('text=Ethiopian Yirgacheffe')).toBeVisible();
    
    // 6. Proceed to checkout
    await page.click('button:has-text("CHECKOUT")');
    await expect(page).toHaveURL(/checkout/);
    
    // 7. Fill out checkout form
    await page.fill('input[placeholder="First Name"]', 'John');
    await page.fill('input[placeholder="Last Name"]', 'Doe');
    await page.fill('input[placeholder="Address Line 1"]', '123 Coffee Lane');
    await page.fill('input[placeholder="City"]', 'Seattle');
    await page.fill('input[placeholder="State"]', 'WA');
    await page.fill('input[placeholder="Zip Code"]', '98101');
    await page.fill('input[placeholder="Email Address"]', 'john@example.com');
    await page.fill('input[placeholder="Phone Number"]', '555-0123');
    
    // 8. Place order
    await page.click('button:has-text("PLACE ORDER")');
    
    // 9. Verify success (In our mock it shows an alert)
    page.on('dialog', async dialog => {
      expect(dialog.message()).toContain('Order placed successfully');
      await dialog.accept();
    });
  });

  test('should show empty cart state', async ({ page }) => {
    await page.goto('/');
    await page.click('button:has(svg.lucide-shopping-cart)');
    await expect(page.locator('text=Your cart is currently empty.')).toBeVisible();
  });
});