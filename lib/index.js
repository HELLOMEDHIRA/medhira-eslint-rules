"use strict";
const functions_1 = require("./functions");
const plugin = {
    rules: {
        'no-commented-jsx': functions_1.noCommentedJsx,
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
module.exports = plugin;
