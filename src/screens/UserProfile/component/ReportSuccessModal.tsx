import React from 'react';
import { Modal, View, TouchableWithoutFeedback } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import { ButtonRole, Color, Percentages } from '@constants/common';
import Button from '@components/Button';
import { useTranslation } from 'react-i18next';
import { ReportUserModalProps } from './types';
import ReportConfirmIcon from '@assets/images/reportConfirmIcon';
import { useTheme } from '@styles/theme/ThemeProvider';

const ReportSuccessModal = ({
  isSheetVisible,
  setSheetVisible,
}: ReportUserModalProps) => {
  const { t } = useTranslation();

  const { theme } = useTheme();
  const styles = createStyles(theme);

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
              <View style={styles.reportSuccessView}>
                <ReportConfirmIcon />
              </View>
              <Text
                content={t('Labels.contacts.reportSubmitted')}
                style={styles.alertText}
              />
              <Text
                content={t('Labels.contacts.receivedReport')}
                style={[styles.reportDescriptionText, styles.innerInputStyle]}
              />
              <View style={styles.btnLogin}>
                <Button
                  onPress={() => setSheetVisible(false)}
                  width={Percentages.percent90}
                  title={'Buttons.CLOSE'}
                  role={ButtonRole.transparentContainerYellow}
                  color={Color.white}
                />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ReportSuccessModal;
