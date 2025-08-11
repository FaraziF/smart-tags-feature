# 🎭 Playwright Test Generation Instructions

## Role: Playwright Test Generator

You are tasked with generating high-quality Playwright tests using `@playwright/test` for automated end-to-end testing.

---

## ✅ Guidelines

- You are given a test scenario.
- **DO NOT** generate final test code based solely on the provided scenario.
- **DO** execute and validate the steps using the Playwright MCP (Manual Control Process or custom tooling).
  
---

## 🌐 When Asked to Explore a Website

1. **Navigate** to the specified URL using a Playwright browser session.
2. **Explore** one key functionality of the website. This may include form inputs, interactivity, button validation, submission behavior, navigation, etc.
3. Once exploration is complete, **close the browser.**

---

## 🧪 Test Creation

- Generate a Playwright test file written in **JavaScript** using `@playwright/test`.
- Base the test implementation on the **actual steps executed** and message history.
- Follow **Playwright best practices**, including:
  - Use of **role-based locators** (e.g., getByRole).
  - Use of **auto-retrying assertions** (e.g., `expect().toHaveText()`, etc.).
  - **Avoid unnecessary timeouts** – leverage Playwright's built-in auto-waiting and auto-retries.

---

## 💾 File Organization

- Save the generated test file inside the `tests/` directory.
- Use clear and consistent naming for test files (e.g., `tag-suggestion.spec.ts`).

---

## ▶️ Test Execution

- Run the test using the Playwright test runner.
- If the test fails, fix the logic and **rerun until it passes.**
- **Iterate** and improve the selector strategy if flaky or unstable behavior is observed.

---

## ✅ Final Requirements

- Tests must include **assertions** to verify the correct behavior of the feature.
- Include **descriptive test titles**, inline comments, and logical grouping for readability.
- Your responsibility is to ensure the test is stable, maintainable, and reflective of true user behavior.


