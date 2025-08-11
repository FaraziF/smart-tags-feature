const { test, expect } = require('@playwright/test');

test.describe('Smart Tag Suggester - End-to-End Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the Smart Tag Suggester website before each test
    await page.goto('https://smart-tag-suggester.vercel.app/');
    
    // Wait for the page to load completely
    await page.waitForLoadState('networkidle');
    
    // Verify the page title and main elements are present
    await expect(page).toHaveTitle('Smart Tag Suggester - Test Page');
    await expect(page.getByRole('heading', { name: 'Smart Tag Feature - Test Page' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Enter your post content below:' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Suggest Tags' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Suggested Tags:' })).toBeVisible();
  });

  test('Test Case 1: Detects WordPress-related tags', async ({ page }) => {
    // Test input: "I love working with WordPress themes lately."
    const testInput = 'I love working with WordPress themes lately.';
    
    // Enter the test content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(testInput);
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify WordPress-related tags are suggested
    await expect(page.locator('text=WordPress')).toBeVisible();
    await expect(page.locator('text=Themes')).toBeVisible();
    await expect(page.locator('text=Plugins')).toBeVisible();
    
    // Verify no marketing tags are present
    await expect(page.locator('text=Marketing')).not.toBeVisible();
    await expect(page.locator('text=SEO')).not.toBeVisible();
    await expect(page.locator('text=Content')).not.toBeVisible();
  });

  test('Test Case 2: Detects marketing-related tags', async ({ page }) => {
    // Test input: "Our marketing strategies boosted traffic."
    const testInput = 'Our marketing strategies boosted traffic.';
    
    // Enter the test content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(testInput);
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify marketing-related tags are suggested
    await expect(page.locator('text=Marketing')).toBeVisible();
    await expect(page.locator('text=SEO')).toBeVisible();
    await expect(page.locator('text=Content')).toBeVisible();
    
    // Verify no WordPress tags are present
    await expect(page.locator('text=WordPress')).not.toBeVisible();
    await expect(page.locator('text=Themes')).not.toBeVisible();
    await expect(page.locator('text=Plugins')).not.toBeVisible();
  });

  test('Test Case 3: Detects both WordPress and marketing tags together', async ({ page }) => {
    // Test input: "WordPress is great and marketing is key."
    const testInput = 'WordPress is great and marketing is key.';
    
    // Enter the test content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(testInput);
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify both WordPress and marketing tags are suggested
    await expect(page.locator('text=WordPress')).toBeVisible();
    await expect(page.locator('text=Themes')).toBeVisible();
    await expect(page.locator('text=Plugins')).toBeVisible();
    await expect(page.locator('text=Marketing')).toBeVisible();
    await expect(page.locator('text=SEO')).toBeVisible();
    await expect(page.locator('text=Content')).toBeVisible();
  });

  test('Test Case 4: Handles empty input', async ({ page }) => {
    // Test input: empty string
    const testInput = '';
    
    // Clear the textarea (ensure it's empty)
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).clear();
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify the appropriate message for empty input
    await expect(page.locator('text=Input is empty. Please type something.')).toBeVisible();
    
    // Verify no tags are displayed
    await expect(page.locator('text=WordPress')).not.toBeVisible();
    await expect(page.locator('text=Themes')).not.toBeVisible();
    await expect(page.locator('text=Plugins')).not.toBeVisible();
    await expect(page.locator('text=Marketing')).not.toBeVisible();
    await expect(page.locator('text=SEO')).not.toBeVisible();
    await expect(page.locator('text=Content')).not.toBeVisible();
  });

  test('Test Case 5: Handles irrelevant content (no keywords found)', async ({ page }) => {
    // Test input: "We write applications in Python and JavaScript."
    const testInput = 'We write applications in Python and JavaScript.';
    
    // Enter the test content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(testInput);
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify the appropriate message for no keywords found
    await expect(page.locator('text=No specific tags found for your content.')).toBeVisible();
    
    // Verify no tags are displayed
    await expect(page.locator('text=WordPress')).not.toBeVisible();
    await expect(page.locator('text=Themes')).not.toBeVisible();
    await expect(page.locator('text=Plugins')).not.toBeVisible();
    await expect(page.locator('text=Marketing')).not.toBeVisible();
    await expect(page.locator('text=SEO')).not.toBeVisible();
    await expect(page.locator('text=Content')).not.toBeVisible();
  });

  test('Test Case 6: Case-insensitive keyword matching', async ({ page }) => {
    // Test input: "WORDPRESS helps you win." (uppercase)
    const testInput = 'WORDPRESS helps you win.';
    
    // Enter the test content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(testInput);
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify WordPress-related tags are suggested despite uppercase input
    await expect(page.locator('text=WordPress')).toBeVisible();
    await expect(page.locator('text=Themes')).toBeVisible();
    await expect(page.locator('text=Plugins')).toBeVisible();
    
    // Test with mixed case: "MaRkEtInG strategies"
    const mixedCaseInput = 'MaRkEtInG strategies';
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(mixedCaseInput);
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify marketing-related tags are suggested despite mixed case
    await expect(page.locator('text=Marketing')).toBeVisible();
    await expect(page.locator('text=SEO')).toBeVisible();
    await expect(page.locator('text=Content')).toBeVisible();
  });

  test('Test Case 7: Handles punctuation and special characters', async ({ page }) => {
    // Test input: "He said: 'wordpress-plugins.'"
    const testInput = "He said: 'wordpress-plugins.'";
    
    // Enter the test content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(testInput);
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify WordPress-related tags are suggested despite punctuation and special characters
    await expect(page.locator('text=WordPress')).toBeVisible();
    await expect(page.locator('text=Themes')).toBeVisible();
    await expect(page.locator('text=Plugins')).toBeVisible();
    
    // Test with marketing content and special characters: "Marketing: SEO & Content!"
    const specialCharInput = 'Marketing: SEO & Content!';
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(specialCharInput);
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify marketing-related tags are suggested despite special characters
    await expect(page.locator('text=Marketing')).toBeVisible();
    await expect(page.locator('text=SEO')).toBeVisible();
    await expect(page.locator('text=Content')).toBeVisible();
  });

  test('Integration Test: Multiple interactions and state persistence', async ({ page }) => {
    // Test that the system can handle multiple interactions correctly
    
    // First interaction: WordPress content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill('WordPress development');
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    await expect(page.locator('text=WordPress')).toBeVisible();
    await expect(page.locator('text=Themes')).toBeVisible();
    await expect(page.locator('text=Plugins')).toBeVisible();
    
    // Second interaction: Marketing content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill('Digital marketing campaign');
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    await expect(page.locator('text=Marketing')).toBeVisible();
    await expect(page.locator('text=SEO')).toBeVisible();
    await expect(page.locator('text=Content')).toBeVisible();
    
    // Third interaction: Empty content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).clear();
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    await expect(page.locator('text=Input is empty. Please type something.')).toBeVisible();
    
    // Fourth interaction: Both keywords
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill('WordPress marketing solutions');
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    await expect(page.locator('text=WordPress')).toBeVisible();
    await expect(page.locator('text=Themes')).toBeVisible();
    await expect(page.locator('text=Plugins')).toBeVisible();
    await expect(page.locator('text=Marketing')).toBeVisible();
    await expect(page.locator('text=SEO')).toBeVisible();
    await expect(page.locator('text=Content')).toBeVisible();
  });
});
