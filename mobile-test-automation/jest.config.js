module.exports = {
  testTimeout: 30000,
  setupFilesAfterEnv: ['<rootDir>/src/setup/jest.setup.js'],
  testMatch: ['<rootDir>/tests/**/*.test.js'],
  collectCoverage: true,
  coverageDirectory: 'coverage',
  reporters: [
    'default',
    [
      'jest-html-reporter',
      {
        pageTitle: 'Mobile Test Report',
        outputPath: './test-report.html',
        includeFailureMsg: true,
        includeSuiteFailure: true,
        includeConsoleLog: true,
        executionTimeWarningThreshold: 5
      }
    ]
  ]
};
