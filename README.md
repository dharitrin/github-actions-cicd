# orders-api

[![CI](https://github.com/dharitrin/orders-api/actions/workflows/ci.yml/badge.svg)](https://github.com/dharitrin/orders-api/actions/workflows/ci.yml)

small express service. the point of the repo is the ci/cd setup.

- `ci.yml` — lint + test on node 18/20/22
- `docker.yml` — build + push to ghcr (sha + latest)
- `cd.yml` — staging auto, prod behind manual approval
- `codeql.yml` — weekly security scan

```bash
npm ci && npm test && npm start
```
