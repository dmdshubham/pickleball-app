import React, { useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Input from '../../../components/TextInput';
import Button from '../../../components/Button';
import Text from '../../../components/Text';
import globalStyles from '../../../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../types/navigationTypes';
import { StackNavigationProp } from '@react-navigation/stack';
import { SIGNUP_SUCCESS } from '../../../constants/screens';
import { Buttons, Labels, Placeholders } from '../../../constants/labels';
import { IconsLibrary } from '../../../components/Icon/iconsLibrary';
import Footer from '../../../components/Footer';
import TextWrapper from '../../../components/TextWrapper';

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

  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text style={globalStyles.primaryText} content={Labels.Secure_Account}></Text>
        <View style={{ marginBottom: 24, marginTop: 8 }}>
          <Text style={globalStyles.secondaryText} content={Labels.Password_Note}></Text>
        </View>
        <Input
          value={password}
          onChangeText={setPassword}
          placeholder={Placeholders.ENTER_PASSWORD}
          label={Labels.Password}
          secureTextEntry
          iconName={IconsLibrary.eyeOff}
        />
        <Input
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder={Placeholders.CONFIRM_PASS}
          label={Labels.Confirm_Password}
          error={error}
          secureTextEntry
          iconName={IconsLibrary.eyeOff}
        />
        <Button onPress={handleContinue} title={Buttons.CONTINUE} />
        <TextWrapper style={globalStyles.footer}>
          <Footer content={Labels.Account_Exist} />
        </TextWrapper>
      </View>
    </ImageBackground>
  );
};

export default SignupPassword;
