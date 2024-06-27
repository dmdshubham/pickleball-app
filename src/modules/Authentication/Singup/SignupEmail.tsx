import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Input from '../../../components/TextInput';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, Spacing } from '../../../constants/common';
import { openPickleballWebsite } from '../../../utils/authUtils';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { SIGNUP_ACCOUNT_EXIST, SIGNUP_PASSWORD } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../constants/labels';
import * as screens from '../../../constants/screens';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const SignupEmail = (props: { navigation: { navigate: (arg0: any) => void; }; }) => {
  const navigation = useNavigation<NavigationProp>();

  const pickleballUrl = 'Pickleball.com';

  // NOTE: need to remove this static data while functionality integration
  const [emailVal, setEmail] = useState('sagarc@pickleball.com');

  const doSignup = () => {
    emailVal === 'sagarc@pickleball.com' ? navigation.navigate(SIGNUP_ACCOUNT_EXIST, {email : emailVal}) : navigation.navigate(SIGNUP_PASSWORD);
  };

  const openPickleball = () => openPickleballWebsite();

  const openLoginScreen = () => {
    navigation.navigate(screens.LOGIN_IN);
    // navigate to login screen
  };

  return (
    <ImageBackground>
      <View style={styles.container}>
        <Text style={globalStyles.headings} content={Labels.Get_Started} />
        <TextWrapper>
          <Text
            content={Labels.Signup_Email_Note}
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
        <Button onPress={() => doSignup()} title={Buttons.CONTINUE} role={emailVal ? ButtonRole.primary : ButtonRole.default} />
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.Account_Exist}
            links={[
              {
                text: pickleballUrl,
                onPress: openPickleball,
                style: { color: Color.arcticLime },
              },
              {
                text: Labels.Log_In,
                onPress: () => openLoginScreen(),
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

export default SignupEmail;
