# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

- Delegate Atom generation to `jsonfeed-to-rss` while keeping the callable ESM and CommonJS APIs and accepting legacy JSON Feed 1.0 inputs.
- Map multiple authors and language to Atom and serialize HTML as escaped text in a single content element.
- Publish TypeScript declarations and require Node.js `^22.22.2 || ^24.15.0 || ^26.0.0`.

## [v1.2.5](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.2.4...v1.2.5)

### Commits

- No lockfile [`60c71f5`](https://github.com/bcomnes/jsonfeed-to-atom/commit/60c71f5772ed3d33a918980ad5fc4409d45c81a5)
- Enable invalidCharReplacement instead of crashing [`7d4e56c`](https://github.com/bcomnes/jsonfeed-to-atom/commit/7d4e56c2ed2f43cbe89cdb85bd82a6de934fbed5)
- Happy 2024 🎉 [`d6d8eff`](https://github.com/bcomnes/jsonfeed-to-atom/commit/d6d8eff82251b15be7e2b0d62b04c8d682fcb900)

## [v1.2.4](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.2.3...v1.2.4) - 2023-05-03

### Commits

- Add release automation [`bf98741`](https://github.com/bcomnes/jsonfeed-to-atom/commit/bf98741b3837ff914e18dfa367e8856d2b01c2d8)
- Fix badges [`239274e`](https://github.com/bcomnes/jsonfeed-to-atom/commit/239274ee5ad15bcdb8c3b3332f63c00d381f9432)
- Auto publish github [`192cdb1`](https://github.com/bcomnes/jsonfeed-to-atom/commit/192cdb12e4fecef5626dd008abcc92f4c91be1f6)

## [v1.2.3](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.2.2...v1.2.3) - 2023-05-03

### Merged

- Bump standard from 15.0.1 to 17.0.0 [`#63`](https://github.com/bcomnes/jsonfeed-to-atom/pull/63)
- Bump fastify/github-action-merge-dependabot from 3.0.2 to 3.1 [`#62`](https://github.com/bcomnes/jsonfeed-to-atom/pull/62)
- Bump actions/checkout from 2 to 3 [`#61`](https://github.com/bcomnes/jsonfeed-to-atom/pull/61)
- Bump fastify/github-action-merge-dependabot from 2.7.1 to 3.0.2 [`#58`](https://github.com/bcomnes/jsonfeed-to-atom/pull/58)
- Bump actions/setup-node from 2.5.1 to 3.0.0 [`#60`](https://github.com/bcomnes/jsonfeed-to-atom/pull/60)
- Bump actions/setup-node from 2.5.0 to 2.5.1 [`#59`](https://github.com/bcomnes/jsonfeed-to-atom/pull/59)
- Bump fastify/github-action-merge-dependabot from 2.7.0 to 2.7.1 [`#57`](https://github.com/bcomnes/jsonfeed-to-atom/pull/57)
- Bump fastify/github-action-merge-dependabot from 2.6.0 to 2.7.0 [`#56`](https://github.com/bcomnes/jsonfeed-to-atom/pull/56)
- Bump actions/setup-node from 2.4.1 to 2.5.0 [`#55`](https://github.com/bcomnes/jsonfeed-to-atom/pull/55)
- Bump fastify/github-action-merge-dependabot from 2.5.0 to 2.6.0 [`#54`](https://github.com/bcomnes/jsonfeed-to-atom/pull/54)
- Bump actions/checkout from 2.3.5 to 2.4.0 [`#53`](https://github.com/bcomnes/jsonfeed-to-atom/pull/53)
- Bump actions/checkout from 2.3.4 to 2.3.5 [`#52`](https://github.com/bcomnes/jsonfeed-to-atom/pull/52)
- Bump actions/setup-node from 2.4.0 to 2.4.1 [`#50`](https://github.com/bcomnes/jsonfeed-to-atom/pull/50)
- Bump fastify/github-action-merge-dependabot from 2.4.0 to 2.5.0 [`#49`](https://github.com/bcomnes/jsonfeed-to-atom/pull/49)
- Bump fastify/github-action-merge-dependabot from 2.3.0 to 2.4.0 [`#48`](https://github.com/bcomnes/jsonfeed-to-atom/pull/48)
- Bump fastify/github-action-merge-dependabot from 2.2.0 to 2.3.0 [`#47`](https://github.com/bcomnes/jsonfeed-to-atom/pull/47)
- Bump actions/setup-node from 2.3.2 to 2.4.0 [`#46`](https://github.com/bcomnes/jsonfeed-to-atom/pull/46)
- Bump actions/setup-node from 2.3.1 to 2.3.2 [`#45`](https://github.com/bcomnes/jsonfeed-to-atom/pull/45)
- Bump actions/setup-node from 2.3.0 to 2.3.1 [`#44`](https://github.com/bcomnes/jsonfeed-to-atom/pull/44)
- Bump actions/setup-node from 2.2.0 to 2.3.0 [`#43`](https://github.com/bcomnes/jsonfeed-to-atom/pull/43)
- Bump fastify/github-action-merge-dependabot from 2.1.1 to 2.2.0 [`#42`](https://github.com/bcomnes/jsonfeed-to-atom/pull/42)
- Bump actions/setup-node from 2.1.5 to 2.2.0 [`#41`](https://github.com/bcomnes/jsonfeed-to-atom/pull/41)
- Bump fastify/github-action-merge-dependabot from 2.1.0 to 2.1.1 [`#40`](https://github.com/bcomnes/jsonfeed-to-atom/pull/40)
- Bump fastify/github-action-merge-dependabot from 2.0.0 to 2.1.0 [`#39`](https://github.com/bcomnes/jsonfeed-to-atom/pull/39)
- Bump fastify/github-action-merge-dependabot from v1.2.1 to v2.0.0 [`#38`](https://github.com/bcomnes/jsonfeed-to-atom/pull/38)
- Bump fastify/github-action-merge-dependabot from v1.2.0 to v1.2.1 [`#37`](https://github.com/bcomnes/jsonfeed-to-atom/pull/37)
- Bump fastify/github-action-merge-dependabot from v1.1.1 to v1.2.0 [`#36`](https://github.com/bcomnes/jsonfeed-to-atom/pull/36)
- Bump actions/setup-node from v2.1.3 to v2.1.5 [`#35`](https://github.com/bcomnes/jsonfeed-to-atom/pull/35)
- Bump snazzy from 8.0.0 to 9.0.0 [`#26`](https://github.com/bcomnes/jsonfeed-to-atom/pull/26)
- Bump actions/setup-node from v2.1.2 to v2.1.3 [`#33`](https://github.com/bcomnes/jsonfeed-to-atom/pull/33)
- Bump actions/checkout from v2.3.3 to v2.3.4 [`#30`](https://github.com/bcomnes/jsonfeed-to-atom/pull/30)
- Bump standard from 14.3.4 to 15.0.0 [`#25`](https://github.com/bcomnes/jsonfeed-to-atom/pull/25)
- Bump actions/setup-node from v2.1.1 to v2.1.2 [`#24`](https://github.com/bcomnes/jsonfeed-to-atom/pull/24)
- Bump actions/checkout from v2.3.2 to v2.3.3 [`#23`](https://github.com/bcomnes/jsonfeed-to-atom/pull/23)

### Commits

- Update test.yml [`f8825eb`](https://github.com/bcomnes/jsonfeed-to-atom/commit/f8825eba1ce9c706469cfbfc1239df4f4f016389)
- Update versions [`59158dd`](https://github.com/bcomnes/jsonfeed-to-atom/commit/59158ddff375c522128c49b456723733050953df)
- standard --fix [`1e2414c`](https://github.com/bcomnes/jsonfeed-to-atom/commit/1e2414cbf696da89ba01dcc42c55c9625f430cf3)

## [v1.2.2](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.2.1...v1.2.2) - 2020-09-07

### Commits

- add funding [`c665ec2`](https://github.com/bcomnes/jsonfeed-to-atom/commit/c665ec205b6f93f2697596e1c5cb438f42213ab8)
- Create FUNDING.yml [`8696871`](https://github.com/bcomnes/jsonfeed-to-atom/commit/8696871b052ebf7d6b6906432f700d1a179ff759)
- chore: add prepublish step [`d51470f`](https://github.com/bcomnes/jsonfeed-to-atom/commit/d51470f1f5ad63c0fe5a46c9fbeddb1023535ede)

## [v1.2.1](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.2.0...v1.2.1) - 2020-09-07

### Commits

- chore: add autochangelog [`c7cc9be`](https://github.com/bcomnes/jsonfeed-to-atom/commit/c7cc9be743f850f8832adcd693e5caf153b9e08b)

## [v1.2.0](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.1.4...v1.2.0) - 2020-09-07

### Merged

- Bump actions/checkout from v1 to v2.3.2 [`#21`](https://github.com/bcomnes/jsonfeed-to-atom/pull/21)
- Bump actions/setup-node from v1 to v2.1.1 [`#22`](https://github.com/bcomnes/jsonfeed-to-atom/pull/22)
- Bump tape from 4.13.3 to 5.0.1 [`#20`](https://github.com/bcomnes/jsonfeed-to-atom/pull/20)

### Commits

- chore: update CI infrastructure [`908627b`](https://github.com/bcomnes/jsonfeed-to-atom/commit/908627bce56cdc441c33bcc324f202170a9104de)
- chore: update snapshots [`f1cfb43`](https://github.com/bcomnes/jsonfeed-to-atom/commit/f1cfb437e3f91e9b7b39a3ac3bd198d644cdb812)
- chore: clean up ci [`504f72d`](https://github.com/bcomnes/jsonfeed-to-atom/commit/504f72d6adffd9e74565bff6697630aa724911b4)

## [v1.1.4](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.1.3...v1.1.4) - 2020-08-13

### Merged

- fix options (closes #17) [`#18`](https://github.com/bcomnes/jsonfeed-to-atom/pull/18)
- Update nyc to the latest version 🚀 [`#10`](https://github.com/bcomnes/jsonfeed-to-atom/pull/10)
- Update xmlbuilder to the latest version 🚀 [`#12`](https://github.com/bcomnes/jsonfeed-to-atom/pull/12)
- Update dependencies to enable Greenkeeper 🌴 [`#9`](https://github.com/bcomnes/jsonfeed-to-atom/pull/9)

### Fixed

- Merge pull request #18 from Zambonifofex/master [`#17`](https://github.com/bcomnes/jsonfeed-to-atom/issues/17)

### Commits

- deps [`56177e4`](https://github.com/bcomnes/jsonfeed-to-atom/commit/56177e4505838ac25b6c347296c00a20fdda02e1)
- chore(package): update dependencies [`4955d8a`](https://github.com/bcomnes/jsonfeed-to-atom/commit/4955d8aab04f3297e53072e94cb367af7c8162de)
- fix options [`cf5f6a9`](https://github.com/bcomnes/jsonfeed-to-atom/commit/cf5f6a9b2fd55454d98f8e7f930be39b10f1a00f)

## [v1.1.3](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.1.2...v1.1.3) - 2018-07-13

### Merged

- Add &lt;logo&gt; to output XML [`#7`](https://github.com/bcomnes/jsonfeed-to-atom/pull/7)
- Use built-in String.prototype.trim() [`#6`](https://github.com/bcomnes/jsonfeed-to-atom/pull/6)

### Commits

- Add reference feeds [`5f38e96`](https://github.com/bcomnes/jsonfeed-to-atom/commit/5f38e96b7752ba896554c8a8569f4fc3bf3b616b)
- Delete df.html [`563d372`](https://github.com/bcomnes/jsonfeed-to-atom/commit/563d372480f4375a45aa0d06e94cd76160abe699)
- Changelog [`d8675ed`](https://github.com/bcomnes/jsonfeed-to-atom/commit/d8675ed4e70c3b26c354f967de6b51dc6f0a5b87)

## [v1.1.2](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.1.1...v1.1.2) - 2018-05-25

### Commits

- Update snapshots [`2f28552`](https://github.com/bcomnes/jsonfeed-to-atom/commit/2f28552fe6c296366021e7c52450522ab539e254)
- attachements should map to enclosure attributes [`67ed0f7`](https://github.com/bcomnes/jsonfeed-to-atom/commit/67ed0f7134cae6d1b67cd3591fe80d7589962d52)
- changelog [`b5b6cc7`](https://github.com/bcomnes/jsonfeed-to-atom/commit/b5b6cc7120f3249680e9f435ef72098d182393f4)

## [v1.1.1](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.1.0...v1.1.1) - 2018-04-15

### Commits

- Fix tests on release [`5c3d616`](https://github.com/bcomnes/jsonfeed-to-atom/commit/5c3d6163f6c15050196dda5e3df1d2602e8cd209)

## [v1.1.0](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.0.3...v1.1.0) - 2018-04-15

### Commits

- More coverage [`dd37af9`](https://github.com/bcomnes/jsonfeed-to-atom/commit/dd37af9cab58220f32e7d3b53895ea06b03877d4)
- Cover it all! [`2553da7`](https://github.com/bcomnes/jsonfeed-to-atom/commit/2553da77e0c3c792cb6fe63f8e41994d69f799b2)
- Add atom feed url function option [`ead6b71`](https://github.com/bcomnes/jsonfeed-to-atom/commit/ead6b71f33c31986bb0d4fec46c709e8df55480e)

## [v1.0.3](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.0.2...v1.0.3) - 2018-04-15

### Commits

- Update snapshot and post version [`553fb35`](https://github.com/bcomnes/jsonfeed-to-atom/commit/553fb35f6013676d6d507b50ce19304c5610f967)
- JSON feed icon [`fa0054e`](https://github.com/bcomnes/jsonfeed-to-atom/commit/fa0054e7358fb4a9681e85353f8cc9d53f020fcd)
- Add icon [`311e1a7`](https://github.com/bcomnes/jsonfeed-to-atom/commit/311e1a755e09a4fca74b57b59660856f02c24c3d)

## [v1.0.2](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.0.1...v1.0.2) - 2018-04-15

### Commits

- Playing around with JSDoc [`9b0ec99`](https://github.com/bcomnes/jsonfeed-to-atom/commit/9b0ec99116a5545d53e3817ea9b3e72ba91fa7ae)
- Fix failing test [`3dd8296`](https://github.com/bcomnes/jsonfeed-to-atom/commit/3dd8296a99d79b011cb770f494da64f0bd159bfe)

## [v1.0.1](https://github.com/bcomnes/jsonfeed-to-atom/compare/v1.0.0...v1.0.1) - 2018-04-14

### Commits

- Deps [`42e8b06`](https://github.com/bcomnes/jsonfeed-to-atom/commit/42e8b06cd79e5a7d71f6c3be6a3806559b8b6a81)
- Remove the xml:base attributes [`be634df`](https://github.com/bcomnes/jsonfeed-to-atom/commit/be634df4c88ad3610af0ee5fce6d591b2bf3274e)
- Fix author and external_url mapping [`7c48f3d`](https://github.com/bcomnes/jsonfeed-to-atom/commit/7c48f3d8bb5e3940efeea8f97e34d3014e44df58)

## v1.0.0 - 2018-04-14

### Commits

- Initial commit [`92b4f0d`](https://github.com/bcomnes/jsonfeed-to-atom/commit/92b4f0da033d64cd4fc3fd17662cf1dc95a53469)
- Add coverage reporting [`b380e28`](https://github.com/bcomnes/jsonfeed-to-atom/commit/b380e28ed69d494a37e8080c53cea2742e39ab3c)
- Initial commit [`cac89cc`](https://github.com/bcomnes/jsonfeed-to-atom/commit/cac89ccf444b0c904daea21044f3324cef30275f)
