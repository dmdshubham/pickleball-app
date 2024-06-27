import { StyleSheet, TextStyle } from 'react-native';
import { Color, FontSizes, FontWeight, Fonts } from '../../constants/common';
import { Labels } from '../../constants/labels';
import { openPickleballWebsite } from '../../utils/authUtils';
import Text from '../Text';

interface FooterProps {
  content: string
}

export const baseTextStyle: TextStyle = {
  fontSize: FontSizes.fontSmall2, 
  fontFamily: Fonts.sfPro, 
  fontWeight: FontWeight.normal
};

const Footer = ({ content }: FooterProps) => {
  const openLoginScreen = () => {
    // Logic to open login screen
  };

  const openSignUpScreen = () => {
    // Logic to open sign-up screen
  };

  const getActionLink = (text: string) => {
    if (text.includes(Labels.Log_In)) {
      return {
        text: Labels.Log_In,
        onPress: openLoginScreen,
        style: { color: Color.arcticLime, ...baseTextStyle },
      };
    } else if (text.includes(Labels.Sign_Up)) {
      return {
        text: Labels.Sign_Up,
        onPress: openSignUpScreen,
        style: { color: Color.arcticLime, ...baseTextStyle },
      };
    }
    return null;
  };

  const actionLink = getActionLink(content);

  return (
    <Text
      content={content}
      style={styles.footerText}
      links={[
        {
          text: Labels.Pickleball_Com,
          onPress: openPickleballWebsite,
          style: { color: Color.arcticLime, ...baseTextStyle },
        },
        actionLink,
      ].filter(Boolean)}
    />
  );
};

const styles = StyleSheet.create({
  footerText: {
    ...baseTextStyle
  },
});

export default Footer;
