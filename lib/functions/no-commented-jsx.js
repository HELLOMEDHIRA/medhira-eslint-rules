"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/** Matches JSX opening, self-closing, and closing tags inside comments. */
const JSX_TAG_PATTERN = /<(?:[\w.-]+:)?[\w.-]+(?:\s[^>]*)?(?:\/>|>)|<\/[\w.-]+>|<\/>/;
function getSourceCode(context) {
    if ('sourceCode' in context && context.sourceCode) {
        return context.sourceCode;
    }
    return context.getSourceCode();
}
function parseIgnorePattern(context, pattern) {
    try {
        return new RegExp(pattern);
    }
    catch (_a) {
        context.report({
            loc: { line: 1, column: 0 },
            messageId: 'invalidIgnorePattern',
            data: { pattern },
        });
        return null;
    }
}
const noCommentedJsx = {
    meta: {
        type: 'problem',
        docs: {
            description: 'Disallow commented-out JSX elements inside JSX block comments, with optional ignore pattern.',
            url: 'https://medhira-eslint-rules.readthedocs.io/en/latest/rules/no-commented-jsx/',
        },
        schema: [
            {
                type: 'object',
                properties: {
                    ignorePattern: {
                        type: 'string',
                    },
                },
                additionalProperties: false,
            },
        ],
        messages: {
            commentedJsx: 'Avoid commenting out JSX elements. Remove or handle them properly.',
            invalidIgnorePattern: 'The "ignorePattern" option "{{pattern}}" is not a valid regular expression.',
        },
    },
    defaultOptions: [{}],
    create(context) {
        const options = context.options[0] || {};
        const ignorePattern = options.ignorePattern
            ? parseIgnorePattern(context, options.ignorePattern)
            : null;
        if (options.ignorePattern && ignorePattern === null) {
            return {};
        }
        return {
            JSXEmptyExpression(node) {
                const sourceCode = getSourceCode(context);
                const comments = sourceCode.getCommentsInside(node);
                for (const comment of comments) {
                    const commentText = comment.value.trim();
                    if (ignorePattern === null || ignorePattern === void 0 ? void 0 : ignorePattern.test(commentText)) {
                        continue;
                    }
                    if (JSX_TAG_PATTERN.test(commentText)) {
                        context.report({
                            node,
                            messageId: 'commentedJsx',
                        });
                    }
                }
            },
        };
    },
};
exports.default = noCommentedJsx;
