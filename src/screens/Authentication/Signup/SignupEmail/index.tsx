import React, { useEffect, useState } from 'react';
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
  isStringOnly,
  openPickleballWebsite,
} from '../../../../utils/authUtils';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../../types/navigationTypes';
import { useValidEmail } from '@redux/hooks/useValidEmail';
import { useSignupEmailNavigation } from '@redux/hooks/useSignupEmailNavigation';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import { resetState } from '@redux/reducers/emailVerificationSlice';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { SIGNUP_EMAIL } from '@constants/screens';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useTheme } from '@styles/theme/ThemeProvider';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const SignupEmail = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch();
  const { emailLookUp, loading, error, data } = useValidEmail();
  const userProps = useUserTrackingProps();
  const [emailVal, setEmail] = useState('');
  const [nameVal, setName] = useState('');
  const [surNameVal, setSurname] = useState('');
  const [emailError, setEmailError] = useState<unknown | string>(null);
  const [nameError, setNameError] = useState<unknown | string>(null);
  const [surNameError, setSurNameError] = useState<unknown | string>(null);
  useEffect(() => {
    dispatch(resetState());
  }, []);
  useSignupEmailNavigation({ data, emailVal, setEmail, nameVal, surNameVal });

  const doSignup = async () => {
    const trimmedName = nameVal.trim();
    const trimmedSurName = surNameVal.trim();
    setName(trimmedName);
    setSurname(trimmedSurName);
    if (trimmedName === '') {
      setNameError('InputFieldError.EMPTY_NAME');
    } else if (trimmedName.length < 3 || !isStringOnly(trimmedName)) {
      setNameError('InputFieldError.VALID_FIRST_NAME');
    } else if (trimmedSurName === '') {
      setSurNameError('InputFieldError.EMPTY_SURNAME');
    } else if (trimmedSurName.length < 3 || !isStringOnly(trimmedSurName)) {
      setSurNameError('InputFieldError.VALID_LAST_NAME');
    } else if (emailVal == '') {
      setEmailError('InputFieldError.EMPTY_EMAIL');
    } else if (!isEmailValid(emailVal)) {
      setEmailError('InputFieldError.VALID_EMAIL');
    } else {
      emailLookUp(emailVal);
      amplitudeTrackEvent(amplitudeEvents.CONTINUE, userProps, {
        screenName: SIGNUP_EMAIL,
      });
    }
  };
  const { theme } = useTheme();

  const openPickleball = () => {
    openPickleballWebsite();
    amplitudeTrackEvent(amplitudeEvents.PICKLEBALL_URL_CLICK, userProps, {
      screenName: SIGNUP_EMAIL,
    });
  };

  const onChangeName = (value: string) => {
    setNameError('');
    setName(value);
  };
  const onChangeSurName = (value: string) => {
    setSurNameError('');
    setSurname(value);
  };

  const onChangeEmail = (value: string) => {
    setEmailError('');
    setEmail(value);
  };

  return (
    <ImageBackground>
      <ActivityIndicatorComponent visible={loading} />
      <View style={globalStyles.imgBgContainer}>
        <KeyboardAvoidView>
          <SignupEmailHeader openPickleball={openPickleball} />
          <Input
            value={nameVal}
            onChangeText={value => onChangeName(value)}
            placeholder={'Placeholders.ENTER_FIRST_NAME'}
            label={'Labels.onboarding.Name'}
            error={nameError}
          />
          <Input
            value={surNameVal}
            onChangeText={value => onChangeSurName(value)}
            placeholder={'Placeholders.ENTER_LAST_NAME'}
            label={'Labels.onboarding.Surname'}
            error={surNameError}
          />
          <Input
            value={emailVal}
            onChangeText={value => onChangeEmail(value)}
            placeholder={'Placeholders.ENTER_EMAIL'}
            label={'Labels.common.Email'}
            error={emailError}
          />
          <Button
            onPress={doSignup}
            title={'Buttons.CONTINUE'}
            role={
              isEmailValid(emailVal) ? ButtonRole.primary : ButtonRole.default
            }
            color={
              isEmailValid(emailVal) ? theme.colors.textActive : Color.white
            }
          />
          <TextWrapper style={globalStyles.footer}>
            <Footer
              navigation={navigation}
              content={t('Labels.common.Account_Exist')}
            />
          </TextWrapper>
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default SignupEmail;
