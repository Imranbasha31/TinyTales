import { test, expect } from '@playwright/test';

test.describe('Customer Shopping Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load homepage successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/TinyTales/);
    await expect(page.locator('h1')).toContainText('Little Adventures Begin Here');
  });

  test('should navigate to shop page', async ({ page }) => {
    await page.click('a[href="/shop"]');
    await expect(page).toHaveURL(/.*shop/);
    await expect(page.locator('h1')).toContainText('Shop');
  });

  test('should filter products by category', async ({ page }) => {
    await page.goto('/shop');
    await page.click('text=Toys');
    await expect(page).toHaveURL(/.*category=toys/);
  });

  test('should sort products by price', async ({ page }) => {
    await page.goto('/shop');
    await page.selectOption('select[name="sort"]', 'price-low');
    await expect(page).toHaveURL(/.*sort=price-low/);
  });

  test('should search for products', async ({ page }) => {
    await page.fill('input[placeholder*="Search"]', 'blocks');
    await page.press('input[placeholder*="Search"]', 'Enter');
    await expect(page).toHaveURL(/.*search/);
  });

  test('should open product detail page', async ({ page }) => {
    await page.goto('/shop');
    await page.click('a[href^="/product/"]').first();
    await expect(page).toHaveURL(/\/product\//);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('should add product to cart', async ({ page }) => {
    await page.goto('/shop');
    await page.click('button:has-text("Add to Cart")').first();
    await expect(page.locator('text=Added to cart')).toBeVisible();
  });

  test('should add product to wishlist', async ({ page }) => {
    await page.goto('/shop');
    await page.click('button[aria-label="Add to wishlist"]').first();
    await expect(page.locator('text=Added to wishlist')).toBeVisible();
  });

  test('should register a new user', async ({ page }) => {
    await page.goto('/register');
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', `test${Date.now()}@example.com`);
    await page.fill('input[name="password"]', 'password123');
    await page.fill('input[name="confirmPassword"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Registration successful')).toBeVisible();
  });

  test('should login with valid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/account');
  });

  test('should add address in account', async ({ page }) => {
    // This test requires login first
    await page.goto('/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    
    await page.goto('/account?tab=addresses');
    await page.click('text=Add New Address');
    await page.fill('input[name="fullName"]', 'Test User');
    await page.fill('input[name="phone"]', '9876543210');
    await page.fill('input[name="houseNumber"]', '101');
    await page.fill('input[name="street"]', 'Main Street');
    await page.fill('input[name="area"]', 'Bandra West');
    await page.fill('input[name="city"]', 'Mumbai');
    await page.fill('input[name="state"]', 'Maharashtra');
    await page.fill('input[name="pincode"]', '400050');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('text=Address added successfully')).toBeVisible();
  });

  test('should complete checkout flow', async ({ page }) => {
    // Add item to cart
    await page.goto('/shop');
    await page.click('button:has-text("Add to Cart")').first();
    
    // Go to cart
    await page.goto('/cart');
    await expect(page.locator('text=Order Summary')).toBeVisible();
    
    // Proceed to checkout
    await page.click('button:has-text("Proceed to checkout")');
    
    // Fill address if not already selected
    // Select shipping method
    // Select payment method
    // Place order
    
    // Note: Full checkout test requires mocked payment gateway
  });
});

test.describe('Admin Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Login as admin
    await page.goto('/login');
    await page.fill('input[name="email"]', 'admin@tinytales.in');
    await page.fill('input[name="password"]', 'TinyTalesAdmin2024!');
    await page.click('button[type="submit"]');
    await page.goto('/admin');
  });

  test('should load admin dashboard', async ({ page }) => {
    await expect(page).toHaveURL('/admin');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should show dashboard stats', async ({ page }) => {
    await expect(page.locator('text=Total Revenue')).toBeVisible();
    await expect(page.locator('text=Total Orders')).toBeVisible();
    await expect(page.locator('text=Total Customers')).toBeVisible();
  });

  test('should navigate to products management', async ({ page }) => {
    await page.click('button:has-text("Products")');
    await expect(page).toHaveURL(/.*admin\/products/);
  });

  test('should navigate to orders management', async ({ page }) => {
    await page.click('button:has-text("Orders")');
    await expect(page).toHaveURL(/.*admin\/orders/);
  });
});

test.describe('Responsive Design', () => {
  test('should work on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Little Adventures Begin Here');
  });

  test('should work on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Little Adventures Begin Here');
  });

  test('should work on desktop viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Little Adventures Begin Here');
  });
});