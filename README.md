# Psynth — QA Engineer Take-Home Assessment

## Welcome

This repository contains the solution for the QA Engineer take-home assessment at **Psynth**. It includes a full E2E test suite using Playwright, a detailed test plan, bug reports, and CI/CD integration.

---

## Target Application

Tests are executed against **SauceDemo**:
🔗 **https://www.saucedemo.com**

### Available Credentials used in tests:
- `standard_user`
- `locked_out_user`
- `problem_user`
**Password:** `secret_sauce`

---

## Project Structure

- `tests/specs/`: Contain the test files (Playwright).
- `tests/pages/`: Page Object Model (POM) implementations.
- `tests/assets/`: Screenshots and artifacts for bug reports.
- `.github/workflows/`: CI/CD pipeline configuration.
- `TEST_PLAN.md`: Strategic overview and test cases.
- `BUG_REPORT.md`: Detailed documentation of discovered issues.
- `FINAL_REPORT.md`: Technical summary and architectural decisions.

---

## How to Run Locally

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 2. Setup
Install all necessary dependencies and Playwright browsers:
```bash
npm install
npx playwright install --with-deps
```

### 3. Running Tests
- **Run all tests:**
  ```bash
  npm test
  ```
- **Run in headed mode (visible browser):**
  ```bash
  npm run test:headed
  ```
- **Open interactive UI mode:**
  ```bash
  npm run test:ui
  ```

### 4. Viewing Reports
After running the tests, you can generate and view the HTML report:
```bash
npm run report
```

---

## CI/CD
This project is integrated with **GitHub Actions**. Every push to the `main` branch or pull request triggers the full test suite. Results and reports are available as artifacts in the GitHub Actions run summary.
