---
name: AI Output Verification
about: Checklist for reviewing and QA-testing AI-generated code or changes
title: "[AI-QA] "
labels: qa-review
---

## AI-Assisted Change Summary
Describe the feature, refactor, or fix generated with an AI coding assistant.

## Prompt / Intent vs. Actual Implementation
- Does the generated code match the intended business logic?
- Are there silent fallbacks, hardcoded placeholders, or unvalidated client inputs?

## Edge Cases & Failure Modes Checked
- [ ] Empty, null, or malformed inputs handled explicitly
- [ ] Error paths return accurate HTTP/UI states (no silent failures)
- [ ] Auth / RLS / access boundaries respected
- [ ] No regressions in existing user flows
