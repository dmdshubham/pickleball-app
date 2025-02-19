import React, { useEffect } from 'react';
import ImageBackground from '@components/ImageBackground';
import { View } from 'react-native';
import { commonStyles } from '@styles/globalStyles';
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
import { useForgotPassword } from './hooks/useForgotPassword';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useTheme } from '@styles/theme/ThemeProvider';

const ResetPassword = ({ route }) => {
  const {
    params: { email },
  } = route;
  const userProps = useUserTrackingProps();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const {
    loading,
    forgotPasswordData,
    postForgotPassword,
    callClearForgotPasswordData,
  } = useForgotPassword();
  useEffect(() => {
    callClearForgotPasswordData();
  }, []);
  useEffect(() => {
    console.log('forgotPasswordData', forgotPasswordData);
    if (forgotPasswordData?.message) {
      callClearForgotPasswordData();
      navigateToResetPasswordEmailLink(true);
    }
  }, [forgotPasswordData]);

  const navigateToResetPasswordEmailLink = (resetPassword = false) => {
    navigate(RESET_PASSWORD_EMAIL_LINK, {
      resetPassword: resetPassword,
      email: email,
    });
    amplitudeTrackEvent(amplitudeEvents.RESET_PASSWORD, userProps, {
      screenName: RESET_PASSWORD,
    });
  };

  const handleForPassword = () => {
    const params = {
      email: email,
      request_type: 'email',
    };
    postForgotPassword(params);
  };

  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <KeyboardAvoidView>
          <ResetPasswordHeader />
          <ActivityIndicatorComponent visible={loading} />
          <Button
            onPress={() => navigateToResetPasswordEmailLink(false)}
            title={'Buttons.EMAIL_SIGNIN_LINK'}
            role={ButtonRole.primary}
            color={theme.colors.textActive}
            style={globalStyles.marginBottom8}
          />
          <NoNeedToResetTxt />
          <DividerLine />
          <Button
            onPress={handleForPassword}
            title={'Buttons.RESET_PASSWORD'}
            role={ButtonRole.transparentContainerYellow}
            color={theme.colors.text}
          />
          <ResetPasswordFooter />
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default ResetPassword;
