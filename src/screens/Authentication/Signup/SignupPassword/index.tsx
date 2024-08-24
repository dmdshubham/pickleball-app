import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Input from '../../../../components/TextInput';
import Button from '../../../../components/Button';
import Text from '../../../../components/Text';
import globalStyles from '../../../../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../../types/navigationTypes';
import { StackNavigationProp } from '@react-navigation/stack';
import { LOGIN_IN, SIGNUP_SUCCESS } from '../../../../constants/screens';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import { IconsLibrary } from '../../../../components/Icon/iconsLibrary';
import TextWrapper from '../../../../components/TextWrapper';
import { ButtonRole, Color } from '../../../../constants/common';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import PasswordStrengthMeter from '../components/PasswordStrengthMeter';
import { styles } from './styles';
import { Links } from '@constants/links';
import { useSignup } from '@redux/hooks/useSignup';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const SignupPassword = ({ route }) => {
  const navigation = useNavigation<NavigationProp>();

  const { data, loading, error } = useSignup();
  const { signup } = useSignup();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [inputError, setError] = useState('');
  const [toggleEyePassword, setToggleEyePassword] = useState(true);
  const [toggleEyeConfirmPass, setToggleEyeConfirmPass] = useState(true);
  const {
    params: { email },
  } = route;
  useEffect(() => {
    if (data === 'ok') {
      navigation.navigate(SIGNUP_SUCCESS);
    }
  }, [data]);

  const handleContinue = async () => {
    if (password !== confirmPassword) {
      setError(Labels.authentication.Error_Message);
    } else {
      // below data is static which we have to apass in signup API
      const params = {
        first_name: 'Rajeev',
        last_name: 'S',
        phone: '1961961961',
        email: email,
        password: password,
        date_created: '2024-07-19T09:56:25.083Z',
        phone_country_id: 91,
        country_id: 0,
        state_id: 0,
        zip: '411220',
        gender: 'Male',
        dob: '1982-07-19T09:56:25.083Z',
        created_from_platform_id: 0,
        custom_url: '',
        force_recreation: true,
      };
      signup(params);
    }
  };

  function openSignUpScreen(): void {
    navigation.navigate(LOGIN_IN);
  }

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
        <Text
          style={[globalStyles.primaryText]}
          content={Labels.authentication.Secure_Account}
        />
        <View style={styles.headerStyle}>
          <Text
            style={globalStyles.secondaryText}
            content={Labels.authentication.Password_Note}
          />
        </View>
        <Input
          value={password}
          onChangeText={setPassword}
          placeholder={Placeholders.ENTER_PASSWORD}
          label={Labels.common.Password}
          secureTextEntry={toggleEyePassword}
          handleOnPress={() => setToggleEyePassword(!toggleEyePassword)}
          iconName={
            toggleEyePassword ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
          }
        />
        <PasswordStrengthMeter password={password} />
        <Input
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder={Placeholders.CONFIRM_PASS}
          label={Labels.authentication.Confirm_Password}
          error={inputError}
          secureTextEntry={toggleEyeConfirmPass}
          handleOnPress={() => setToggleEyeConfirmPass(!toggleEyeConfirmPass)}
          iconName={
            toggleEyeConfirmPass ? IconsLibrary.eyeOn : IconsLibrary.eyeOff
          }
        />
        <Button
          onPress={handleContinue}
          title={Buttons.CONTINUE}
          role={ButtonRole.primary}
        />
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.common.Account_Exist}
            style={globalStyles.secondaryText}
            links={[
              {
                text: Labels.common.Pickleball_Url,
                onPress: openPickleballWebsite,
                style: { color: Color.arcticLime },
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
