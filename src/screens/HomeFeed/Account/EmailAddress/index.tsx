import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import Header from '@components/Header';
import { IconsLibrary } from '@components/Icon/iconsLibrary';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import PasswordInput from '@components/PasswordInput';
import { ButtonRole, Color } from '@constants/common';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import { BOTTOM_TAB } from '@constants/screens';
import { useChangePassword } from '@redux/hooks/useChangePassword';
import { useSignupNavigation } from '@redux/hooks/useSignupNavigation';
import { resetData } from '@redux/reducers/changePasswordSlice';
import PasswordStrengthMeter from '@screens/Authentication/Signup/components/PasswordStrengthMeter';
import SignupPasswordHeader from '@screens/Authentication/Signup/SignupPassword/SignupPasswordHeader';
import globalStyles from '@styles/globalStyles';
import { replace } from '@utils/navUtils';
import { useEffect, useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import { useDispatch } from 'react-redux';

const ChangeEmail = () => {
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [toggleEyePassword, setToggleEyePassword] = useState(true);
  const [toggleEyeConfirmPass, setToggleEyeConfirmPass] = useState(true);
  const { changePasswordData } = useChangePassword();
  const dispatch = useDispatch();
  useEffect(() => {
    if (changePasswordData?.success) {
      replace(BOTTOM_TAB);
      dispatch(resetData());
    }
  }, [changePasswordData]);

  // const {
  //   params: { email, firstName, surName, changePassword },
  // } = route;
  // const {
  //   password,
  //   confirmPassword,
  //   inputError,
  //   handleContinue,
  //   loading,
  //   data,
  //   passwordError,
  //   handleSetPassword,
  //   handleSetConfirmPassword,
  // } = useHandleSignup({ email, firstName, surName, changePassword });

  //   useSignupNavigation(data);

  const openSignUpScreen = () => {
    // navigate(LOGIN_IN);
  };

  const handleButtonRole = () => {
    if (password && confirmPassword) {
      return ButtonRole.primary;
    } else {
      return ButtonRole.default;
    }
  };
  const handleSetPassword = (val: string) => {
    setPassword(val);
  };

  const handleSetNewPassword = (val: string) => {
    setNewPassword(val);
  };

  const handleSetConfirmPassword = (val: string) => {
    setConfirmPassword(val);
  };

  return (
    <SafeAreaView>
      <View>
        <Header title={Labels.myAccount.changePassword} goBack={{}} />
        <ActivityIndicatorComponent
          size="large"
          color={Color.white}
          visible={false}
        />
        <View style={globalStyles.imgBgContainer}>
          <KeyboardAvoidView>
            <PasswordInput
              value={password}
              onChangeText={handleSetPassword}
              placeholder={Placeholders.ENTER_CURRENT_PASSWORD}
              handleOnPress={() => setToggleEyePassword(!toggleEyePassword)}
              iconName={
                toggleEyePassword ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
              }
              toggleEye={toggleEyePassword}
              label={Labels.common.currentPassword}

              // error={passwordError}
            />

            <PasswordInput
              value={confirmPassword}
              onChangeText={handleSetNewPassword}
              placeholder={Placeholders.ENTER_NEW_PASSWORD}
              handleOnPress={() =>
                setToggleEyeConfirmPass(!toggleEyeConfirmPass)
              }
              iconName={
                toggleEyeConfirmPass ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
              }
              toggleEye={toggleEyeConfirmPass}
              label={Labels.common.newPassword}
              // error={inputError}
            />
            <PasswordStrengthMeter password={password} />
            <PasswordInput
              value={confirmPassword}
              onChangeText={handleSetConfirmPassword}
              placeholder={Placeholders.ENTER_CONFIRM_PASSWORD}
              handleOnPress={() =>
                setToggleEyeConfirmPass(!toggleEyeConfirmPass)
              }
              iconName={
                toggleEyeConfirmPass ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
              }
              toggleEye={toggleEyeConfirmPass}
              label={Labels.common.confirmPassword}
              //   error={inputError}
            />
            {/* {changePassword ? (
              <PasswordStrengthMeter password={confirmPassword} />
            ) : null} */}
            {/* <Button
              onPress={handleContinue}
              title={Buttons.CONTINUE}
              role={handleButtonRole}
            />
            {!changePassword ? (
              <FooterSignupLink
                openPickleballWebsite={openPickleballWebsite}
                openSignUpScreen={openSignUpScreen}
              />
            ) : null} */}
            <View style={{ position: 'absolute', bottom: 100 }}>
              <Button
                title={Labels.authentication.Reset_Password}
                role={ButtonRole.primary}
              />
            </View>
          </KeyboardAvoidView>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ChangeEmail;
