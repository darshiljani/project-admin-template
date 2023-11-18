// {
//   "extends": ["@commitlint/config-conventional"],
//   "rules": {
//   }
// }

module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: { 'subject-case': [0], "type-enum": [2, "always", ["build", "chore", "docs", "feat", "fix", "perf", "refactor", "revert", "style"]] },
}
