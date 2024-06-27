import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Input from '../../../components/TextInput';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FontSizes, FontWeight, Fonts, Spacing } from '../../../constants/common';
// import { isPasswordValid, openPickleballWebsite } from '../../../utils/authUtils';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { SIGNUP_ACCOUNT_EXIST, SIGNUP_EMAIL, SIGNUP_PASSWORD } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../constants/labels';
import Footer from '../../../components/Footer';
import { isPasswordValid, openPickleballWebsite } from '../../../utils/authUtils';
import { IconsLibrary } from '../../../components/Icon/iconsLibrary';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const LoginWithPassword = () => {
  const navigation = useNavigation<NavigationProp>();

  // NOTE: need to remove this static data while functionality integration
  const [passwordVal, setPasswordVal] = useState('');
  const [toggleEye, setToggleEye] = useState(false);
  
  const loginWithPassword = () => {
    //Will raise new PR for password screen
  };
  const loginWithLink = () => {
    //will raise new PR for link screen
  };

  const openPickleball = () => openPickleballWebsite();

  const openSignUpScreen = () => {
    // navigate to login screen
    navigation?.navigate(SIGNUP_EMAIL);
  };

  return (
    <ImageBackground>
      <View style={styles.container}>
        <Text style={globalStyles.primaryText} content={Labels.Log_In} />
        <Text style={globalStyles.subHeading} content={Labels.Enter_Password_Note} />
        <TextWrapper style={styles.spaceStyle}/>
        <Input
          value={passwordVal}
          onChangeText={(value) => setPasswordVal(value)}
          placeholder={Placeholders.ENTER_PASSWORD}
          handleOnPress={() => setToggleEye(!toggleEye)}
          iconName={toggleEye ? IconsLibrary.eyeOn : IconsLibrary.eyeOff}
          secureTextEntry={toggleEye}
          label={Labels.Password} />
        <Button 
          onPress={() => loginWithPassword()} color={isPasswordValid(passwordVal) ? Color.chineseBlack : Color.white} title={Buttons.LOGIN_WITH_PASSWORD} role={isPasswordValid(passwordVal) ? ButtonRole.primary : ButtonRole.default} />
        <TextWrapper style={styles.spaceStyle}/>
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.Reset_Password_Note}
            style={{fontFamily: Fonts.sfPro, size: FontSizes.fontSmall2}}
            links={[
              {
                text: Labels.Pickleball_Url,
                onPress: openPickleball,
                style: { color: Color.arcticLime, },
              },
              {
                text: Labels.Reset_Password,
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

export default LoginWithPassword;
