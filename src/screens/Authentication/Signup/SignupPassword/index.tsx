import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import PasswordStrengthMeter from '../components/PasswordStrengthMeter';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import SignupPasswordHeader from './SignupPasswordHeader';
import FooterSignupLink from './FooterSignupLink';
import {
  BOTTOM_TAB,
  LOGIN_IN,
  LOGIN_WITH_PASSWORD,
} from '../../../../constants/screens';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import { IconsLibrary } from '../../../../components/Icon/iconsLibrary';
import { ButtonRole, Color, Length } from '../../../../constants/common';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import { useSignupNavigation } from '@redux/hooks/useSignupNavigation';
import { useHandleSignup } from '@redux/hooks/useHandleSignup';
import PasswordInput from '@components/PasswordInput';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import { useChangePassword } from '@redux/hooks/useChangePassword';
import { navigate, replace } from '@utils/navUtils';
import { useSsoForgotPassword } from '@redux/hooks/useSsoForgotPassword';
import { emailId } from '@screens/ResetPasswordEmailLink';
import { useTheme } from '@styles/theme/ThemeProvider';

const SignupPassword = ({ route }) => {
  const [toggleEyePassword, setToggleEyePassword] = useState(true);
  const [toggleEyeConfirmPass, setToggleEyeConfirmPass] = useState(true);
  const { callResetChangeUserPassword, ssoForgotPasswordData } =
    useSsoForgotPassword();

  const {
    params: { email, firstName, surName, changePassword, secret },
  } = route;
  const { theme } = useTheme();
  useEffect(() => {
    if (ssoForgotPasswordData?.success) {
      replace(LOGIN_WITH_PASSWORD, { email: emailId, password });
      callResetChangeUserPassword();
    }
  }, [ssoForgotPasswordData]);

  const {
    password,
    confirmPassword,
    inputError,
    handleContinue,
    loading,
    data,
    passwordError,
    handleSetPassword,
    handleSetConfirmPassword,
  } = useHandleSignup({ email, firstName, surName, changePassword, secret });

  useSignupNavigation({ data, email, firstName, surName, password });

  const openSignUpScreen = () => {
    navigate(LOGIN_IN);
  };

  const handleButtonRole = () => {
    if (changePassword) {
      if (password && confirmPassword) {
        return ButtonRole.primary;
      } else {
        return ButtonRole.default;
      }
    } else {
      if (password !== confirmPassword || password.length < 8) {
        return ButtonRole.default;
      } else {
        return ButtonRole.primary;
      }
    }
  };

  const getColor = () => {
    if (changePassword) {
      if (password && confirmPassword) {
        return true;
      } else {
        return false;
      }
    } else {
      if (password !== confirmPassword || password.length < Length.length8) {
        return false;
      } else {
        return true;
      }
    }
  };

  return (
    <ImageBackground>
      <ActivityIndicatorComponent visible={loading} />
      <View style={globalStyles.imgBgContainer}>
        <KeyboardAvoidView>
          <SignupPasswordHeader changePassword={changePassword} />
          <PasswordInput
            value={password}
            onChangeText={handleSetPassword}
            placeholder={
              changePassword
                ? 'Labels.resetPassword.New_Password_Header'
                : 'Placeholders.ENTER_PASSWORD'
            }
            handleOnPress={() => setToggleEyePassword(!toggleEyePassword)}
            iconName={
              toggleEyePassword ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
            }
            toggleEye={toggleEyePassword}
            label={
              changePassword
                ? 'Labels.common.newPassword'
                : 'Labels.common.Password'
            }
            error={passwordError}
          />
          <PasswordStrengthMeter password={password} />
          <PasswordInput
            value={confirmPassword}
            onChangeText={handleSetConfirmPassword}
            placeholder={
              changePassword
                ? 'Placeholders.ENTER_CONFIRM_PASSWORD'
                : 'Placeholders.ENTER_PASSWORD'
            }
            handleOnPress={() => setToggleEyeConfirmPass(!toggleEyeConfirmPass)}
            iconName={
              toggleEyeConfirmPass ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
            }
            toggleEye={toggleEyeConfirmPass}
            label={
              changePassword
                ? 'Labels.common.newPassword'
                : 'Labels.authentication.Confirm_Password'
            }
            error={inputError}
          />

          <Button
            onPress={handleContinue}
            title={'Buttons.CONTINUE'}
            role={handleButtonRole()}
            color={getColor() ? theme.colors.textActive : Color.white}
          />
          {!changePassword ? (
            <FooterSignupLink
              openPickleballWebsite={openPickleballWebsite}
              openSignUpScreen={openSignUpScreen}
            />
          ) : null}
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default SignupPassword;
