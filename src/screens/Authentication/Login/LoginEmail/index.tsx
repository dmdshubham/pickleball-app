import React, { useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Input from '../../../../components/TextInput';
import Button from '../../../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { ButtonRole, Color } from '../../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../../types/navigationTypes';
import {
  LOGIN_WITH_PASSWORD,
  SIGNUP_EMAIL,
} from '../../../../constants/screens';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import {
  isEmailValid,
  openPickleballWebsite,
} from '../../../../utils/authUtils';
import { styles } from './styles';
import LoginEmailHeader from './LoginEmailHeader';
import LoginFooterLink from './FooterLoginLink';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const Login = () => {
  const navigation = useNavigation<NavigationProp>();

  const [emailVal, setEmail] = useState('');

  const loginWithPassword = () => {
    navigation.navigate(LOGIN_WITH_PASSWORD, { email: emailVal });
  };
  const loginWithLink = () => {
    //will raise new PR for link screen
  };

  const openPickleball = () => openPickleballWebsite();

  const openSignUpScreen = () => {
    navigation?.navigate(SIGNUP_EMAIL);
  };

  return (
    <ImageBackground>
      <View style={styles.container}>
        <KeyboardAvoidView>
          <LoginEmailHeader openPickleball={openPickleball} />

          <Input
            value={emailVal}
            onChangeText={value => setEmail(value)}
            placeholder={Placeholders.ENTER_EMAIL}
            label={Labels.common.Email}
          />
          <Button
            onPress={() => loginWithPassword()}
            color={isEmailValid(emailVal) ? Color.chineseBlack : Color.white}
            title={Buttons.LOGIN_WITH_PASSWORD}
            role={
              isEmailValid(emailVal) ? ButtonRole.primary : ButtonRole.default
            }
          />
          <TextWrapper style={styles.spaceStyle} />
          <Button
            onPress={() => loginWithLink()}
            title={Buttons.LOGIN_WITH_LINK}
            role={
              isEmailValid(emailVal)
                ? ButtonRole.transparentContainerActiveGreen
                : ButtonRole.transparentContainer
            }
            color={isEmailValid(emailVal) ? Color.white : Color.dimGray}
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

export default Login;
