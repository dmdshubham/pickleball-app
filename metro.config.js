const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const {
  withSentryConfig
} = require("@sentry/react-native/metro");

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  resolver: {
    extraNodeModules: {
      '@components': `${__dirname}/src/components`,
      '@screens': `${__dirname}/src/screens`,
      '@assets': `${__dirname}/src/assets`,
      '@utils': `${__dirname}/src/utils`,
      '@styles': `${__dirname}/src/styles`,
      '@hooks': `${__dirname}/src/hooks`,
      '@contexts': `${__dirname}/src/contexts`,
      '@apis': `${__dirname}/src/apis`,
      '@enums': `${__dirname}/src/enums`,
      '@constants': `${__dirname}/src/constants`,
      '@navigation': `${__dirname}/src/navigation`,
      '@locales': `${__dirname}/src/locales`,
      '@redux': `${__dirname}/src/redux`,
      '@types': `${__dirname}/src/types`,
      '@analytics': `${__dirname}/src/analytics`,
    },
  },
};

module.exports = withSentryConfig(mergeConfig(getDefaultConfig(__dirname), config));