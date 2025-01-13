import React from 'react';
import { Buttons } from '@constants/labels';
import ImageBackground from '@components/ImageBackground';
import { View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import Button from '@components/Button';
import { ButtonRole, Color } from '@constants/common';
import ResetPasswordHeader from './ResetHeader';
import ResetPasswordFooter from './ResetPasswordFooter';
import NoNeedToResetTxt from './NoNeedToResetTxt';
import DividerLine from './DividerLine';
import { navigate } from '@utils/navUtils';
import { RESET_PASSWORD, RESET_PASSWORD_EMAIL_LINK } from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const ResetPassword = ({ route }) => {
  const {
    params: { email },
  } = route;
  const userProps = useUserTrackingProps();

  const navigateToResetPasswordEmailLink = (resetPassword = false) => {
    navigate(RESET_PASSWORD_EMAIL_LINK, {
      resetPassword: resetPassword,
      email: email,
    });
    amplitudeTrackEvent(amplitudeEvents.RESET_PASSWORD, userProps, {
      screenName: RESET_PASSWORD,
    });
  };

  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <KeyboardAvoidView>
          <ResetPasswordHeader />
          <Button
            onPress={() => navigateToResetPasswordEmailLink(false)}
            title={'Buttons.EMAIL_SIGNIN_LINK'}
            role={ButtonRole.primary}
            color={Color.black}
            style={globalStyles.marginBottom8}
          />
          <NoNeedToResetTxt />
          <DividerLine />
          <Button
            onPress={() => navigateToResetPasswordEmailLink(true)}
            title={'Buttons.RESET_PASSWORD'}
            role={ButtonRole.transparentContainerYellow}
            color={Color.white}
          />
          <ResetPasswordFooter />
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default ResetPassword;
