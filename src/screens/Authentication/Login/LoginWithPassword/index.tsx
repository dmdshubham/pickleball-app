import React, { useState } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import ActivityIndicatorComponent from '@components/ActivityIndicator';
import LoginHeader from './LoginHeader';
import LoginFooterLink from './FooterLink';

import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import { ButtonRole, Color } from '../../../../constants/common';
import { RootStackParamList } from '../../../../types/navigationTypes';
import { SIGNUP_EMAIL } from '../../../../constants/screens';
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
import PasswordInput from '@components/PasswordInput';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const LoginWithPassword = ({ route }) => {
  const { login, loading, error, authData } = useAuth();
  const {
    params: { email },
  } = route;
  const navigation = useNavigation<NavigationProp>();
  useAuthNavigation(authData);

  const [passwordVal, setPasswordVal] = useState('');
  const [toggleEye, setToggleEye] = useState(true);
  const [inputError, setError] = useState<unknown | string>(null);

  const loginWithPassword = async () => {
    if (passwordVal === '') {
      setError(InputFieldError.EMPTY_PASSWORD);
    } else {
      const params = {
        email: email,
        password: passwordVal,
      };
      await login(params);
    }
  };

  const openPickleball = () => openPickleballWebsite();

  const openSignUpScreen = async () => {
    navigation?.navigate(SIGNUP_EMAIL);
  };
  const handleOnChange = value => {
    setError('');
    setPasswordVal(value);
  };

  return (
    <ImageBackground>
      {loading ? (
        <ActivityIndicatorComponent
          size={'large'}
          color={Color.white}
          style={globalStyles.loadingStyle}
        />
      ) : null}
      <View style={styles.container}>
        <KeyboardAvoidView>
          <LoginHeader />
          <PasswordInput
            value={passwordVal}
            onChangeText={value => handleOnChange(value)}
            placeholder={Placeholders.ENTER_PASSWORD}
            handleOnPress={() => setToggleEye(!toggleEye)}
            iconName={toggleEye ? IconsLibrary.eyeOn : IconsLibrary.eyeOff}
            toggleEye={toggleEye}
            label={Labels.common.Password}
            error={inputError}
          />
          <Button
            onPress={() => loginWithPassword()}
            color={
              isPasswordValid(passwordVal) ? Color.chineseBlack : Color.white
            }
            title={Buttons.CONTINUE}
            role={
              isPasswordValid(passwordVal)
                ? ButtonRole.primary
                : ButtonRole.default
            }
          />
          <LoginFooterLink
            openPickleball={openPickleball}
            openSignUpScreen={openSignUpScreen}
          />
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default LoginWithPassword;
