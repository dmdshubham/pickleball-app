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
import {
  isEmailValid,
  openPickleballWebsite,
} from '../../../../utils/authUtils';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../../types/navigationTypes';
import {
  SIGNUP_ACCOUNT_EXIST,
  SIGNUP_PASSWORD,
} from '../../../../constants/screens';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import Footer from '../../../../components/Footer';
import { useValidEmail } from '@redux/hooks/useValidEmail';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const SignupEmail = () => {
  const navigation = useNavigation<NavigationProp>();

  const { emailLookUp, loading, error, data } = useValidEmail();
  const pickleballUrl = 'Pickleball.com';

  // NOTE: need to remove this static data while functionality integration
  const [emailVal, setEmail] = useState('');

  useEffect(() => {
    if (data?.found === false) {
      navigation.navigate(SIGNUP_PASSWORD, { email: emailVal });
    } else if (data?.found === true) {
      navigation.navigate(SIGNUP_ACCOUNT_EXIST, { email: emailVal });
    }
    return () => {
      setEmail('');
    };
  }, [data]);

  const doSignup = async () => {
    emailLookUp(emailVal);
  };

  const openPickleball = () => openPickleballWebsite();

  return (
    <ImageBackground>
      {loading ? (
        <ActivityIndicatorComponent
          size={'large'}
          color={Color.white}
          style={globalStyles.loadingStyle}
        />
      ) : null}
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
          role={
            isEmailValid(emailVal) ? ButtonRole.primary : ButtonRole.default
          }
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
