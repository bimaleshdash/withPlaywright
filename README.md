# Playwright Example Project

This repository contains a minimal Playwright project that runs a small static website and basic Playwright tests. It also contains example tests that can run against an external site like Reddit.

Quickstart

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers (required once):

```bash
npx playwright install
```

3. Run tests (this will start a static http-server):

```bash
npm test
```

Project structure

- `public/` — static website files
- `tests/` — Playwright tests and page objects
- `playwright.config.ts` — Playwright configuration with `webServer` for testing and browser projects (Chromium, Firefox, WebKit, and local Chrome channel)
- `package.json` — scripts and dependencies

Notes

- The Playwright config runs `npm run dev` to serve the `public` folder during tests (when `BASE_URL` is not set).
- You can override the test `baseURL` by setting `BASE_URL` in the environment; for example, setting `BASE_URL=https://www.reddit.com` will run tests against Reddit instead of the local static site.

Tip: If `BASE_URL` is set in your environment, Playwright won't start the local `webServer`. That allows tests to run against remote or staging environments.

Run Playwright in headed or debug modes

- Headed (visible browser): `npm run test:headed` or `npm run test:reddit:headed`
- Debug / Inspector (step through tests): `npm run test:debug` or `npm run test:reddit:debug`.

Chrome vs Chromium

- Playwright includes a portable Chromium binary used for cross-platform testing. If you want Playwright to run your installed Chrome browser (more like Selenium), use the `chrome` project which targets the Chrome channel (in `playwright.config.ts`) and run:

```bash
npx playwright test --project=chrome
```

Reddit tests and example login

The repository includes `tests/reddit.spec.ts` that demonstrates:
- Loading an external site (Reddit) via `BASE_URL`.
- A `homepage loads` test to assert that the site title and UI appear.
- A `login flow` test that will attempt to log in using `REDDIT_USERNAME` and `REDDIT_PASSWORD` environment variables. The login test is tolerant to either a successful login (avatar visible) or a failed login (an error message or the login form remains visible) since the site may enforce CAPTCHAs, 2FA, or other protections.

How to run the included Reddit tests

- Run the basic reddit tests (no credentials):

```bash
npm run test:reddit
```

- Run the reddit tests in headed mode (visible browser):

```bash
npm run test:reddit:headed
```

- Run the reddit tests including login in debug mode (inspector):

```bash
REDDIT_USERNAME=your_username REDDIT_PASSWORD=your_password npm run test:reddit:debug
```

Notes about running the login test:
- Provide your credentials via environment variables only; they are not stored in the repo.
- Reddit may present a CAPTCHA, 2FA prompt, or regional UI that prevents automation from logging in directly. If your account requires 2FA or a CAPTCHA, the login test may not log the user in.
- Use a dedicated test account for automation and ensure it is allowed for automated logins.

Troubleshooting and tips

- If you see a Cloudflare or captcha challenge, automation can't complete the login reliably; use a safelist IP, test account, or mocked backend to test login-dependent features.
- If login fails often, capture a screenshot and trace to help debug: run with `--headed --debug` and use the Playwright Inspector to step through the flow.
- Add `npx playwright show-report` to open the HTML test report after a run for the details and artifacts.


Testing against an external site like Reddit

1. The Playwright config allows you to override the `baseURL` used for tests via the `BASE_URL` environment variable. For example, to run the included Reddit test:

```bash
REDDIT_USERNAME=your_username REDDIT_PASSWORD=your_password npm run test:reddit
```

2. The Reddit login test will be skipped automatically if `REDDIT_USERNAME` and `REDDIT_PASSWORD` are not provided.

Notes about Reddit tests:
- Reddit can show region-based or cookie consent popups or Cloudflare checks that may prevent automation; you might need to run tests behind a stable network and ensure your account doesn't require 2FA or CAPTCHA.
- The login test uses environment variables and does not store credentials in the repo.

