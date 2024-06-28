import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Input from '../../../components/TextInput';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FlexDirection, FontSizes, FontWeight, Fonts, Spacing } from '../../../constants/common';
// import { isEmailValid, openPickleballWebsite } from '../../../utils/authUtils';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { LOGIN_IN, LOGIN_WITH_PASSWORD, SIGNUP_ACCOUNT_EXIST, SIGNUP_EMAIL, SIGNUP_PASSWORD } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../constants/labels';
import Footer from '../../../components/Footer';
import { isEmailValid, openPickleballWebsite } from '../../../utils/authUtils';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const LoginWelcome = () => {
  const navigation = useNavigation<NavigationProp>();

  // NOTE: need to remove this static data while functionality integration
  const [emailVal, setEmail] = useState('sagarc@pickleball.com');

  const signUp = () => {
    navigation.navigate(SIGNUP_EMAIL);
  };
  const login = () => {
    navigation.navigate(LOGIN_IN);
  };
  const explorePickleball = () => {
    //will raise new PR for link screen
  };

  const openPickleball = () => openPickleballWebsite();

  const openSignUpScreen = () => {
    // navigate to login screen
    navigation?.navigate(SIGNUP_EMAIL);
  };

  return (
    <ImageBackground image={require('../../../assets/images/bgLogin.png')}>
      <View style={styles.container}>
        <Image
          source={require('../../../assets/images/pickleballLogo.png')}
          style={{alignSelf: 'center'}}
        />
        <Text style={globalStyles.primaryText} content={Labels.Welcome_to} />
        <Image
          source={require('../../../assets/images/pickleballGo.png')}
          style={{alignSelf: 'center', width: '95%', marginVertical: 8}}
        />
        <TextWrapper>
          <Text
            content={Labels.Welcome_Note}
            fontFamily={Fonts.sfPro}
            fontSize={FontSizes.fontMedium1}
            fontWeight={FontWeight.normal}
            color={Color.white}
          />
        </TextWrapper>
        <View style={styles.btnLogin}>
          <Button image={require('../../../assets/images/pickleballIcon.png')} onPress={() => login()} width={'45%'} title={Buttons.LOGIN} role={ButtonRole.transparentContainerYellow}   color={Color.white}/>
          <TextWrapper style={styles.spacing16}/>
          <Button 
            onPress={() => signUp()} width={'45%'} color={ Color.chineseBlack} title={Buttons.SIGN_UP} role={ButtonRole.primary} />
        </View>
        <TextWrapper style={styles.spacingBtns}/>
        <Button onPress={() => explorePickleball()} width={'95%'} title={Buttons.EXPLORE_PICKLEBALL_GO} role={ButtonRole.transparentContainerActive}   color={isEmailValid(emailVal) ? Color.white : Color.dimGray}/>
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.Welcome_Footer}
            style={styles.footerText}
            links={[
              {
                text: Labels.Pickleball_Url,
                onPress: openPickleball,
                style: styles.hightlightedText,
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
    alignItems: Alignment.center
  },
  footer: {
    marginTop: Spacing.large3,
    alignItems: Alignment.center
  },
  spaceStyle: {
    marginTop: Spacing.medium4,
    marginBottom: 0
  },
  btnLogin: {
    flexDirection: FlexDirection.row,
    justifyContent: 'space-between'
  },
  spacing16: {
    marginRight: Spacing.medium4
  },
  spacingBtns: {
    marginTop: Spacing.medium4,
    marginBottom: 0
  },
  footerText: {
    fontFamily: Fonts.sfPro,
    fontSize: FontSizes.fontSmall2
  },
  hightlightedText: {
    color: Color.arcticLime,
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.sfPro
  }
});

export default LoginWelcome;
