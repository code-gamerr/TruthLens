# Security Policy

## Known Security Issues

### Git History Contains Leaked Credentials

**Status:** Partial OpenAI API key remains in git history

**Details:**
- **Commit:** `e5546f6` and earlier commits
- **File:** `API_INTEGRATION.md` (line 93)
- **Exposed:** Partial OpenAI API key `sk-proj-fBo3BHikvt2co_3gufFgrjto1ailt4LX...`

**Mitigation:**
- ✅ Key removed from HEAD commit (`d4862de` and later)
- ✅ Owner is rotating the exposed key
- ⚠️ **Key remains in git history** - full history rewrite not performed without owner approval

**Recommendation:**
- If you have cloned this repository before the fix, the partial key may be in your local history
- The exposed key has been or is being rotated by the owner
- For future commits, ensure no secrets are committed using pre-commit hooks and secret scanning

### Remaining Vulnerabilities (Dev Dependencies Only)

#### 1. Jest Testing Framework Dependencies (19 moderate)
- **Packages:** glob, minimatch (via Jest 30.x and nodemon)
- **Severity:** Moderate (DoS via globparts amplification, AbortSignal bypass)
- **CVEs:** GHSA-g3hv-75wg-m249, GHSA-3g3m-2fjr-6pw4
- **Impact:** Development/testing dependencies only, not in production
- **Status:** Allowlisted - waiting for stable Jest release

**Affected Dependencies:**
- `glob` 9.0.0 - 13.0.7 (via Jest 30.x alpha)
- `minimatch` 7.0.0 - 11.0.0 (via glob and nodemon)
- Jest 30.x (alpha) testing framework
- nodemon (dev server)

**Reason for Allowlist:**
1. **Dev-only scope**: These packages are used exclusively for testing and development. Production builds (`npm ci --omit=dev`) do not include them.
2. **Low real-world risk**: The DoS vulnerabilities require:
   - Specially crafted glob patterns (not user input)
   - Control over filesystem traversal patterns (testing scenarios only)
   - Local development environment access
3. **No upstream fix available**: Jest 30.x is in alpha; stable Jest 29.7.0 would require downgrading and losing ES module support needed for our test suite.
4. **Mitigation**: Production deployments use `--omit=dev` flag, excluding all dev dependencies.

**Monitoring:** We will upgrade to stable Jest releases when available, which should resolve these transitive dependencies.

---

## Reporting a Vulnerability

If you discover a security vulnerability, please report it by:

1. **DO NOT** open a public GitHub issue
2. Email the repository owner directly (check GitHub profile)
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if available)

We will respond within 48 hours and work with you to address the issue.

---

## Security Best Practices

This project follows security best practices:

- ✅ No hardcoded secrets or credentials
- ✅ Environment variables for all sensitive configuration
- ✅ Fail-closed security (JWT authentication requires env var)
- ✅ Automated dependency scanning (npm audit in CI)
- ✅ Secret scanning with Gitleaks in CI/CD
- ✅ Regular dependency updates
- ✅ Honest disclosure of demo features (deepfake detection)

---

## Dependency Management

We regularly audit and update dependencies:

```bash
# Check for vulnerabilities
npm audit

# Update dependencies
npm update

# Check for outdated packages
npm outdated
```

---

## Responsible Disclosure Timeline

- **Day 0:** Vulnerability reported
- **Day 1-2:** Initial response and triage
- **Day 3-7:** Develop and test fix
- **Day 7-14:** Release fix and notify users
- **Day 30+:** Public disclosure (after users have time to update)
