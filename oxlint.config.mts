import { defineConfig } from 'oxlint'

export default defineConfig({
  plugins: ['typescript', 'import'],
  // `typescript/no-deprecated` needs type information (oxlint-tsgolint).
  options: { typeAware: true },
  categories: { correctness: 'off' },
  ignorePatterns: [
    '**/*.config.{ts,mts,cjs,js}',
    '**/gen',
    '**/generated',
    '**/builtin',
    '**/templates',
    'packages/protos',
    'packages/sdk/sync-sui-to-iota.ts'
  ],
  rules: {
    'no-array-constructor': 'error',
    'no-unused-expressions': 'error',
    'no-unused-vars': [
      'error',
      {
        args: 'none',
        caughtErrors: 'none',
        varsIgnorePattern: '^_',
        ignoreRestSiblings: true,
        fix: { imports: 'safe-fix', variables: 'off' }
      }
    ],
    'import/no-duplicates': 'warn',
    'typescript/ban-ts-comment': [
      'error',
      { 'ts-ignore': 'allow-with-description', 'ts-expect-error': 'allow-with-description' }
    ],
    'typescript/no-duplicate-enum-values': 'error',
    'typescript/no-empty-object-type': 'error',
    'typescript/no-extra-non-null-assertion': 'error',
    'typescript/no-misused-new': 'error',
    'typescript/no-namespace': 'error',
    'typescript/no-non-null-asserted-optional-chain': 'error',
    'typescript/no-require-imports': 'error',
    'typescript/no-unnecessary-type-constraint': 'error',
    'typescript/no-unsafe-declaration-merging': 'error',
    'typescript/no-unsafe-function-type': 'error',
    'typescript/no-wrapper-object-types': 'error',
    'typescript/prefer-as-const': 'error',
    'typescript/prefer-namespace-keyword': 'error',
    'typescript/triple-slash-reference': 'error'
  },
  overrides: [
    {
      files: ['**/*.{ts,tsx,mts,cts}'],
      rules: {
        'no-var': 'error',
        'prefer-const': 'error',
        'prefer-rest-params': 'error',
        'prefer-spread': 'error'
      }
    },
    {
      files: ['packages/sdk/**/*.ts'],
      rules: { 'typescript/no-deprecated': 'warn' }
    }
  ]
})
