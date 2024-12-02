import { StyleSheet, TextStyle } from 'react-native';
import { Color, FontSizes, Fonts } from '../../constants/common';
import { Labels } from '../../constants/labels';
import { openPickleballWebsite } from '../../utils/authUtils';
import Text from '../Text';
import { LOGIN_IN, SIGNUP_EMAIL } from '../../constants/screens';
import { navigate, replace } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

interface FooterProps {
  content: string;
}

export const baseTextStyle: TextStyle = {
  fontSize: FontSizes.fontSmall2,
  fontFamily: Fonts.sfProRegular,
};

const Footer = ({ content }: FooterProps) => {
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();
  const openLoginScreen = () => {
    replace(LOGIN_IN);
    amplitudeTrackEvent(amplitudeEvents.LOGIN_CLICK, userProps);
  };
  const isLoginScreen = (text: string) => {
    if (text?.includes(t('Labels.common.Log_In'))) {
      return t('Labels.common.Log_In');
    } else if (text?.includes(t('Labels.common.Sign_Up'))) {
      return t('Labels.common.Sign_Up');
    } else {
      return null;
    }
  };
  const openSignUpScreen = () => {
    navigate(SIGNUP_EMAIL);
    amplitudeTrackEvent(amplitudeEvents.SIGNUP_CLICK, userProps);
  };

  const getActionLink = (text: string) => {
    if (text?.includes(t('Labels.common.Log_In'))) {
      return {
        text: t('Labels.common.Log_In'),
        onPress: openLoginScreen,
        style: { color: Color.arcticLime, ...baseTextStyle },
      };
    } else if (
      text?.includes(t('Labels.common.Sign_Up')) ||
      text?.includes(t('Labels.common.Log_In'))
    ) {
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
          text: t('Labels.common.Pickleball_Url'),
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
    ...baseTextStyle,
  },
});

export default Footer;
