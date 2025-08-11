# Smart Tag Suggester - End-to-End Automation Tests

This project contains comprehensive end-to-end automation tests for the Smart Tag Suggester feature using Playwright.

## 🎯 Overview

The Smart Tag Suggester is a web application that analyzes blog post content and suggests relevant tags based on keyword matching. This automation suite covers all 7 critical test cases to ensure the feature works correctly across different scenarios.

## 🧪 Test Cases Covered

| # | Test Case Description | Test Input | Expected Output |
|---|------------------------|------------|-----------------|
| 1 | Detects WordPress-related tags | "I love working with WordPress themes lately." | WordPress, Themes, Plugins |
| 2 | Detects marketing-related tags | "Our marketing strategies boosted traffic." | Marketing, SEO, Content |
| 3 | Detects both WordPress and marketing tags together | "WordPress is great and marketing is key." | All 6 tags (WordPress, Themes, Plugins, Marketing, SEO, Content) |
| 4 | Handles empty input | "" | "Input is empty. Please type something." |
| 5 | Handles irrelevant content | "We write applications in Python and JavaScript." | "No specific tags found for your content." |
| 6 | Case-insensitive keyword matching | "WORDPRESS helps you win." | WordPress, Themes, Plugins |
| 7 | Handles punctuation and special characters | "He said: 'wordpress-plugins.'" | WordPress, Themes, Plugins |

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd smart-tags-feature
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npm run install-browsers
   ```

## 🧪 Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests with Browser UI (Headed Mode)
```bash
npm run test:headed
```

### Run Tests with Playwright UI
```bash
npm run test:ui
```

### Run Tests in Debug Mode
```bash
npm run test:debug
```

### View Test Report
```bash
npm run test:report
```

## 📁 Project Structure

```
smart-tags-feature/
├── tests/
│   └── smart-tag-suggester.spec.js    # Main test file
├── playwright.config.js                # Playwright configuration
├── package.json                        # Project dependencies
├── README.md                           # This file
└── instructions/                       # Feature and testing instructions
    ├── feature-instructions.md
    └── playwright.instructions.md
```

## 🔧 Configuration

The `playwright.config.js` file is configured to:

- Test against multiple browsers (Chromium, Firefox, WebKit)
- Test against mobile viewports
- Generate HTML reports
- Take screenshots and videos on test failures
- Use the Smart Tag Suggester website as the base URL

## 🎭 Test Features

### Role-Based Locators
Tests use Playwright's recommended role-based locators for better maintainability:
- `getByRole('textbox')` for input fields
- `getByRole('button')` for buttons
- `getByRole('heading')` for headings

### Auto-Retrying Assertions
All assertions use Playwright's built-in auto-retry mechanism:
- `expect().toBeVisible()`
- `expect().not.toBeVisible()`
- `expect().toHaveTitle()`

### Comprehensive Coverage
- **Individual Test Cases**: Each of the 7 critical scenarios
- **Integration Testing**: Multiple interactions and state persistence
- **Edge Cases**: Empty input, irrelevant content, special characters
- **Cross-Browser Testing**: Multiple browser engines

## 🐛 Troubleshooting

### Common Issues

1. **Browser not found error**:
   ```bash
   npm run install-browsers
   ```

2. **Tests failing due to network issues**:
   - Check internet connection
   - Verify the website is accessible: https://smart-tag-suggester.vercel.app/

3. **Element not found errors**:
   - The website structure may have changed
   - Check if selectors need updating

### Debug Mode
Use debug mode to step through tests:
```bash
npm run test:debug
```

## 📊 Test Reports

After running tests, view the HTML report:
```bash
npm run test:report
```

The report includes:
- Test results and pass/fail status
- Screenshots of failures
- Video recordings of test execution
- Performance metrics

## 🔄 Continuous Integration

The configuration supports CI environments:
- Automatic retry on failures
- Parallel test execution
- Screenshot and video capture on failures
- Trace collection for debugging

## 📝 Contributing

When adding new tests:
1. Follow the existing naming convention
2. Use role-based locators
3. Include comprehensive assertions
4. Add descriptive comments
5. Test against multiple browsers

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review test logs and reports
3. Run tests in debug mode
4. Verify website functionality manually

---

**Happy Testing! 🎉**
