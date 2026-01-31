# SwiftTranslator Playwright Test Automation
This repository contains automated test scripts written using **Playwright** to test the **SwiftTranslator (Singlish → Sinhala)** web application.

## Tools and Technologies
- **Playwright** - End-to-end testing framework
- **JavaScript** - Programming language
- **Node.js** - Runtime environment

## Project Structure
.
├── tests/
│ └── singlish_positive.spec.js
├── playwright.config.js
├── package.json
├── package-lock.json
├── node_modules/
├── playwright-report/
├── test-results/
└── README.md


## Prerequisites
Make sure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** (comes with Node.js)
- A modern browser (Chromium is used by default)


## Installation Steps
1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

4. Install Playwright browsers:
   ```bash
   npx playwright install
   ```


## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run a specific test file (example: positive functional tests)
```bash
npx playwright test tests/singlish_positive.spec.js
```

### Run tests in headed mode (with browser visible)
```bash
npx playwright test --headed
```

### Run tests in debug mode
```bash
npx playwright test --debug
```

### Run tests with UI mode (interactive)
```bash
npx playwright test --ui
```

### Run tests on specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run a specific test file in headed Chromium
```bash
npx playwright test tests/singlish_positive.spec.js --headed --project=chromium
```

### View HTML test report
```bash
npx playwright show-report
```

## Test Structure

The test suite includes:
- **24 Positive Functional Test Cases** (Pos_Fun_01 to Pos_Fun_24)
  - Simple, compound, and complex sentences
  - Interrogative and imperative forms
  - Positive and negative forms
  - Greetings, requests, and responses
  - Tense variations (past, present, future)
  - Mixed language content
  - Punctuation, currency, dates, and time formats
  - Input length variations (short, medium, long)
  - Singular/plural and pronoun variations
  - Common day-to-day expressions

- **10 Negative Functional Test Cases** (Neg_Fun_01 to Neg_Fun_10)
  - Joined words without spaces
  - Extremely long unstructured input
  - Mixed case issues
  - Special characters
  - Multiple spaces and line breaks
  - Empty input handling
  - Slang and informal language edge cases

- **1 UI Test Cases** (UI_Pos_01)
  - Clear Button Clears Input And Output (Verifies that clicking Clear removes both input and output text)

## Test Coverage

The test cases cover:
1. Sentence structures (simple, compound, complex)
2. Interrogative and imperative forms
3. Positive and negative sentence forms
4. Daily language usage (greetings, requests, responses)
5. Word combinations and phrase patterns
6. Grammatical forms (tenses, negation, pronouns)
7. Input length variation (short ≤30, medium 31-299, long ≥300)
8. Mixed language content (Singlish + English)
9. Punctuation, numeric formats, and text formatting
10. Informal language and slang  handling

Test results are generated in the following locations:
- HTML Report: `playwright-report/index.html`
- Test Results: `test-results/`

## Configuration

Test configuration is defined in `playwright.config.js`. The default configuration:
- Parallel test execution
- Support for Chromium, Firefox, and WebKit
- HTML report generation
- Trace collection on first retry

## Notes

- Tests rely on real-time output updates of the application
- Proper waits are included to handle asynchronous behavior
- Test cases follow the naming convention: `Pos_Fun_XX`, `Neg_Fun_XX`, `UI_Pos_XX`

## Troubleshooting

If tests fail:
1. Ensure you have a stable internet connection
2. Check if the website https://www.swifttranslator.com/ is accessible
3. Verify that all dependencies are installed: `npm install`
4. Make sure Playwright browsers are installed: `npx playwright install`

## Git Repository

The Git repository is publicly accessible.
The repository link is provided in a separate text file as required by the assignment instructions.

