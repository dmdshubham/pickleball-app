import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FlexDirection, FontSizes, FontWeight, Fonts, Percentages, Spacing } from '../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { LOGIN_IN, SIGNUP_EMAIL } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels } from '../../../constants/labels';
import { isEmailValid, openPickleballWebsite } from '../../../utils/authUtils';
import { BG_LOGIN, PICKLEBALL_GO, PICKLEBALL_ICON, PICKLEBALL_LOGO } from '../../../assets/images';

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
    <ImageBackground image={BG_LOGIN}>
      <View style={styles.container}>
        <Image
          source={PICKLEBALL_LOGO}
          style={styles.alignSelf}
        />
        <Text style={globalStyles.primaryText} content={Labels.Welcome_to} />
        <Image
          source={PICKLEBALL_GO}
          style={styles.pickleballGo}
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
          <Button image={PICKLEBALL_ICON} onPress={login} width={Percentages.percent45} title={Buttons.LOGIN} role={ButtonRole.transparentContainerYellow}   color={Color.white}/>
          <TextWrapper style={styles.spacing16}/>
          <Button 
            onPress={signUp} width={Percentages.percent45} color={ Color.chineseBlack} title={Buttons.SIGN_UP} role={ButtonRole.primary} />
        </View>
        <TextWrapper style={styles.spacingBtns}/>
        <Button onPress={() => explorePickleball()} width={Percentages.percent95} title={Buttons.EXPLORE_PICKLEBALL_GO} role={ButtonRole.transparentContainerActive}   color={isEmailValid(emailVal) ? Color.white : Color.dimGray}/>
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
    marginBottom: Spacing.xxSmall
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
    marginBottom: Spacing.xxSmall
  },
  footerText: {
    fontFamily: Fonts.sfPro,
    fontSize: FontSizes.fontSmall2
  },
  hightlightedText: {
    color: Color.arcticLime,
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.sfPro
  },
  alignSelf: {
    alignSelf: Alignment.center,
  },
  pickleballGo: {
    alignSelf: Alignment.center,
    width: Percentages.percent95,
    marginVertical: Spacing.small4
  }
});

export default LoginWelcome;
