import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Input from '../../../../components/TextInput';
import Button from '../../../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { ButtonRole, Color } from '../../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../../types/navigationTypes';
import { SIGNUP_EMAIL } from '../../../../constants/screens';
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
import { loginWithPassword } from '../hooks/useLoginWithPassword';
import { useValidEmail } from '@redux/hooks/useValidEmail';
import { LOGIN_WITH_PASSWORD } from '@constants/screens';
import { InputFieldError } from '@constants/labels';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const Login = () => {
  const navigation = useNavigation<NavigationProp>();

  const [emailVal, setEmail] = useState('');
  const [error, setError] = useState<unknown | string>(null);

  const { emailLookUp, loading, data} = useValidEmail();

  useEffect(()=>{
    if (data?.found === true) {
      navigation.navigate(LOGIN_WITH_PASSWORD, { email: emailVal });
    } else if (data?.found === false) {
      setError(InputFieldError.EMAIL_NOT_EXIST);
    }
  },[data]);

  const loginWithLink = () => {
    //will raise new PR for link screen
  };

  const openPickleball = () => openPickleballWebsite();

  const openSignUpScreen = () => {
    navigation?.navigate(SIGNUP_EMAIL);
  };

  const handleOnChange = (value: string) => {
    setError(null);
    setEmail(value);
  };

  const handleEmailValidation = () => {
    if (emailVal === '') {
      setError(InputFieldError.EMPTY_EMAIL);
    } else if (!isEmailValid(emailVal)) {
      setError(InputFieldError.VALID_EMAIL);
    } else {
      emailLookUp(emailVal);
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
            placeholder={Placeholders.ENTER_EMAIL}
            label={Labels.common.Email}
            error={error}
          />
          <Button
            onPress={() => {
              handleEmailValidation();
            }
          }
            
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
