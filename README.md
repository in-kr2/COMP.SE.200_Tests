## COMP.SE.200 Tests [![Coverage Status](https://coveralls.io/repos/github/in-kr2/COMP.SE.200_Tests/badge.svg?branch=main)](https://coveralls.io/github/in-kr2/COMP.SE.200_Tests?branch=main)

## Scope

Tested functions: `chunk`, `clamp`, `get`, `toNumber`, `toString`, `capitalize`, `filter`, `isSymbol`, `map`, `slice`

Source files are in `src/`. Source code is not modified; defects are documented only.

## Tools

| Tool | Purpose |
|---|---|
| GitHub / GitHub Actions | Repository and CI |
| npm | Package manager |
| Mocha | Test framework |
| Chai | Assertion library |
| c8 | Coverage measurement |
| Coveralls | Coverage reporting |
| mochawesome | HTML test reports |

## Running the tests

    npm ci
    npm test              # run tests
    npm run coverage      # tests + coverage + HTML report

Reports are written to `coverage/lcov.info` and
`mochawesome-report/mochawesome.html`.


## Continuous integration

Every push runs `.github/workflows/ci.yml`: install, run tests with
coverage, upload the mochawesome report as an artifact, send coverage
to Coveralls. The build is expected to fail while open defects exist.


## License Notice

The source code located in the src/ directory was provided as part of the COMP.SE.200 course assignment (https://github.com/otula/COMP.SE.200-2024-2025-1) and is licensed under the MIT License.
The testing code, GitHub Actions configuration, and documentation created by this project team are our own work unless otherwise stated.
No ownership is claimed over the original library source code.
