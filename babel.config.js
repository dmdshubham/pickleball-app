module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@components': './src/components',
          '@screens': './src/screens',
          '@assets': './src/assets',
          '@constants': './src/constants',
          '@enums': './src/enums',
          '@hooks': './src/hooks',
          '@locales': './src/locales',
          '@navigation': './src/navigation',
          '@redux': './src/redux',
          '@styles': './src/styles',
          '@types': './src/types',
          '@utils': './src/utils',
          '@apis': './src/apis',
          '@analytics': './src/analytics',
          // Add more aliases as needed
        },
      },
    ],
    'react-native-reanimated/plugin',
    '@babel/plugin-transform-export-namespace-from'
  ],
};
