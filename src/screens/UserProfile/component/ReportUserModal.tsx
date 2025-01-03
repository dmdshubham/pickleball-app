import React, { useState } from 'react';
import { Modal, View, TouchableWithoutFeedback } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { ButtonRole, Color, Percentages } from '@constants/common';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { ReportUserModalProps } from './types';
import Input from '@components/TextInput';

const ReportUserModal = ({
  isSheetVisible,
  setSheetVisible,
  reportUser,
}: ReportUserModalProps) => {
  const { t } = useTranslation();
  const [groupDescription, setGroupDescription] = useState('');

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
                content={t('Labels.contacts.reportHeaderText')}
                style={styles.alertText}
              />
              <Text
                content={t('Labels.contacts.reportMainText')}
                style={styles.reportDescriptionText}
              />
              <Input
                value={groupDescription}
                onChangeText={value => setGroupDescription(value)}
                label={'Labels.contacts.reason'}
                placeholder={'Labels.contacts.enterReason'}
                containerStyle={styles.innerInputStyle}
                parentStyle={styles.parentInputStyle}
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
                  onPress={() => reportUser(groupDescription)}
                  width={Percentages.percent45}
                  color={Color.chineseBlack}
                  title={'Buttons.SUBMIT'}
                  disabled={groupDescription === ''}
                  role={
                    groupDescription === ''
                      ? ButtonRole.default
                      : ButtonRole.primary
                  }
                />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ReportUserModal;
