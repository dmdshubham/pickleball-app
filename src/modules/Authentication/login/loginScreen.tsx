import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Input from '../../../components/TextInput';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FontSizes, Fonts, Spacing } from '../../../constants/common';
import { openPickleballWebsite } from '../../../utils/authUtils';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { SIGNUP_ACCOUNT_EXIST, SIGNUP_EMAIL, SIGNUP_PASSWORD } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../constants/labels';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const Login = () => {
  const navigation = useNavigation<NavigationProp>();

  const pickleballUrl = 'Pickleball.com';

  // NOTE: need to remove this static data while functionality integration
  const [emailVal, setEmail] = useState('sagarc@pickleball.com');

  const doSignup = () => {
    emailVal === 'sagarc@pickleball.com' ? navigation.navigate(SIGNUP_ACCOUNT_EXIST, {email : emailVal}) : navigation.navigate(SIGNUP_PASSWORD);
  };

  const openPickleball = () => openPickleballWebsite();

  const openSignUpScreen = () => {
    // navigate to login screen
    navigation?.navigate(SIGNUP_EMAIL);
  };

  return (
    <ImageBackground>
      <View style={styles.container}>
        <Text style={globalStyles.headings} content={Labels.Log_In} />
        <TextWrapper>
          <Text
            content={Labels.Log_In_Note}
            links={[
              {
                text: pickleballUrl,
                onPress: openPickleball,
                style: { color: Color.arcticLime },
              },

            ]}
          />
        </TextWrapper>
        <Input
          value={emailVal}
          onChangeText={(value) => setEmail(value)}
          placeholder={Placeholders.ENTER_EMAIL}
          label={Labels.Email} />
        <Button onPress={() => doSignup()}  title={Buttons.LOGIN_WITH_PASSWORD} role={emailVal ? ButtonRole.default : ButtonRole.default} />
        <View style={{marginTop: 26}} />
        <Button onPress={() => doSignup()} title={Buttons.LOGIN_WITH_LINK} role={ButtonRole.transparentContainer}  color={Color.dimGray}/>
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.Dont_Have_Account}
            style={{fontFamily: Fonts.sfPro, size: FontSizes.fontSmall2}}
            links={[
              {
                text: pickleballUrl,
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
});

export default Login;
