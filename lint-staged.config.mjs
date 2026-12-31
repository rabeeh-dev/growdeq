export default {
  "services/*/src/**/*.ts": ["eslint --fix --max-warnings 0", "prettier --write"],

  "*.{js,mjs,cjs,jsx,tsx,json,md,yml,yaml}": ["prettier --write"],

  "services/ai-assistant/**/*.py": [
    "uv --directory services/ai-assistant run --locked ruff check --fix",
    "uv --directory services/ai-assistant run --locked ruff format",
  ],
};
