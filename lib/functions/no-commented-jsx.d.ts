import type { RuleModule } from '@typescript-eslint/utils/ts-eslint';
type Options = [
    {
        ignorePattern?: string;
    }
];
declare const noCommentedJsx: RuleModule<string, Options>;
export default noCommentedJsx;
