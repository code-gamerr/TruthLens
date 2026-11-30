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

### Remaining Vulnerabilities

#### Server Dependencies (Low Risk)
- **Package:** nodemon → minimatch
- **Severity:** Moderate (DoS via globparts amplification)
- **CVE:** GHSA-g3hv-75wg-m249
- **Impact:** Development dependency only, not in production
- **Status:** Allowlisted - no upstream fix available in nodemon yet

**Reason for Allowlist:**
This is a dev-only dependency used for local development hot-reloading. The DoS vulnerability requires specially crafted glob patterns that would not occur in normal development workflows. Production builds do not include this dependency.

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
