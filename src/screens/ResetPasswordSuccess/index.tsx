import React, { useState } from 'react';
import { View } from 'react-native';
import { navigate } from '@utils/navUtils';
import { styles } from './styles';
import ImageBackground from '@components/ImageBackground';
import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import globalStyles from '@styles/globalStyles';
import { Buttons, Labels } from '@constants/labels';
import Button from '@components/Button';
import { PERSONAL_INFO } from '@constants/screens';
import { ButtonRole, Color } from '@constants/common';
import { ResetPasswordSuccessProps } from './types';
import { useTranslation } from 'react-i18next';

const ResetPasswordSuccess = ({ route }: ResetPasswordSuccessProps) => {
  const { params } = route;
  const navigateToStep1 = () => {
    navigate(PERSONAL_INFO);
  };
  const { t } = useTranslation();
  return (
    <ImageBackground>
      <View style={styles.container}>
        <Text
          style={globalStyles.primaryText}
          content={`${t('Labels.authentication.Welcome_User')} !`}
        />
        <TextWrapper style={styles.contentSpace} />
        <Text
          style={globalStyles.subHeading}
          content={
            params?.fromResetPassword
              ? t('Labels.resetPassword.Reset_Password_Success_Message')
              : t('Labels.resetPassword.Email_Link_Success_Message')
          }
        />
        <TextWrapper style={styles.spaceStyle} />
        <Button
          onPress={navigateToStep1}
          color={Color.chineseBlack}
          title={'Buttons.CONTINUE'}
          role={ButtonRole.primary}
        />
        <TextWrapper style={[styles.spaceStyle, globalStyles.marginBottom24]} />
      </View>
    </ImageBackground>
  );
};

export default ResetPasswordSuccess;
