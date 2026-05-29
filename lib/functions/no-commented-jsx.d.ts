import type { RuleModule } from '@typescript-eslint/utils/ts-eslint';
type Options = [
    {
        ignorePattern?: string;
    }
];
declare const noCommentedJsx: RuleModule<'commentedJsx' | 'invalidIgnorePattern', Options>;
export default noCommentedJsx;
