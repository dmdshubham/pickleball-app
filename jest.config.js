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
  collectCoverageFrom: [
    'src/**/**.{ts,tsx}',
  ],
  // standard is 80% of pure line coverage
  coverageThreshold: {
    global: {
      statements: 75,
    },
  },
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
  },
  setupFiles: ['<rootDir>/jest/setup.js'],
}