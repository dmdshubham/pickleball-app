import React, { useRef, useState } from 'react';
import { View } from 'react-native';

import ActivityIndicatorComponent from '@components/ActivityIndicator';
import LoginHeader from './LoginHeader';
import LoginFooterLink from './FooterLink';

import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import { ButtonRole, Color } from '../../../../constants/common';
import {
  LOGIN_WITH_PASSWORD,
  RESET_PASSWORD,
  SIGNUP_EMAIL,
} from '../../../../constants/screens';
import {
  Buttons,
  InputFieldError,
  Labels,
  Placeholders,
} from '../../../../constants/labels';
import {
  isPasswordValid,
  openPickleballWebsite,
} from '../../../../utils/authUtils';
import { IconsLibrary } from '../../../../components/Icon/iconsLibrary';
import { styles } from './styles';
import { useAuth } from '@redux/hooks/useAuth';
import { useAuthNavigation } from '@redux/hooks/useAuthNavigation';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import { navigate } from '@utils/navUtils';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import PasswordInput from '@components/PasswordInput';
import { useTheme } from '@styles/theme/ThemeProvider';

const LoginWithPassword = ({ route }) => {
  const { login, loading, authData } = useAuth();
  const {
    params: { email, password },
  } = route;
  const { theme } = useTheme();
  useAuthNavigation(authData);

  const passwordInputRef = useRef(null);

  const [passwordVal, setPasswordVal] = useState<string | undefined>(
    password ? password : '',
  );
  const [toggleEye, setToggleEye] = useState(true);
  const [inputError, setError] = useState<unknown | string>(null);
  const userProps = useUserTrackingProps();

  const loginWithPassword = async () => {
    passwordInputRef.current?.blur();
    if (passwordVal === '') {
      setError('InputFieldError.EMPTY_PASSWORD');
    } else {
      const params = {
        email: email,
        password: passwordVal,
      };
      await login(params);
      amplitudeTrackEvent(amplitudeEvents.CONTINUE, userProps, {
        screenName: LOGIN_WITH_PASSWORD,
        email: email,
      });
    }
  };

  const openPickleball = () => openPickleballWebsite();

  const openResetPasswordScreen = async () => {
    navigate(RESET_PASSWORD, { email: email });
    amplitudeTrackEvent(amplitudeEvents.RESET_PASSWORD, userProps, {
      screenName: LOGIN_WITH_PASSWORD,
    });
  };
  const handleOnChange = (value: string) => {
    setError('');
    setPasswordVal(value);
  };

  return (
    <ImageBackground>
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.container}>
        <KeyboardAvoidView>
          <LoginHeader />
          <PasswordInput
            ref={passwordInputRef}
            value={passwordVal}
            onChangeText={value => handleOnChange(value)}
            placeholder={'Placeholders.ENTER_PASSWORD'}
            handleOnPress={() => setToggleEye(!toggleEye)}
            iconName={toggleEye ? IconsLibrary.eyeOn : IconsLibrary.eyeOff}
            toggleEye={toggleEye}
            label={'Labels.common.Password'}
            error={inputError}
          />
          <Button
            onPress={loginWithPassword}
            color={
              isPasswordValid(passwordVal)
                ? theme.colors.text
                : theme.colors.textActive
            }
            title={'Buttons.CONTINUE'}
            role={ButtonRole.primary}
          />
          <LoginFooterLink
            openPickleball={openPickleball}
            openSignUpScreen={openResetPasswordScreen}
          />
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default LoginWithPassword;
