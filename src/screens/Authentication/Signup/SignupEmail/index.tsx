import React, { useState } from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Input from '../../../../components/TextInput';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import TextWrapper from '../../../../components/TextWrapper';
import Footer from '../../../../components/Footer';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import SignupEmailHeader from './SignupEmailHeader';

import { useNavigation } from '@react-navigation/native';
import { ButtonRole, Color } from '../../../../constants/common';
import {
  isEmailValid,
  openPickleballWebsite,
} from '../../../../utils/authUtils';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../../types/navigationTypes';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import { useValidEmail } from '@redux/hooks/useValidEmail';
import { useSignupEmailNavigation } from '@redux/hooks/useSignupEmailNavigation';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const SignupEmail = () => {
  const navigation = useNavigation<NavigationProp>();

  const { emailLookUp, loading, error, data } = useValidEmail();
  const [emailVal, setEmail] = useState('');

  useSignupEmailNavigation({ data, emailVal, setEmail });

  const doSignup = async () => {
    console.log("emailVal::", emailVal)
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
        <KeyboardAvoidView>
          <SignupEmailHeader openPickleball={openPickleball} />
          <Input
            value={emailVal}
            onChangeText={value => setEmail(value)}
            placeholder={Placeholders.ENTER_EMAIL}
            label={Labels.common.Email}
          />
          <Button
            onPress={doSignup}
            title={Buttons.CONTINUE}
            disabled={!isEmailValid(emailVal)}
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
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default SignupEmail;
