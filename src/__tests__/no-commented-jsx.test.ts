import { RuleTester } from '@typescript-eslint/rule-tester';
import tsParser from '@typescript-eslint/parser';
import rule from '../functions/no-commented-jsx';

RuleTester.afterAll = () => {};

const ruleTester = new RuleTester({
  languageOptions: {
    parser: tsParser,
    parserOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      ecmaFeatures: { jsx: true },
    },
  },
});

ruleTester.run('no-commented-jsx', rule, {
  valid: [
    'const x = 1;',
    'function App() { return <div>{/* TODO: implement later */}</div>; }',
    'function App() { return <div>{/* FIXME: add handler */}</div>; }',
    {
      code: 'function App() { return <div>{/* TODO: add button later */}</div>; }',
      options: [{ ignorePattern: 'TODO|FIXME' }],
    },
    'function App() { return <div>{/* plain comment without tags */}</div>; }',
    'function App() { return <Button>Click</Button>; }',
  ],
  invalid: [
    {
      code: 'function App() { return <div>{/* <Button>Click Me</Button> */}</div>; }',
      errors: [{ messageId: 'commentedJsx' }],
    },
    {
      code: 'function App() { return <div>{/* <Button /> */}</div>; }',
      errors: [{ messageId: 'commentedJsx' }],
    },
    {
      code: 'function App() { return <div>{/* <My.Component /> */}</div>; }',
      errors: [{ messageId: 'commentedJsx' }],
    },
    {
      code: `function App() {
        return (
          <div>
            {/*
              <div>
                <Button>Click Me</Button>
              </div>
            */}
          </div>
        );
      }`,
      errors: [{ messageId: 'commentedJsx' }],
    },
    {
      code: 'function App() { return <div>{/* <Button /> */}</div>; }',
      options: [{ ignorePattern: 'TODO|FIXME' }],
      errors: [{ messageId: 'commentedJsx' }],
    },
    {
      code: 'function App() { return <div>{/* <Button /> */}</div>; }',
      options: [{ ignorePattern: '[invalid(' }],
      errors: [{ messageId: 'invalidIgnorePattern' }],
    },
  ],
});
