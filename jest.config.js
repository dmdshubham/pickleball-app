const { defaults } = require('jest-config');

module.exports = {
  preset: 'react-native',
  transformIgnorePatterns: [
    'node_modules/(?!(react-native' +
      '|@react-native' +
      '|@react-native-community' +
      '|react-navigation' +
      '|@react-navigation' +
      '|.pnpm' +
      '|react-native-screens' +
      '|react-native-reanimated' +
      '|react-native-linear-gradient' +
      '|@fortawesome'+
      '|react-native-fontawesome' +
      '|react-native-gesture-handler' +
      '|invariant' +
      '|react-native/Libraries/' +
      '|react-native-gesture-handler' +
      '|@react-navigation+core' +
      ')/)',
  ],
  testMatch: ['<rootDir>/**/?(*.)(test|spec).{ts,tsx}'],
  moduleNameMapper: {},
  coverageProvider: 'v8',
  // TODO: Revisit ignore components after Library upgrade.
  collectCoverageFrom: [
    'src/**/**.{ts,tsx}',
  ],
  // NOTE: In our current CI setup, the standard is 80% of pure line coverage
  coverageThreshold: {
    global: {
      statements: 75,
      lines: 75,
      // branches: 80,
      // functions: 80,
    },
  },
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
  },
  setupFiles: ['<rootDir>/jest/setup.js'],
}