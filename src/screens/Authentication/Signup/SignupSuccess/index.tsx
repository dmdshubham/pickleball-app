import React from 'react';
import {View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { ButtonRole, Color } from '../../../../constants/common';
import { openPickleballWebsite } from '../../../../utils/authUtils';
import TextWrapper from '../../../../components/TextWrapper';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Button from '@components/Button';
import EmailLinkFooter from '@screens/ResetPasswordEmailLink/EmailLinkFooter';
import { useHandleSignup } from '@redux/hooks/useHandleSignup';
import { openInbox } from "react-native-email-link";
import { RootState } from '@redux/store';

interface SignupSuccessProps {
  route: {
    params: {
      email: string;
      firstName: string;
      surName: string;
      resendPassword: string;
    };
  };
}
const SignupSuccess = ({ route }: SignupSuccessProps) => {
  const { email, firstName, surName, resendPassword } = route?.params;

  const { loading } = useSelector((state:RootState) => state.reducer.emailVerification);
  const { t } = useTranslation();

  const openSpecificEmailApp = async () => {
    openInbox();
  };
  const { handleContinue, loading: resendLoading } = useHandleSignup({
    email,
    firstName,
    surName,
    resendPassword,
    isResend: true,
  });

  const handleOnPress = () => {
    handleContinue();
  };

  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <Text
          style={globalStyles.primaryText}
          content={'Labels.authentication.Welcome'}
        />
        <ActivityIndicatorComponent visible={loading || resendLoading} />
        <TextWrapper>
          <Text
            content={t('Labels.authentication.Account_Created')}
            links={[
              {
                text: t('Labels.common.Pickleball_Url'),
                onPress: openPickleballWebsite,
                style: { color: Color.arcticLime },
              },
            ]}
          />
        </TextWrapper>
        <Text
          style={[globalStyles.secondaryText, globalStyles.marginBottom8]}
          content={'Labels.authentication.Go_To_Login_Message'}
        />
        <View style={globalStyles.marginBottom16} />
        <Button
          title="Buttons.OPEN_EMAIL_APP"
          onPress={openSpecificEmailApp}
          role={ButtonRole.primary}
        />
        <EmailLinkFooter handleOnPress={handleOnPress} />
      </View>
    </ImageBackground>
  );
};

export default SignupSuccess;
