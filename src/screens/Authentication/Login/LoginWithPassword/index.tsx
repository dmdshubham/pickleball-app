import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Input from '../../../../components/TextInput';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import {
  ButtonRole,
  Color,
  FontSizes,
  Fonts,
} from '../../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../../types/navigationTypes';
import { LOGIN_SUCCESS, SIGNUP_EMAIL } from '../../../../constants/screens';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import {
  isPasswordValid,
  openPickleballWebsite,
} from '../../../../utils/authUtils';
import { IconsLibrary } from '../../../../components/Icon/iconsLibrary';
import { styles } from './styles';
import { Links } from '@constants/links';
import { useAuth } from '@redux/hooks/useAuth';
import { useSelector } from 'react-redux';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const LoginWithPassword = ({ route }) => {
  const { login, loading, error, authData } = useAuth();
  const {
    params: { email },
  } = route;
  const navigation = useNavigation<NavigationProp>();
  useEffect(() => {
    if (authData?.token) {
      navigation.navigate(LOGIN_SUCCESS, { userName: authData?.user_slug });
    }
  }, [authData]);
  const [passwordVal, setPasswordVal] = useState('');
  const [toggleEye, setToggleEye] = useState(true);

  const loginWithPassword = async () => {
    const params = {
      email: email,
      password: passwordVal,
    };
    await login(params);
  };

  const openPickleball = () => openPickleballWebsite();

  const openSignUpScreen = async () => {
    // navigate to login screen
    navigation?.navigate(SIGNUP_EMAIL);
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
      <View style={styles.container}>
        <Text style={globalStyles.primaryText} content={Labels.common.Log_In} />
        <TextWrapper style={styles.contentSpace} />

        <Text
          style={globalStyles.subHeading}
          content={Labels.authentication.Enter_Password_Note}
        />
        <TextWrapper style={styles.spaceStyle} />
        <Input
          value={passwordVal}
          onChangeText={value => setPasswordVal(value)}
          placeholder={Placeholders.ENTER_PASSWORD}
          handleOnPress={() => setToggleEye(!toggleEye)}
          iconName={toggleEye ? IconsLibrary.eyeOn : IconsLibrary.eyeOff}
          secureTextEntry={toggleEye}
          label={Labels.common.Password}
        />
        <Button
          onPress={() => loginWithPassword()}
          color={
            isPasswordValid(passwordVal) ? Color.chineseBlack : Color.white
          }
          title={Buttons.CONTINUE}
          role={
            isPasswordValid(passwordVal)
              ? ButtonRole.primary
              : ButtonRole.default
          }
        />
        <TextWrapper style={styles.spaceStyle} />
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.authentication.Reset_Password_Note}
            style={{ fontFamily: Fonts.sfPro, size: FontSizes.fontSmall2 }}
            links={[
              {
                text: Links.Pickleball_Url,
                onPress: openPickleball,
                style: { color: Color.arcticLime },
              },
              {
                text: Labels.authentication.Reset_Password,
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

export default LoginWithPassword;
