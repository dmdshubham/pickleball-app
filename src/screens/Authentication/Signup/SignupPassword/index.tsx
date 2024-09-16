import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import PasswordStrengthMeter from '../components/PasswordStrengthMeter';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import SignupPasswordHeader from './SignupPasswordHeader';
import FooterSignupLink from './FooterSignupLink';
import { BOTTOM_TAB, LOGIN_IN } from '../../../../constants/screens';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import { IconsLibrary } from '../../../../components/Icon/iconsLibrary';
import { ButtonRole, Color } from '../../../../constants/common';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import { useSignupNavigation } from '@redux/hooks/useSignupNavigation';
import { useHandleSignup } from '@redux/hooks/useHandleSignup';
import PasswordInput from '@components/PasswordInput';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import { useChangePassword } from '@redux/hooks/useChangePassword';
import { navigate, replace } from '@utils/navUtils';
import { useDispatch } from 'react-redux';
import { resetData } from '@redux/reducers/changePasswordSlice';


const SignupPassword =    ({ route }) => {
  const [toggleEyePassword, setToggleEyePassword] = useState(true);
  const [toggleEyeConfirmPass, setToggleEyeConfirmPass] = useState(true);
  const { changePasswordData } = useChangePassword();
const dispatch = useDispatch()
  useEffect(() => {
  if(changePasswordData?.success) {
    replace(BOTTOM_TAB)
    dispatch(resetData())
  }
  },[changePasswordData]);

  const {
    params: { email, firstName, surName, changePassword },
  } = route;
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
  } = useHandleSignup({ email, firstName, surName, changePassword });

  useSignupNavigation(data);

  const openSignUpScreen = () => {
    navigate(LOGIN_IN);
  }

  const handleButtonRole = () => {
    if(changePassword  ) {
      if(password && confirmPassword) {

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

  return (
    <ImageBackground>
      <ActivityIndicatorComponent
        size="large"
        color={Color.white}
        visible={loading}
      />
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
            label={
              changePassword
                ? Labels.common.oldPassword
                : Labels.common.Password
            }
            error={passwordError}
          />
          {changePassword ? null : 
          <PasswordStrengthMeter password={password} />}
          <PasswordInput
            value={confirmPassword}
            onChangeText={handleSetConfirmPassword}
            placeholder={Placeholders.ENTER_PASSWORD}
            handleOnPress={() => setToggleEyeConfirmPass(!toggleEyeConfirmPass)}
            iconName={
              toggleEyeConfirmPass ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
            }
            toggleEye={toggleEyeConfirmPass}
            label={
              changePassword
                ? Labels.common.newPassword
                : Labels.authentication.Confirm_Password
            }
            error={inputError}
          />
           {changePassword ? <PasswordStrengthMeter password={confirmPassword} />: null  
          }
          <Button
            onPress={handleContinue}
            title={Buttons.CONTINUE}
            role={handleButtonRole()}
          />
         {!changePassword ? <FooterSignupLink
            openPickleballWebsite={openPickleballWebsite}
            openSignUpScreen={openSignUpScreen}
          /> : null}
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default SignupPassword;
