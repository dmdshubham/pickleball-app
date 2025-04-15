import React from 'react';
import { View, TouchableWithoutFeedback } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { ButtonRole, Color, Percentages } from '@constants/common';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { AlertModalProps } from './types';
import ModalView from '@components/ModalView';

const AlertModal = ({
  isSheetVisible,
  setSheetVisible,
  alertFor,
  unfollowUser,
  blockUser,
  reportUser,
}: AlertModalProps) => {
  const { t } = useTranslation();

  return (
    <ModalView
      transparent
      visible={isSheetVisible}
      animationType="fade"
      showBlurBackground
      onRequestClose={() => setSheetVisible(false)}>
      <TouchableWithoutFeedback onPress={() => setSheetVisible(false)}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.bottomSheet}>
              <View>
                <Text
                  content={t('Labels.contacts.confirmAction').replace(
                    '{action}',
                    alertFor.toLowerCase(),
                  )}
                  style={styles.alertText}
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
                    onPress={() =>
                      alertFor === t('Labels.contacts.block') ||
                      alertFor === t('Labels.contacts.unBlock')
                        ? blockUser()
                        :  alertFor === t('Labels.contacts.report') ?
                        reportUser && reportUser()
                        : unfollowUser()
                    }
                    width={Percentages.percent45}
                    color={Color.chineseBlack}
                    title={alertFor}
                    role={ButtonRole.primary}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </ModalView>
  );
};

export default AlertModal;
