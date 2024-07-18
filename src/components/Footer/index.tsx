import { StyleSheet, TextStyle } from 'react-native';
import { Color, FontSizes, FontWeight, Fonts } from '../../constants/common';
import { Labels } from '../../constants/labels';
import { openPickleballWebsite } from '../../utils/authUtils';
import Text from '../Text';
import { LOGIN_IN, SIGNUP_EMAIL } from '../../constants/screens';
import { Links } from '@constants/links';

interface FooterProps {
  content: string,
  navigation: any
}

export const baseTextStyle: TextStyle = {
  fontSize: FontSizes.fontSmall2, 
  fontFamily: Fonts.sfPro, 
  fontWeight: FontWeight.normal
};

const Footer = ( { content, navigation }: FooterProps) => {
  const openLoginScreen = () => {
    navigation.navigate(LOGIN_IN);
  };
  const isLoginScreen = (text: string) => {
    if(text?.includes(Labels.common.Log_In)) {
      return Labels.common.Log_In;
    } else if(text?.includes(Labels.common.Sign_Up)) {
      return Labels.common.Sign_Up;
    }else {
      return null;
    }

  };
  const openSignUpScreen = () => {
    navigation.navigate(SIGNUP_EMAIL);
  };

  const getActionLink = (text: string) => {    
    if (text?.includes(Labels.common.Log_In)) {
      return {
        text: Labels.common.Log_In,
        onPress: openLoginScreen,
        style: { color: Color.arcticLime, ...baseTextStyle },
      };
    } else if ((text?.includes(Labels.common.Sign_Up) || text?.includes(Labels.common.Log_In))) {
      return {
        text: isLoginScreen(text),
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
          text: Links.Pickleball_Url,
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
