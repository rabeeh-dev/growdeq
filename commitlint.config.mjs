export default {
  extends: ["@commitlint/config-conventional"],

  plugins: [
    {
      rules: {
        "jira-key": (parsed) => {
          const header = parsed.header ?? "";

          const valid = /\s\[GROW-[1-9]\d*\]$/.test(header);

          return [valid, "Commit title must end with a Jira key such as [GROW-40]"];
        },
      },
    },
  ],

  rules: {
    "scope-empty": [2, "never"],
    "jira-key": [2, "always"],
  },
};
