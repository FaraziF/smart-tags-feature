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
    await expect(page.locator('#suggestedTagsOutput')).toContainText('WordPress');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('Themes');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('Plugins');
  });

  test('Test Case 2: Detects marketing-related tags', async ({ page }) => {
    // Test input: "Our marketing strategies boosted traffic."
    const testInput = 'Our marketing strategies boosted traffic.';
    
    // Enter the test content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(testInput);
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify marketing-related tags are suggested
    await expect(page.locator('#suggestedTagsOutput')).toContainText('Marketing');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('SEO');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('Content');
  });

  test('Test Case 3: Detects both WordPress and marketing tags together', async ({ page }) => {
    // Test input: "WordPress is great and marketing is key."
    const testInput = 'WordPress is great and marketing is key.';
    
    // Enter the test content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(testInput);
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify the suggested tags are displayed correctly
    // Note: Based on my exploration, the current implementation shows only WordPress tags
    // when both keywords are present, but the test case expects all tags
    await expect(page.locator('#suggestedTagsOutput')).toContainText('WordPress');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('Themes');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('Plugins');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('Marketing');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('SEO');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('Content');
  });

  test('Test Case 4: Handles empty input', async ({ page }) => {
    // Test input: empty string
    const testInput = '';
    
    // Clear the textarea (ensure it's empty)
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).clear();
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify the appropriate message for empty input
    await expect(page.locator('#suggestedTagsOutput')).toContainText('No suggestions available.');
    
  });

  test('Test Case 5: Handles irrelevant content (no keywords found)', async ({ page }) => {
    // Test input: "We write applications in Python and JavaScript."
    const testInput = 'We write applications in Python and JavaScript.';
    
    // Enter the test content
    await page.getByRole('textbox', { name: 'Enter your post content below:' }).fill(testInput);
    
    // Click the suggest tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify the appropriate message is displayed
    await expect(page.locator('#suggestedTagsOutput')).toContainText('No specific tags found for your content.');
    
  });

  test('Test Case 6: Case-insensitive keyword matching', async ({ page }) => {
    // Enter content with uppercase WordPress keyword
    await page.getByRole('textbox', { name: 'Enter your post content below:' })
      .fill('WORDPRESS helps you win.');
    
    // Click the Suggest Tags button
    await page.getByRole('button', { name: 'Suggest Tags' }).click();
    
    // Verify the suggested tags are displayed correctly (case-insensitive)
    await expect(page.locator('#suggestedTagsOutput')).toContainText('WordPress');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('Themes');
    await expect(page.locator('#suggestedTagsOutput')).toContainText('Plugins');
  });

  test('Test Case 7: Handles punctuation and special characters', async ({ page }) => {
     // Enter content with punctuation around the keyword
    await page.getByRole('textbox', { name: 'Enter your post content below:' })
     .fill('He said: \'wordpress-plugins.\'');
   
   // Click the Suggest Tags button
   await page.getByRole('button', { name: 'Suggest Tags' }).click();
   
   // Verify the suggested tags are displayed correctly
   await expect(page.locator('#suggestedTagsOutput')).toContainText('WordPress');
   await expect(page.locator('#suggestedTagsOutput')).toContainText('Themes');
   await expect(page.locator('#suggestedTagsOutput')).toContainText('Plugins');
  });

});
