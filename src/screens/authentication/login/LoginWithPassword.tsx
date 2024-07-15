import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import Input from '../../../components/TextInput';
import Button from '../../../components/Button';
import globalStyles from '../../../styles/globalStyles';
import Text from '../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Alignment, ButtonRole, Color, FontSizes, Fonts, Spacing } from '../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigationTypes';
import { LOGIN_SUCCESS, SIGNUP_EMAIL } from '../../../constants/screens';
import TextWrapper from '../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../constants/labels';
import { isPasswordValid, openPickleballWebsite } from '../../../utils/authUtils';
import { IconsLibrary } from '../../../components/Icon/iconsLibrary';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const LoginWithPassword = () => {
  const navigation = useNavigation<NavigationProp>();

  // NOTE: need to remove this static data while functionality integration
  const [passwordVal, setPasswordVal] = useState('');
  const [toggleEye, setToggleEye] = useState(true);
  
  const loginWithPassword = () => {
    navigation.navigate(LOGIN_SUCCESS);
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
        <Text style={globalStyles.primaryText} content={Labels.common.Log_In} />
        <TextWrapper style={styles.contentSpace}/>
        <Text style={globalStyles.subHeading} content={Labels.authentication.Enter_Password_Note} />
        <TextWrapper style={styles.spaceStyle}/>
        <Input
          value={passwordVal}
          onChangeText={(value) => setPasswordVal(value)}
          placeholder={Placeholders.ENTER_PASSWORD}
          handleOnPress={() => setToggleEye(!toggleEye)}
          iconName={toggleEye ? IconsLibrary.eyeOn : IconsLibrary.eyeOff}
          secureTextEntry={toggleEye}
          label={Labels.common.Password} />
        <Button 
          onPress={() => loginWithPassword()} color={isPasswordValid(passwordVal) ? Color.chineseBlack : Color.white} title={Buttons.CONTINUE} role={isPasswordValid(passwordVal) ? ButtonRole.primary : ButtonRole.default} />
        <TextWrapper style={styles.spaceStyle}/>
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.authentication.Reset_Password_Note}
            style={{fontFamily: Fonts.sfPro, size: FontSizes.fontSmall2}}
            links={[
              {
                text: Labels.common.Pickleball_Url,
                onPress: openPickleball,
                style: { color: Color.arcticLime, },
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
  }
});

export default LoginWithPassword;
