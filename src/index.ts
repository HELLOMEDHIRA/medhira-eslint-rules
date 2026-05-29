import { noCommentedJsx } from './functions';

const plugin = {
  rules: {
    'no-commented-jsx': noCommentedJsx,
  },
  configs: {
    recommended: {
      rules: {
        'no-commented-jsx': 'error',
      },
    },
    'flat/recommended': {
      name: 'medhira-eslint-rules/flat/recommended',
      rules: {
        'medhira-eslint-rules/no-commented-jsx': 'error',
      },
    },
  },
};

export = plugin;
