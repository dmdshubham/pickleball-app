import { Linking } from 'react-native';

export const openEmailClient = () => {
  const email = 'akankshathakur1993@gmail.com';
  const subject = 'Hello from React Native';
  const body = 'This is a test email.';

  //   const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const url = 'mailto:gmail.com';
  Linking.canOpenURL(url)
    .then(supported => {
      if (!supported) {
        console.log('Email client not available');
      } else {
        return Linking.openURL(url);
      }
    })
    .catch(err => console.error('An error occurred', err));
};
