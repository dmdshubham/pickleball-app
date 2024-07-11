import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Input from '../../../components/TextInput';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FontSizes, FontWeight, Fonts, Spacing } from '../../../constants/common';
// import { isEmailValid, openPickleballWebsite } from '../../../utils/authUtils';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { LOGIN_WITH_PASSWORD, SIGNUP_ACCOUNT_EXIST, SIGNUP_EMAIL, SIGNUP_PASSWORD } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../constants/labels';
import Footer from '../../../components/Footer';
import { isEmailValid, openPickleballWebsite } from '../../../utils/authUtils';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const Login = () => {
  const navigation = useNavigation<NavigationProp>();

  // NOTE: need to remove this static data while functionality integration
  const [emailVal, setEmail] = useState('sagarc@pickleball.com');

  const loginWithPassword = () => {
    navigation.navigate(LOGIN_WITH_PASSWORD);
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
        <TextWrapper>
          <Text
            content={Labels.Log_In_Note}
            links={[
              {
                text: Labels.Pickleball_Url,
                onPress: openPickleball,
                style: [{ color: Color.arcticLime }],
              },
            ]}
            fontFamily={Fonts.sfPro}
            fontSize={FontSizes.fontMedium1}
            fontWeight={FontWeight.normal}
            color={Color.white}
          />
        </TextWrapper>
        <Input
          value={emailVal}
          onChangeText={(value) => setEmail(value)}
          placeholder={Placeholders.ENTER_EMAIL}
          label={Labels.Email} />
        <Button 
          onPress={() => loginWithPassword()} color={isEmailValid(emailVal) ? Color.chineseBlack : Color.white} title={Buttons.LOGIN_WITH_PASSWORD} role={isEmailValid(emailVal) ? ButtonRole.primary : ButtonRole.default} />
        <TextWrapper style={styles.spaceStyle}/>
        <Button onPress={() => loginWithLink()} title={Buttons.LOGIN_WITH_LINK} role={isEmailValid(emailVal) ? ButtonRole.transparentContainerActive :  ButtonRole.transparentContainer}   color={isEmailValid(emailVal) ? Color.white : Color.dimGray}/>
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.Dont_Have_Account}
            style={{fontFamily: Fonts.sfPro, size: FontSizes.fontSmall2}}
            links={[
              {
                text: Labels.Pickleball_Url,
                onPress: openPickleball,
                style: { color: Color.arcticLime, },
              },
              {
                text: Labels.Sign_Up,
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

export default Login;
