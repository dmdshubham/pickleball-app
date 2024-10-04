import React, { useState } from 'react';
import { useValidEmail } from '@redux/hooks/useValidEmail';
import { Buttons, InputFieldError } from '@constants/labels';
import { isEmailValid } from '@utils/authUtils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import ImageBackground from '@components/ImageBackground';
import { View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import Button from '@components/Button';
import { ButtonRole, Color } from '@constants/common';
import ResetPasswordHeader from './ResetHeader';
import ResetPasswordFooter from './ResetPasswordFooter';
import NoNeedToResetTxt from './NoNeedToResetTxt';
import DividerLine from './DividerLine';

const ResetPassword = () => {
  return (
    <ImageBackground>
      <View style={globalStyles.imgBgContainer}>
        <KeyboardAvoidView>
          <ResetPasswordHeader />
          <Button
            onPress={() => {}}
            title={Buttons.EMAIL_SIGNIN_LINK}
            role={ButtonRole.primary}
            color={Color.black}
            style={globalStyles.marginBottom8}
          />
          <NoNeedToResetTxt />
          <DividerLine />
          <Button
            onPress={() => {}}
            title={Buttons.RESET_PASSWORD}
            role={ButtonRole.transparentContainerYellow}
            color={Color.white}
          />
          <ResetPasswordFooter />
        </KeyboardAvoidView>
      </View>
    </ImageBackground>
  );
};

export default ResetPassword;
