import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Input from '../../../../components/TextInput';
import Button from '../../../../components/Button';
import { ButtonRole, Color } from '../../../../constants/common';
import { LOGIN_IN, SIGNUP_EMAIL } from '../../../../constants/screens';
import TextWrapper from '../../../../components/TextWrapper';
import {
  isEmailValid,
  openPickleballWebsite,
} from '../../../../utils/authUtils';
import { createStyles, styles } from './styles';
import LoginEmailHeader from './LoginEmailHeader';
import LoginFooterLink from './FooterLoginLink';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import { useValidEmail } from '@redux/hooks/useValidEmail';
import { LOGIN_WITH_PASSWORD } from '@constants/screens';
import { navigate, replace } from '@utils/navUtils';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { KeyboardType } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';

const Login = () => {
  const [emailVal, setEmail] = useState('');
  const [error, setError] = useState<unknown | string>(null);

  const { emailLookUp, loading, data, clearData } = useValidEmail();
  const userProps = useUserTrackingProps();

  const dispatch = useDispatch();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  useEffect(() => {
    if (data?.found === true) {
      navigate(LOGIN_WITH_PASSWORD, { email: emailVal });
    } else if (data?.found === false) {
      setError('InputFieldError.EMAIL_NOT_EXIST');
    }
    dispatch(clearData);
  }, [data]);

  const loginWithLink = () => {
    //will raise new PR for link screen
  };

  const openPickleball = () => {
    openPickleballWebsite();
    amplitudeTrackEvent(amplitudeEvents.PICKLEBALL_URL_CLICK, userProps, {
      screenName: LOGIN_IN,
    });
  };

  const openSignUpScreen = () => {
    replace(SIGNUP_EMAIL);
    amplitudeTrackEvent(amplitudeEvents.SIGNUP_CLICK, userProps, {
      screenName: LOGIN_IN,
    });
  };

  const handleOnChange = (value: string) => {
    setError(null);
    setEmail(value);
  };
  const { t } = useTranslation();
  const handleEmailValidation = () => {
    if (emailVal === '') {
      setError('InputFieldError.EMPTY_EMAIL');
    } else if (!isEmailValid(emailVal)) {
      setError(t('InputFieldError.VALID_EMAIL'));
    } else {
      emailLookUp(emailVal);
      amplitudeTrackEvent(amplitudeEvents.LOGIN_WITH_PASSWORD, userProps, {
        screenName: LOGIN_IN,
      });
    }
  };

  return (
    <ImageBackground>
      <View style={styles.container}>
        <KeyboardAvoidView>
          <LoginEmailHeader openPickleball={openPickleball} />

          <Input
            value={emailVal}
            onChangeText={value => handleOnChange(value)}
            placeholder={'Placeholders.ENTER_EMAIL'}
            label={'Labels.common.Email'}
            error={error}
            keyboardType={KeyboardType.EMAIL_ADDRESS}
          />
          <Button
            onPress={handleEmailValidation}
            color={
              isEmailValid(emailVal) ? theme.colors.textActive : Color.white
            }
            title={'Buttons.LOGIN_WITH_PASSWORD'}
            role={
              isEmailValid(emailVal) ? ButtonRole.primary : ButtonRole.default
            }
          />
          <TextWrapper style={styles.spaceStyle} />
          {/*This feature is currently under development and has been temporarily commented out*/}
          {/* <Button
            onPress={() => loginWithLink()}
            title={'Buttons.LOGIN_WITH_LINK'}
            role={
              isEmailValid(emailVal)
                ? ButtonRole.transparentContainerActiveGreen
                : ButtonRole.transparentContainer
            }
            color={isEmailValid(emailVal) ? Color.white : Color.dimGray}
          /> */}
          <LoginFooterLink
            openPickleball={openPickleball}
            openSignUpScreen={openSignUpScreen}
          />
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default Login;
