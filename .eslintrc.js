module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
  },
  plugins: [],
  extends: [],
  rules: {
    '@typescript-eslint/*': 'off',
    'react/*': 'off',
    'no-unused-vars': 'off',
    'no-console': 'off',
  },
};
