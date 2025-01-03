import React, { useRef, useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ButtonRole, Color } from '../../../../constants/common';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels } from '../../../../constants/labels';
import {
  LOGIN_WITH_PASSWORD,
  RESET_PASSWORD,
  SIGNUP_ACCOUNT_EXIST,
  SIGNUP_EMAIL,
} from '../../../../constants/screens';
import { baseTextStyle } from '../../../../components/Footer';
import {
  isPasswordValid,
  openPickleballWebsite,
} from '../../../../utils/authUtils';
import { Links } from '@constants/links';
import { styles } from './styles';
import { useTranslation } from 'react-i18next';
import Input from '@components/TextInput';
import { KeyboardType } from '@enums/ENUM';
import PasswordInput from '@components/PasswordInput';
import { IconsLibrary } from '@components/Icon/iconsLibrary';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useAuth } from '@redux/hooks/useAuth';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useAuthNavigation } from '@redux/hooks/useAuthNavigation';
import { navigate, popToTop } from '@utils/navUtils';
import LoginFooterLink from '@screens/Authentication/Login/LoginWithPassword/FooterLink';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';

const SignupAccountExist = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { email } = route.params;
  const [passwordVal, setPasswordVal] = useState<string>('');
  const [toggleEye, setToggleEye] = useState<boolean>(true);
  const [inputError, setPasswordError] = useState<unknown | string>(null);
  const userProps = useUserTrackingProps();
  const passwordInputRef = useRef(null);

  const openPickleballDotCom = () => openPickleballWebsite();
  const { login, loading, authData } = useAuth();
  useAuthNavigation(authData);

  const handleOnChangePassword = (value: string) => {
    setPasswordError('');
    setPasswordVal(value);
  };
  const openPickleball = () => openPickleballWebsite();

  const { t } = useTranslation();

  const openResetPasswordScreen = async () => {
    navigate(RESET_PASSWORD);
    amplitudeTrackEvent(amplitudeEvents.RESET_PASSWORD, userProps, {
      screenName: SIGNUP_ACCOUNT_EXIST,
    });
  };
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
      amplitudeTrackEvent(amplitudeEvents.LOGIN_CLICK, userProps, {
        screenName: SIGNUP_ACCOUNT_EXIST,
        email: email,
      });
    }
  };
  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <ActivityIndicatorComponent visible={loading} />
        <KeyboardAvoidView>
          <Text
            style={globalStyles.primaryText}
            content={t('Labels.authentication.Account_Exist_I')}
          />
          <TextWrapper>
            <Text
              content={t('Labels.authentication.Account_Exist_II')}
              links={[
                {
                  text: t('Labels.common.Not_My_Account'),
                  onPress: popToTop,
                  style: { color: Color.arcticLime },
                },
              ]}
              style={globalStyles.subHeading}
            />
          </TextWrapper>
          <Input
            value={email}
            placeholder={'Placeholders.ENTER_EMAIL'}
            label={'Labels.common.Email'}
            keyboardType={KeyboardType.EMAIL_ADDRESS}
            editable={false}
          />
          <PasswordInput
            value={passwordVal}
            onChangeText={value => handleOnChangePassword(value)}
            placeholder={'Placeholders.ENTER_PASSWORD'}
            handleOnPress={() => setToggleEye(!toggleEye)}
            iconName={toggleEye ? IconsLibrary.eyeOn : IconsLibrary.eyeOff}
            toggleEye={toggleEye}
            label={'Labels.common.Password'}
            error={inputError}
          />
          <Button
            color={
              isPasswordValid(passwordVal) ? Color.chineseBlack : Color.white
            }
            onPress={loginWithPassword}
            title={'Buttons.LOGIN'}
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

export default SignupAccountExist;
