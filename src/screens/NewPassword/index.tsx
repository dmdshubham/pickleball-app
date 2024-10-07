import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import { IconsLibrary } from '@components/Icon/iconsLibrary';
import ImageBackground from '@components/ImageBackground';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import PasswordInput from '@components/PasswordInput';
import { ButtonRole } from '@constants/common';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import PasswordStrengthMeter from '@screens/Authentication/Signup/components/PasswordStrengthMeter';
import globalStyles from '@styles/globalStyles';
import { useState } from 'react';
import { View } from 'react-native';
import NewPasswordHeader from './NewPasswordHeader';
import { styles } from './styles';
import { useHandleResetPassword } from './hooks/useHandleResetPassword';

const NewPassword = () => {
  const [toggleEyePassword, setToggleEyePassword] = useState(true);
  const [toggleEyeConfirmPass, setToggleEyeConfirmPass] = useState(true);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [newPasswordError, setNewPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const { handleResetPassword, handleOnchange } = useHandleResetPassword();

  const handleButtonRole = () => {
    if (newPassword !== confirmPassword || newPassword.length < 8) {
      return ButtonRole.default;
    } else {
      return ButtonRole.primary;
    }
  };

  return (
    <ImageBackground>
      <ActivityIndicatorComponent visible={false} />
      <View style={[globalStyles.imgBgContainer, globalStyles.marginBottom24]}>
        <KeyboardAvoidView>
          <NewPasswordHeader />
          <PasswordInput
            value={newPassword}
            onChangeText={txt =>
              handleOnchange(txt, setNewPassword, setNewPasswordError)
            }
            placeholder={Placeholders.ENTER_NEW_PASSWORD}
            handleOnPress={() => setToggleEyePassword(!toggleEyePassword)}
            iconName={
              toggleEyePassword ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
            }
            toggleEye={toggleEyePassword}
            label={Labels.common.newPassword}
            inputStyle={styles.fontSize20}
            error={newPasswordError}
          />
          <PasswordStrengthMeter password={newPassword} />
          <PasswordInput
            value={confirmPassword}
            onChangeText={txt =>
              handleOnchange(txt, setConfirmPassword, setConfirmPasswordError)
            }
            placeholder={Placeholders.ENTER_CONFIRM_PASSWORD}
            handleOnPress={() => setToggleEyeConfirmPass(!toggleEyeConfirmPass)}
            iconName={
              toggleEyeConfirmPass ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
            }
            toggleEye={toggleEyeConfirmPass}
            label={Labels.common.newPassword}
            inputStyle={styles.fontSize20}
            error={confirmPasswordError}
          />
          <Button
            onPress={() =>
              handleResetPassword({
                newPassword,
                confirmPassword,
                setNewPasswordError,
                setConfirmPasswordError,
              })
            }
            title={Buttons.RESET_PASSWORD}
            role={handleButtonRole()}
          />
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default NewPassword;
