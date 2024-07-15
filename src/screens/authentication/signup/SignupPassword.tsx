import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Input from '../../../components/TextInput';
import Button from '../../../components/Button';
import Text from '../../../components/Text';
import globalStyles from '../../../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../types/navigationTypes';
import { StackNavigationProp } from '@react-navigation/stack';
import { LOGIN_IN, SIGNUP_SUCCESS } from '../../../constants/screens';
import { Buttons, Labels, Placeholders } from '../../../constants/labels';
import { IconsLibrary } from '../../../components/Icon/iconsLibrary';
import TextWrapper from '../../../components/TextWrapper';
import { Alignment, Color, FontSizes, Fonts, Spacing } from '../../../constants/common';
import { openPickleballWebsite } from '../../../utils/authUtils';
import PasswordStrengthMeter from './components/PasswordStrengthMeter';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const SignupPassword = () => {
  const navigation = useNavigation<NavigationProp>();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleContinue = () => {
    if (password !== confirmPassword) {
      setError('Your passwords don\'t match');
    } else {
      navigation.navigate(SIGNUP_SUCCESS);
    }
  };

  function openSignUpScreen(): void {
    navigation.navigate(LOGIN_IN);
  }

  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text style={[globalStyles.primaryText]} content={Labels.authentication.Secure_Account}></Text>
        <View style={{ marginBottom: 24, marginTop: 8 }}>
          <Text style={globalStyles.secondaryText} content={Labels.authentication.Password_Note}></Text>
        </View>
        <Input
          value={password}
          onChangeText={setPassword}
          placeholder={Placeholders.ENTER_PASSWORD}
          label={Labels.common.Password}
          secureTextEntry
          iconName={IconsLibrary.eyeOff}
        />
        <PasswordStrengthMeter password={password} />
        <Input
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder={Placeholders.CONFIRM_PASS}
          label={Labels.authentication.Confirm_Password}
          error={error}
          secureTextEntry
          iconName={IconsLibrary.eyeOff}
        />
        <Button onPress={handleContinue} title={Buttons.CONTINUE} />
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.common.Account_Exist}
            style={{fontFamily: Fonts.sfPro, size: FontSizes.fontSmall2}}
            links={[
              {
                text: Labels.common.Pickleball_Url,
                onPress: openPickleballWebsite,
                style: { color: Color.arcticLime, },
              },
              {
                text: Labels.common.Log_In,
                onPress: openSignUpScreen,
                style: { color: Color.arcticLime },
              },
            ]}
          />
        </TextWrapper>
      </View>
    </ImageBackground>
  );
};

export default SignupPassword;
const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
    justifyContent: Alignment.flex_end,
  },
  footer: {
    marginTop: Spacing.large3,
    alignItems: Alignment.center
  },
  spaceStyle: {
    marginTop: Spacing.medium4,
    marginBottom: 0
  }
});
