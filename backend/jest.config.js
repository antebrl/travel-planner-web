/** @type {import('ts-jest').JestConfigWithTsJest} **/
module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+.tsx?$': ['ts-jest', {}],
  },
  // ignore files from test/helpers
  testPathIgnorePatterns: ['<rootDir>/test/helpers/', '/node_modules/', '/dist/'],
  coveragePathIgnorePatterns: ['<rootDir>/test/helpers/', '/node_modules/', '/dist/'],
  // Increase the default timeout for async operations (like DB setup)
  testTimeout: 120000,
};
