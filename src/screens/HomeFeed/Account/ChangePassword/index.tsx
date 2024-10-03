import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import Header from '@components/Header';
import { IconsLibrary } from '@components/Icon/iconsLibrary';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import PasswordInput from '@components/PasswordInput';
import { ButtonRole, Color } from '@constants/common';
import { Labels, Placeholders } from '@constants/labels';
import PasswordStrengthMeter from '@screens/Authentication/Signup/components/PasswordStrengthMeter';
import globalStyles from '@styles/globalStyles';
import { useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import { styles } from '../styles';
import { ChangePasswordProps } from '../types';
import { goBack } from '@utils/navUtils';

const ChangePassword = () => {
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [toggleEyePassword, setToggleEyePassword] = useState(true);
  const [toggleEyeConfirmPass, setToggleEyeConfirmPass] = useState(true);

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
    <SafeAreaView style={globalStyles.safeAreaView}>
      <View style={styles.viewContainer}>
        <Header title={Labels.myAccount.changePassword} goBack={goBack} />
        <ActivityIndicatorComponent
          size="large"
          color={Color.white}
          visible={false}
        />
        <View style={styles.subView}>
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
              inputStyle={styles.passwordInput}
              containerStyle={styles.inputContainer}
            />

            <PasswordInput
              value={newPassword}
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
              inputStyle={styles.passwordInput}
              containerStyle={styles.inputContainer}
            />
            <PasswordStrengthMeter password={newPassword} />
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
              inputStyle={styles.passwordInput}
              containerStyle={styles.inputContainer}
            />
          </KeyboardAvoidView>
        </View>
        <View style={styles.button}>
          <Button
            title={Labels.myAccount.changePassword}
            role={ButtonRole.primary}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ChangePassword;
