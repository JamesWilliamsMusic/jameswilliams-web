## [1.19.2](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.19.1...v1.19.2) (2026-12-14)


### Bug Fixes

* refresh web dependencies and enable weekly Dependabot updates ([#49](https://github.com/JamesWilliamsMusic/jameswilliams-web/issues/49)) ([18097f8](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/18097f88b228903e2879918c763f9023190a6c13))

## [1.19.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.19.0...v1.19.1) (2026-08-03)


### Bug Fixes

* use values_releaseDate_DESC sort for Webiny album query ([db483a1](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/db483a1d836725093089099d41d2816144d5f774))

# [1.19.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.18.3...v1.19.0) (2026-08-03)


### Features

* sort albums by releaseDate_DESC and fetch releaseDate field ([38fb15f](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/38fb15fb08686fc6e47bebc77e71cd42a66c39d5))

## [1.18.3](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.18.2...v1.18.3) (2026-08-03)


### Bug Fixes

* rename TourDates to Shows and add graceful CMS error fallbacks ([8452172](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/84521721c712fe7efbe60fb093a29a48b6b70f2d))
* temporarily remove James approval requirement for debugging [skip ci] ([1331afc](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/1331afc2abd834fd5b2fb3c7e7016142287e76ff))

## [1.18.2](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.18.1...v1.18.2) (2026-08-03)


### Bug Fixes

* correct admin username to joonochakma [skip ci] ([cd2cf0f](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/cd2cf0fa77b96bdbdb10a5bf8a76073214c7d15a))
* correct James username to jamesewilliamsmusic [skip ci] ([698b785](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/698b78596413bbf800d67da14d4df27f2d2cf335))
* make approval regex more forgiving and add debug logging ([4e5049f](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/4e5049f5eaf1f8493faafa515d729014cb9adc86))
* remove job-level if condition that was skipping approval workflow ([b39ade1](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/b39ade105cfde2db2d4dec928d3cb89eb5d213a5))
* rename listTourDates to listShows to match CMS model rename ([885a2da](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/885a2da2b04500ebe01d09bab0a6ba31c6c5f8b8))

## [1.18.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.18.0...v1.18.1) (2026-08-03)


### Bug Fixes

* fix approval workflow trigger and add mfa_code job output ([113eaff](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/113eaffc49c4a5ae0e0f991d1311ac978e574d8c))

# [1.18.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.17.4...v1.18.0) (2026-08-03)


### Bug Fixes

* use repo-level TOTP secret for MFA instead of AWS STS ([25c7bd3](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/25c7bd34dfb4d9e8232109da5da3fb93e0374dcb))


### Features

* add production deploy workflow with dual approval gate ([e7902cf](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/e7902cf296979806304163ddead6072dee42b0e2))

## [1.17.4](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.17.3...v1.17.4) (2026-08-03)


### Bug Fixes

* remove sharp to reduce Lambda cold start and container size ([85b0a4a](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/85b0a4aa6f64ff90dbd6774e260bb79b98eb473d))

## [1.17.3](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.17.2...v1.17.3) (2026-08-03)


### Bug Fixes

* use unoptimized hero image and add static asset cache headers ([a93d3ba](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/a93d3baa4a9cd2abe35294c46f3b35be5abd683f))

## [1.17.2](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.17.1...v1.17.2) (2026-08-03)


### Bug Fixes

* install sharp for next/image optimization in Lambda ([18f7948](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/18f79489c2275f574b7ebc4eafd827b1388de125))

## [1.17.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.17.0...v1.17.1) (2026-08-03)


### Bug Fixes

* use next/image for hero background to enable image optimization ([3b12ab2](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/3b12ab2a2b7ad047148c811edce9319fdf7600f9))

# [1.17.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.16.2...v1.17.0) (2026-08-03)


### Features

* enable prerelease deploys from feat and fix branches ([d21bf34](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/d21bf3404aae4f5c20c58b1bdb46480d4fdd8aa5))

## [1.16.2](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.16.1...v1.16.2) (2026-08-03)


### Bug Fixes

* revise privacy policy with full APP-compliant content ([8e254a5](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/8e254a58e6837f5c7f9aed2924a622a85b7ec485))

## [1.16.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.16.0...v1.16.1) (2026-08-01)


### Bug Fixes

* trigger deploy with reCAPTCHA pipeline config ([df6329a](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/df6329a0762709406931f0115abe3c310f22d439))

# [1.16.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.15.0...v1.16.0) (2026-07-31)


### Features

* add logger module, CSP fixes for reCAPTCHA, debug logging in contact route ([7e4e4cb](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/7e4e4cb3797490b87ab5fcb8063cffff30b289de))

# [1.15.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.14.0...v1.15.0) (2026-07-31)


### Features

* add Google reCAPTCHA v3 to contact form ([bfcd3be](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/bfcd3bed5f91512cc7df01c8748b119641ee0d9c))

# [1.14.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.13.0...v1.14.0) (2026-07-22)


### Features

* rename Tour to Shows in navbar and section id ([d449fc9](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/d449fc9bac6442936e15884c98f15ff40e08c7c5))

# [1.13.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.12.0...v1.13.0) (2026-07-22)


### Features

* rename Tour to Shows in navbar and section id ([9bbd01e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/9bbd01e6a59ca300e536e0bd68130d70a70e31c5))

# [1.12.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.11.0...v1.12.0) (2026-07-21)


### Features

* add Reply-To header to contact form emails ([b7468ee](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/b7468ee5963e28d5eda2107d7c16e93203670c1f))

# [1.11.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.10.1...v1.11.0) (2026-07-21)


### Features

* move footer to root layout with privacy policy link ([a383406](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/a3834065ba7d836ba2b472c865a4b53f5a918010))

## [1.10.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.10.0...v1.10.1) (2026-07-20)


### Bug Fixes

* force-dynamic on contact and privacy pages to prevent stale metadata cache ([f0df590](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/f0df590c20c8bb06ce107b6f8604867a3f086321))

# [1.10.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.9.2...v1.10.0) (2026-07-20)


### Features

* add contact page image from CMS (2-column layout) ([1e5895f](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/1e5895fc59363f0eabf85bfcc67cf9dd27e46899))

## [1.9.2](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.9.1...v1.9.2) (2026-07-20)


### Bug Fixes

* add unsafe-inline to script-src CSP for Next.js hydration ([942d2ff](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/942d2ffbb84eac9864097e295e74e3799a14efc7))

## [1.9.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.9.0...v1.9.1) (2026-07-20)


### Bug Fixes

* move Navbar to root layout so it appears on all pages ([51293a7](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/51293a7bf7168a8ace132437868e8d6d5e584282))

# [1.9.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.8.0...v1.9.0) (2026-07-20)


### Features

* fix nav links to navigate home, add SES email params to deploy ([118b092](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/118b09272ebfc713e5a56a7896f124e0cf3a473e))

# [1.8.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.7.0...v1.8.0) (2026-07-20)


### Features

* add Contact link to navbar (desktop and mobile) ([0758ba3](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/0758ba31d367e97b8a1d528f370783d3cdf7a75e))

# [1.7.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.6.0...v1.7.0) (2026-07-20)


### Bug Fixes

* resolve TS2556 spread argument error in sanitize mock ([113bca6](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/113bca6ea927c4e4e7f862589d1f79783904674b))
* use iterative regex in test mock to satisfy CodeQL sanitization check ([0d1f293](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/0d1f2930c1d132cb3883ddfc1086298f5c3b52e0))


### Features

* add site polish and contact page ([af16fa7](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/af16fa7217c27455bb8983ea483de4f9abd685ff))

# [1.6.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.5.0...v1.6.0) (2026-07-20)


### Bug Fixes

* **a11y:** fix color contrast violations across all components ([9a53153](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/9a531531ea6c42635728cf900ea3b1c1030be5c3)), closes [#A8712](https://github.com/JamesWilliamsMusic/jameswilliams-web/issues/A8712) [#8B5E22](https://github.com/JamesWilliamsMusic/jameswilliams-web/issues/8B5E22) [#6B6560](https://github.com/JamesWilliamsMusic/jameswilliams-web/issues/6B6560) [#8A847](https://github.com/JamesWilliamsMusic/jameswilliams-web/issues/8A847)


### Features

* add WCAG 2.1 AA accessibility tests to CI pipeline ([9f53fc8](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/9f53fc8996c6edda85cbb144aae7b99b99a5723f))

# [1.5.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.4.0...v1.5.0) (2026-07-18)


### Features

* **ui:** add music embed/discography split and auto-expiring tour dates ([3825399](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/382539960f7f2f690effbcd20ca279b02a038dec))

# [1.4.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.3.0...v1.4.0) (2026-07-18)


### Features

* **ui:** add music embed/discography split and auto-expiring tour dates ([9752a96](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/9752a96f14944589c82f011e80c0dae46b0c46ae))

# [1.3.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.2.0...v1.3.0) (2026-07-18)


### Features

* **ui:** add About section with Webiny CMS integration ([06c2882](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/06c28828b4713c8fae1fd8b734465a77c5fbfcdf))

# [1.2.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.1.3...v1.2.0) (2026-07-18)


### Features

* **ui:** add feature toggles for auth and merch sections ([53a890f](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/53a890f26fcd1bbabc4bd36dc0ba299a69b1f192))

## [1.1.3](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.1.2...v1.1.3) (2026-07-18)


### Bug Fixes

* **ci:** move runtime secrets to Lambda env vars instead of Docker build args ([5c44315](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/5c4431527b8093a50674c543cae65a6bc3f124e6))

## [1.1.2](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.1.1...v1.1.2) (2026-07-17)


### Bug Fixes

* **ci:** restrict semantic-release to main branch only ([8e9f25a](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/8e9f25a6321871b3776a9c5ab250ea9e7010b732))

## [1.1.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.1.0...v1.1.1) (2026-07-13)


### Bug Fixes

* **build:** make env var validation lazy to prevent build-time failures ([b636b9c](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/b636b9c06c957dccd29b8da4750388a8d8e5254d))

## [1.1.1-feat-fan-accounts.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.1.0...v1.1.1-feat-fan-accounts.1) (2026-07-13)


### Bug Fixes

* **build:** make env var validation lazy to prevent build-time failures ([b636b9c](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/b636b9c06c957dccd29b8da4750388a8d8e5254d))

# [1.1.0](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.0.3...v1.1.0) (2026-07-13)


### Bug Fixes

* **security:** sanitize CMS HTML with DOMPurify to resolve Semgrep XSS finding ([e97fd53](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/e97fd535330937e0a206490e7c8e5fea04b96d17))


### Features

* **auth:** implement fan accounts feature ([ed026c0](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/ed026c0aadda45229415664f925e9b867eded1a6))

# [1.1.0-feat-fan-accounts.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.0.3...v1.1.0-feat-fan-accounts.1) (2026-07-13)


### Bug Fixes

* **security:** sanitize CMS HTML with DOMPurify to resolve Semgrep XSS finding ([e97fd53](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/e97fd535330937e0a206490e7c8e5fea04b96d17))


### Features

* **auth:** implement fan accounts feature ([ed026c0](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/ed026c0aadda45229415664f925e9b867eded1a6))

## [1.0.3](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.0.2...v1.0.3) (2026-07-07)


### Bug Fixes

* align GraphQL queries and types with actual Webiny CMS schema ([1d74f88](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/1d74f887736fb7fbe4186f391c744c69f05be8c1))

## [1.0.3-fix-webiny-schema-alignment.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.0.2...v1.0.3-fix-webiny-schema-alignment.1) (2026-07-07)


### Bug Fixes

* align GraphQL queries and types with actual Webiny CMS schema ([1d74f88](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/1d74f887736fb7fbe4186f391c744c69f05be8c1))

## [1.0.2](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.0.1...v1.0.2) (2026-07-07)


### Bug Fixes

* align queries with Webiny CMS schema and add social link fields ([d287816](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/d28781623111e1e12f4d235b012b02629d0f358c))

## [1.0.1](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.0.0...v1.0.1) (2026-07-07)


### Bug Fixes

* update GraphQL queries for Webiny 6.x values wrapper and use Secrets Manager for token ([e23e64e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/e23e64ef87693d69df062cfb171646b74367babf))

# 1.0.0-fix-webiny-query-schema.1 (2026-07-07)


### Bug Fixes

* add ts-node dependency and passWithNoTests flag for Jest ([8edd36b](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/8edd36b021d31696753705c6a9bbc516f7f188b5))
* add workflows permission to release job for tag push ([7167be8](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/7167be8be98983bc9dd553c09c20d92e44e4d689))
* correct role-to-arn to role-to-assume in AWS credentials action ([2956931](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/2956931d878ce48e7942d28357e76d45d47e2cc6))
* hardcode ECR_REPOSITORY to jameswilliams-web ([003836e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/003836ef33a7ffb625c998c3c52f44c78f144d1f))
* remove invalid workflows permission from release job ([850ecbc](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/850ecbcf56b3f532c09161867940889a9e9e2513))
* update GraphQL queries for Webiny 6.x values wrapper and use Secrets Manager for token ([e23e64e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/e23e64ef87693d69df062cfb171646b74367babf))


### Features

* bootstrap Next.js project with Lambda deployment scaffold ([eebc718](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/eebc718ab5435b3db70354a53a740b428e954190))
* Golden Coast site with Webiny CMS, SSM deploy pipeline, and Lambda Web Adapter ([04b57e3](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/04b57e3c0bebac253889f73db6b8cbbc23f96eca))

# 1.0.0 (2026-07-07)


### Bug Fixes

* add ts-node dependency and passWithNoTests flag for Jest ([8edd36b](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/8edd36b021d31696753705c6a9bbc516f7f188b5))
* add workflows permission to release job for tag push ([7167be8](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/7167be8be98983bc9dd553c09c20d92e44e4d689))
* correct role-to-arn to role-to-assume in AWS credentials action ([2956931](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/2956931d878ce48e7942d28357e76d45d47e2cc6))
* hardcode ECR_REPOSITORY to jameswilliams-web ([003836e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/003836ef33a7ffb625c998c3c52f44c78f144d1f))
* remove invalid workflows permission from release job ([850ecbc](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/850ecbcf56b3f532c09161867940889a9e9e2513))


### Features

* bootstrap Next.js project with Lambda deployment scaffold ([eebc718](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/eebc718ab5435b3db70354a53a740b428e954190))
* Golden Coast site with Webiny CMS, SSM deploy pipeline, and Lambda Web Adapter ([04b57e3](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/04b57e3c0bebac253889f73db6b8cbbc23f96eca))

# 1.0.0 (2026-07-07)


### Bug Fixes

* add ts-node dependency and passWithNoTests flag for Jest ([8edd36b](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/8edd36b021d31696753705c6a9bbc516f7f188b5))
* add workflows permission to release job for tag push ([7167be8](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/7167be8be98983bc9dd553c09c20d92e44e4d689))
* correct role-to-arn to role-to-assume in AWS credentials action ([2956931](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/2956931d878ce48e7942d28357e76d45d47e2cc6))
* hardcode ECR_REPOSITORY to jameswilliams-web ([003836e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/003836ef33a7ffb625c998c3c52f44c78f144d1f))
* remove invalid workflows permission from release job ([850ecbc](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/850ecbcf56b3f532c09161867940889a9e9e2513))


### Features

* bootstrap Next.js project with Lambda deployment scaffold ([eebc718](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/eebc718ab5435b3db70354a53a740b428e954190))
* Golden Coast site with Webiny CMS, SSM deploy pipeline, and Lambda Web Adapter ([04b57e3](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/04b57e3c0bebac253889f73db6b8cbbc23f96eca))

# 1.0.0 (2026-07-07)


### Bug Fixes

* add ts-node dependency and passWithNoTests flag for Jest ([8edd36b](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/8edd36b021d31696753705c6a9bbc516f7f188b5))
* correct role-to-arn to role-to-assume in AWS credentials action ([2956931](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/2956931d878ce48e7942d28357e76d45d47e2cc6))
* hardcode ECR_REPOSITORY to jameswilliams-web ([003836e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/003836ef33a7ffb625c998c3c52f44c78f144d1f))


### Features

* bootstrap Next.js project with Lambda deployment scaffold ([eebc718](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/eebc718ab5435b3db70354a53a740b428e954190))
* Golden Coast site with Webiny CMS, SSM deploy pipeline, and Lambda Web Adapter ([04b57e3](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/04b57e3c0bebac253889f73db6b8cbbc23f96eca))

# [1.0.0-feat-deploy-pipeline-ssm.3](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.0.0-feat-deploy-pipeline-ssm.2...v1.0.0-feat-deploy-pipeline-ssm.3) (2026-07-04)


### Bug Fixes

* update Lambda Web Adapter image path to new ECR location ([3c6f4d3](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/3c6f4d37e7a92062e594502ffaf5f53ead497380))

# [1.0.0-feat-deploy-pipeline-ssm.2](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.0.0-feat-deploy-pipeline-ssm.1...v1.0.0-feat-deploy-pipeline-ssm.2) (2026-07-04)


### Bug Fixes

* use node-slim base with Lambda Web Adapter per official example ([262954c](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/262954c7fa6287b944355e223562421848d943de))

# 1.0.0-feat-deploy-pipeline-ssm.1 (2026-07-04)


### Bug Fixes

* add ts-node dependency and passWithNoTests flag for Jest ([8edd36b](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/8edd36b021d31696753705c6a9bbc516f7f188b5))
* correct role-to-arn to role-to-assume in AWS credentials action ([2956931](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/2956931d878ce48e7942d28357e76d45d47e2cc6))
* hardcode ECR_REPOSITORY to jameswilliams-web ([003836e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/003836ef33a7ffb625c998c3c52f44c78f144d1f))
* keep tsconfig.json and next.config.js in Docker build context ([2986a2e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/2986a2e617bb93a74b49ecb0031500560ad4b49f))
* remove tsconfig and next.config from dockerignore in skill template ([95a209a](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/95a209a0fa7b97bc4eae51ee438152bf8b51093a))


### Features

* add Golden Coast site with Webiny CMS integration ([3fd168e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/3fd168e82e625cbea59b1d2c5743786a39f98d0b))
* bootstrap Next.js project with Lambda deployment scaffold ([eebc718](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/eebc718ab5435b3db70354a53a740b428e954190))
* implement Golden Coast design system with warm editorial aesthetic ([8751e64](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/8751e64d84238c03a80f2fe57d2eedff9117e6b9))
* wire deploy pipeline to SSM params, Lambda update, and dev-music-portfolio ECR ([6b5e5a1](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/6b5e5a1bc7d4558a044ca3375d340f6ad7eaca1a))

# 1.0.0-feat-golden-coast-site.1 (2026-06-25)


### Bug Fixes

* add ts-node dependency and passWithNoTests flag for Jest ([8edd36b](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/8edd36b021d31696753705c6a9bbc516f7f188b5))
* correct role-to-arn to role-to-assume in AWS credentials action ([2956931](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/2956931d878ce48e7942d28357e76d45d47e2cc6))
* hardcode ECR_REPOSITORY to jameswilliams-web ([003836e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/003836ef33a7ffb625c998c3c52f44c78f144d1f))
* keep tsconfig.json and next.config.js in Docker build context ([2986a2e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/2986a2e617bb93a74b49ecb0031500560ad4b49f))
* remove tsconfig and next.config from dockerignore in skill template ([95a209a](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/95a209a0fa7b97bc4eae51ee438152bf8b51093a))


### Features

* add Golden Coast site with Webiny CMS integration ([3fd168e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/3fd168e82e625cbea59b1d2c5743786a39f98d0b))
* bootstrap Next.js project with Lambda deployment scaffold ([eebc718](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/eebc718ab5435b3db70354a53a740b428e954190))

# [1.0.0-feat-bootstrap-nextjs-project.3](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.0.0-feat-bootstrap-nextjs-project.2...v1.0.0-feat-bootstrap-nextjs-project.3) (2026-06-04)


### Bug Fixes

* hardcode ECR_REPOSITORY to jameswilliams-web ([003836e](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/003836ef33a7ffb625c998c3c52f44c78f144d1f))

# [1.0.0-feat-bootstrap-nextjs-project.2](https://github.com/JamesWilliamsMusic/jameswilliams-web/compare/v1.0.0-feat-bootstrap-nextjs-project.1...v1.0.0-feat-bootstrap-nextjs-project.2) (2026-06-04)


### Bug Fixes

* correct role-to-arn to role-to-assume in AWS credentials action ([2956931](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/2956931d878ce48e7942d28357e76d45d47e2cc6))

# 1.0.0-feat-bootstrap-nextjs-project.1 (2026-06-04)


### Bug Fixes

* add ts-node dependency and passWithNoTests flag for Jest ([8edd36b](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/8edd36b021d31696753705c6a9bbc516f7f188b5))


### Features

* bootstrap Next.js project with Lambda deployment scaffold ([eebc718](https://github.com/JamesWilliamsMusic/jameswilliams-web/commit/eebc718ab5435b3db70354a53a740b428e954190))
