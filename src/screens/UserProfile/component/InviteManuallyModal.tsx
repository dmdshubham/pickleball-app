import React, { useEffect, useState } from 'react';
import { Modal, View, TouchableWithoutFeedback } from 'react-native';
import { createStyles, styles } from './styles';
import Text from '@components/Text';
import { ButtonRole, Color, Percentages } from '@constants/common';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { ManualInviteModalProps } from './types';
import InputBox from '@screens/HomeFeed/YourProfile/PersonalDetails/InputBox';
import { isEmailValid } from '@utils/authUtils';
import { useTheme } from '@styles/theme/ThemeProvider';

const InviteManuallyModal = ({
  isSheetVisible,
  setSheetVisible,
  manualInvite,
}: ManualInviteModalProps) => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [emailError, setemailError] = useState('');
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const handleSubmit = () => {
    setEmail('');
    setSheetVisible(false);
    manualInvite(email);
  }

  const handleEmailInput = (mail: string) => {
    setEmail(mail);
    if (!isEmailValid(mail)) {
      setemailError(t('InputFieldError.VALID_EMAIL'));
    } else {
      setemailError('');
    }
  };

  const isEmailValidAndNotBlank = () => {
    return email !== '' && isEmailValid(email)
  }

  return (
    <Modal
      transparent
      visible={isSheetVisible}
      animationType="fade"
      onRequestClose={() => setSheetVisible(false)}>
      <TouchableWithoutFeedback onPress={() => setSheetVisible(false)}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.bottomSheet}>
              <Text
                content={t('Labels.exploreScreen.inviteManually')}
                style={styles.alertText}
              />
              <Text
                content={t('Labels.exploreScreen.invitebyMail')}
                style={styles.reportDescriptionText}
              />
              <InputBox
                value={email}
                onChangeText={handleEmailInput}
                placeholder={'Placeholders.ENTER_EMAIL'}
                label={'Labels.common.Email'}
                error={emailError}
              />

              <View style={styles.btnLogin}>
                <Button
                  onPress={() => setSheetVisible(false)}
                  width={Percentages.percent45}
                  title={'Buttons.CANCEL'}
                  role={ButtonRole.transparentContainerYellow}
                  color={Color.white}
                />
                <TextWrapper style={styles.spacing16} />
                <Button
                  onPress={handleSubmit}
                  width={Percentages.percent45}
                  color={Color.chineseBlack}
                  title={'Buttons.SEND'}
                  disabled={!isEmailValidAndNotBlank()}
                  role={!isEmailValidAndNotBlank() ? ButtonRole.default : ButtonRole.primary}
                />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default InviteManuallyModal;
