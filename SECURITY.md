# Security policy

## Scope

Please report vulnerabilities affecting AppAnvil's current main branch and published web application, including script generation, package-ID validation, command injection, misleading package or publisher mappings, dependency integrity and unsafe handling of browser data. Vulnerabilities in third-party applications themselves should be reported to their vendors.

## Reporting

Use the repository's Security tab and its private vulnerability reporting option if available: https://github.com/ceskasc/appanvil/security/advisories

If private reporting is unavailable, open a minimal issue asking for a private reporting channel without including exploit details, secrets or personal information. Include affected versions or commit, platform, expected and actual behavior, reproducible steps and potential impact in the private report.

The maintainer will triage reports as availability permits. There is no guaranteed response time or bug bounty.

## Safe testing

Use a disposable environment and fake package managers for script tests. Do not run experiments on other people's systems, download untrusted installers, or publish sensitive proof-of-concept details before a fix can be discussed.

AppAnvil generates scripts for user review; it does not host or automatically execute third-party installers. Users should inspect the generated script and verify package sources before running it. Native installations require the appropriate package manager and permissions.
