declare const plugin: {
    rules: {
        'no-commented-jsx': import("@typescript-eslint/utils/ts-eslint").RuleModule<"invalidIgnorePattern" | "commentedJsx", [{
            ignorePattern?: string;
        }], unknown, import("@typescript-eslint/utils/ts-eslint").RuleListener>;
    };
    configs: {
        recommended: {
            rules: {
                'no-commented-jsx': string;
            };
        };
        'flat/recommended': {
            name: string;
            rules: {
                'medhira-eslint-rules/no-commented-jsx': string;
            };
        };
    };
};
export = plugin;
