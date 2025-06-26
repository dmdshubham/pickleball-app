import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import Header from '@components/Header';
import { IconsLibrary } from '@components/Icon/iconsLibrary';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import PasswordInput from '@components/PasswordInput';
import { ButtonRole, Color } from '@constants/common';
import { Labels } from '@constants/labels';
import PasswordStrengthMeter from '@screens/Authentication/Signup/components/PasswordStrengthMeter';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { createStyles } from '../styles';
import { goBack } from '@utils/navUtils';
import { useChangePassword } from '@redux/hooks/useChangePassword';
import { useDispatch, useSelector } from 'react-redux';
import { alertBox } from '@utils/commonUtils';
import { resetData } from '@redux/reducers/changePasswordSlice';
import { isPasswordValid } from '@utils/authUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles as createStylesEvent } from '@screens/EventsTourney/styles';
import { useTranslation } from 'react-i18next';
import Text from '@components/Text';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const ChangePassword = () => {
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [newPasswordError, setNewPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [toggleEyePassword, setToggleEyePassword] = useState(true);
  const [toggleEyeConfirmPass, setToggleEyeConfirmPass] = useState(true);
  const [toggleEyeNewPass, setToggleEyeNewPass] = useState(true);
  const { changePasswordData } = useChangePassword();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const EventTourneyStyles = createStylesEvent(theme);

  const userData = useSelector(
    (state: any) => state.reducer.getUserDetails.userData,
  );
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    if (changePasswordData?.success) {
      alertBox({
        title: Labels.myAccount.passwordChanged,
        message: Labels.myAccount.passwordChangedMessage,
      });
      goBack();
      dispatch(resetData());
    }
  }, [changePasswordData]);
  const clearError = () => {
    setPasswordError('');
    setNewPasswordError('');
    setConfirmPasswordError('');
  };
  const handleSetPassword = (val: string) => {
    clearError();
    setPassword(val);
  };

  const handleSetNewPassword = (val: string) => {
    clearError();
    setNewPassword(val);
  };

  const handleSetConfirmPassword = (val: string) => {
    clearError();
    setConfirmPassword(val);
  };
  const { changeUserPassword } = useChangePassword();
  const handleContinue = () => {
    if (password === '') {
      setPasswordError('InputFieldError.EMPTY_CURRENT_PASSWORD');
    } else if (newPassword === '') {
      setConfirmPasswordError('InputFieldError.EMPTY_NEW_PASSWORD');
    } else if (!isPasswordValid(newPassword)) {
      setNewPasswordError('InputFieldError.VALID_PASSWORD');
    } else if (newPassword !== confirmPassword) {
      setConfirmPasswordError('InputFieldError.PASSWORD_NOT_MATCH');
    } else if (newPassword.length < 8) {
      setNewPasswordError('InputFieldError.VALID_PASSWORD');
    } else if (confirmPassword === '') {
      setConfirmPasswordError('InputFieldError.EMPTY_CONFIRM_PASSWORD');
    } else {
      const params = {
        email: userData?.email,
        password: confirmPassword,
        old_password: password,
      };

      changeUserPassword(params);
    }
  };

  return (
    <View style={EventTourneyStyles.container}>
      <CommonSafeAreaView style={EventTourneyStyles.container}>
        <Header
          goBack={goBack}
          title={t('Buttons.BACK')}
          titleStyle={EventTourneyStyles.headerTitle}
          containerStyle={EventTourneyStyles.headerContainer}
        />
        <View style={styles.subView}>
          <KeyboardAvoidView>
            <Text
              content="Labels.myAccount.changePassword"
              style={styles.headerStyle}
            />
            <PasswordInput
              value={password}
              onChangeText={handleSetPassword}
              placeholder={'Placeholders.ENTER_CURRENT_PASSWORD'}
              handleOnPress={() => setToggleEyePassword(!toggleEyePassword)}
              iconName={
                toggleEyePassword ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
              }
              placeholderTextColor={Color.dimGray}
              toggleEye={toggleEyePassword}
              label={'Labels.common.currentPassword'}
              inputStyle={styles.passwordInput}
              containerStyle={styles.inputContainer}
              parentStyle={styles.parentConatiner}
              error={passwordError}
            />

            <PasswordInput
              value={newPassword}
              onChangeText={handleSetNewPassword}
              placeholder={'Placeholders.ENTER_NEW_PASSWORD'}
              handleOnPress={() => setToggleEyeNewPass(!toggleEyeNewPass)}
              iconName={
                toggleEyeNewPass ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
              }
              placeholderTextColor={Color.dimGray}
              toggleEye={toggleEyeNewPass}
              label={'Labels.common.newPassword'}
              inputStyle={styles.passwordInput}
              containerStyle={styles.inputContainer}
              parentStyle={[styles.parentConatiner, styles.newPassStyle]}
              error={newPasswordError}
            />
            <Text
              style={styles.bottomLabel}
              content={Labels.myAccount.newPassDesc}
            />
            <PasswordStrengthMeter password={newPassword} />
            <PasswordInput
              value={confirmPassword}
              onChangeText={handleSetConfirmPassword}
              placeholder={'Placeholders.ENTER_CONFIRM_PASSWORD'}
              handleOnPress={() =>
                setToggleEyeConfirmPass(!toggleEyeConfirmPass)
              }
              iconName={
                toggleEyeConfirmPass ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
              }
              placeholderTextColor={Color.dimGray}
              toggleEye={toggleEyeConfirmPass}
              label={'Labels.common.confirmPassword'}
              inputStyle={styles.passwordInput}
              containerStyle={styles.inputContainer}
              parentStyle={styles.parentConatiner}
              error={confirmPasswordError}
            />
          </KeyboardAvoidView>
        </View>
        <View style={styles.button}>
          <Button
            title={'Buttons.SAVE'}
            role={ButtonRole.primary}
            onPress={handleContinue}
          />
        </View>
        <ActivityIndicatorComponent visible={false} />
      </CommonSafeAreaView>
    </View>
  );
};

export default ChangePassword;
