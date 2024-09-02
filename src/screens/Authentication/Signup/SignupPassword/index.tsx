import React, { useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import PasswordStrengthMeter from '../components/PasswordStrengthMeter';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import SignupPasswordHeader from './SignupPasswordHeader';
import FooterSignupLink from './FooterSignupLink';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../../types/navigationTypes';
import { StackNavigationProp } from '@react-navigation/stack';
import { LOGIN_IN } from '../../../../constants/screens';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import { IconsLibrary } from '../../../../components/Icon/iconsLibrary';
import { ButtonRole, Color } from '../../../../constants/common';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import { useSignupNavigation } from '@redux/hooks/useSignupNavigation';
import { useHandleSignup } from '@redux/hooks/useHandleSignup';
import PasswordInput from '@components/PasswordInput';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const SignupPassword = ({ route }) => {
  const navigation = useNavigation<NavigationProp>();

  const [toggleEyePassword, setToggleEyePassword] = useState(true);
  const [toggleEyeConfirmPass, setToggleEyeConfirmPass] = useState(true);

  const {
    params: { email, firstName, surName },
  } = route;

  const {
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    inputError,
    handleContinue,
    loading,
    data,
    setError,
    passwordError,
    handleSetPassword,
    handleSetConfirmPassword,
  } = useHandleSignup({ email, firstName, surName });
  useSignupNavigation(data);
  function openSignUpScreen(): void {
    navigation.navigate(LOGIN_IN);
  }

  const handleChange = (text: string) => {
    setConfirmPassword(text);
    setError('');
  };

  const handleButtonRole = () => {
    if (password !== confirmPassword || password.length < 8) {
      return ButtonRole.default;
    } else {
      return ButtonRole.primary;
    }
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
      <View style={globalStyles.imgBgContainer}>
        <KeyboardAvoidView>
          <SignupPasswordHeader />
          <PasswordInput
            value={password}
            onChangeText={handleSetPassword}
            placeholder={Placeholders.ENTER_PASSWORD}
            handleOnPress={() => setToggleEyePassword(!toggleEyePassword)}
            iconName={
              toggleEyePassword ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
            }
            toggleEye={toggleEyePassword}
            label={Labels.common.Password}
            error={passwordError}
          />
          <PasswordStrengthMeter password={password} />
          <PasswordInput
            value={confirmPassword}
            onChangeText={handleSetConfirmPassword}
            placeholder={Placeholders.ENTER_PASSWORD}
            handleOnPress={() => setToggleEyeConfirmPass(!toggleEyeConfirmPass)}
            iconName={
              toggleEyeConfirmPass ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
            }
            toggleEye={toggleEyeConfirmPass}
            label={Labels.authentication.Confirm_Password}
            error={inputError}
          />
          <Button
            onPress={handleContinue}
            title={Buttons.CONTINUE}
            role={handleButtonRole()}
          />
          <FooterSignupLink
            openPickleballWebsite={openPickleballWebsite}
            openSignUpScreen={openSignUpScreen}
          />
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default SignupPassword;
