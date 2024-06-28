import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Input from '../../../components/TextInput';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FontSizes, FontWeight, Fonts, Spacing } from '../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { SIGNUP_EMAIL } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../constants/labels';
import { isPasswordValid, openPickleballWebsite } from '../../../utils/authUtils';
import { IconsLibrary } from '../../../components/Icon/iconsLibrary';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const LoginSuccess = () => {
  const navigation = useNavigation<NavigationProp>();
  const userName = 'Camilia'; // temprary username 
  // NOTE: need to remove this static data while functionality integration
  const [passwordVal, setPasswordVal] = useState('');
  const [toggleEye, setToggleEye] = useState(true);
  
  const loginWithPassword = () => {
    //Will raise new PR for password screen
  };

  const openPickleball = () => openPickleballWebsite();

  const openSignUpScreen = () => {
    // navigate to login screen
    navigation?.navigate(SIGNUP_EMAIL);
  };

  return (
    <ImageBackground>
      <View style={styles.container}>
        <Text style={globalStyles.primaryText} content={`${Labels.Welcome_User} ${userName}!`} />
        <TextWrapper style={styles.contentSpace}/>
        <Text style={globalStyles.subHeading} content={Labels.Login_Success_Note} 
          links={[
            {
              text: Labels.Pickleball_Url,
              onPress: openPickleball,
              style: [globalStyles.subHeading, { color: Color.arcticLime, }],
            }
          ]} />
        <TextWrapper style={styles.spaceStyle}/>
        <Button 
          onPress={() => loginWithPassword()} color={ Color.chineseBlack} title={Buttons.SET_UP_PROFILE} role={ButtonRole.primary} />
        <TextWrapper style={styles.spaceStyle}/>
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.Do_This_Later}
            style={styles.doThisLater}
            links={[
              {
                text: Labels.Do_This_Later,
                onPress: openPickleball,
                style: styles.doThisLater,
              }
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
    alignItems: Alignment.center,
  },
  spaceStyle: {
    marginTop: Spacing.large3,
    marginBottom: 0
  },
  contentSpace: {
    marginTop: Spacing.small4,
    marginBottom: 0
  },
  doThisLater: {
    fontFamily: Fonts.workSans,
    fontSize: FontSizes.fontMedium3,
    fontWeight: FontWeight.medium,
    color: Color.arcticLime
  }
});

export default LoginSuccess;
