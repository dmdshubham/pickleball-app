import React from 'react';
import { Modal, View, TouchableWithoutFeedback } from 'react-native';
import Text from '@components/Text';
import { ButtonRole, Color, Percentages } from '@constants/common';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { styles } from './styles';
import { CommonAlertModalProps } from './types';

const CommonAlertModal = ({
  isSheetVisible,
  setSheetVisible,
  content,
}: CommonAlertModalProps) => {
  const { t } = useTranslation();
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
              <View>
                <Text content={content} style={styles.alertText} />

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
                    onPress={() => setSheetVisible(false)}
                    width={Percentages.percent45}
                    color={Color.chineseBlack}
                    title={'Buttons.CONTINUE'}
                    role={ButtonRole.primary}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default CommonAlertModal;
