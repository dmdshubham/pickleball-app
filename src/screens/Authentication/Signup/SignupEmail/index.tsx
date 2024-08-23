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
import { openPickleballWebsite } from '../../../../utils/authUtils';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../../types/navigationTypes';
import {
  SIGNUP_ACCOUNT_EXIST,
  SIGNUP_PASSWORD,
} from '../../../../constants/screens';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import Footer from '../../../../components/Footer';
import { emailLookUpAPI } from '@apis/Services/authApiService';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const SignupEmail = () => {
  const navigation = useNavigation<NavigationProp>();
  const [isValid, setIsValid] = useState(undefined);
  const pickleballUrl = 'Pickleball.com';

  // NOTE: need to remove this static data while functionality integration
  const [emailVal, setEmail] = useState('');

  useEffect(() => {
    if (isValid === false) {
      navigation.navigate(SIGNUP_PASSWORD);
    } else if (isValid) {
      navigation.navigate(SIGNUP_ACCOUNT_EXIST, { email: emailVal });
    }
    return () => {
      setIsValid(undefined);
      setEmail('');
    };
  }, [isValid]);

  const doSignup = async () => {
    console.log(emailVal);

    const isValid = await emailLookUpAPI(emailVal);
    setIsValid(isValid?.found);
  };

  const openPickleball = () => openPickleballWebsite();

  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text
          style={globalStyles.primaryText}
          content={Labels.authentication.Get_Started}
        />
        <TextWrapper>
          <Text
            content={Labels.authentication.Signup_Email_Note}
            links={[
              {
                text: pickleballUrl,
                onPress: openPickleball,
                style: { color: Color.arcticLime },
              },
            ]}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontMedium1}
          />
        </TextWrapper>
        <Input
          value={emailVal}
          onChangeText={value => setEmail(value)}
          placeholder={Placeholders.ENTER_EMAIL}
          label={Labels.common.Email}
        />
        <Button
          onPress={() => doSignup()}
          title={Buttons.CONTINUE}
          role={emailVal ? ButtonRole.primary : ButtonRole.default}
          color={''}
        />
        <TextWrapper style={globalStyles.footer}>
          <Footer
            navigation={navigation}
            content={Labels.common.Account_Exist}
          />
        </TextWrapper>
      </View>
    </ImageBackground>
  );
};

export default SignupEmail;
