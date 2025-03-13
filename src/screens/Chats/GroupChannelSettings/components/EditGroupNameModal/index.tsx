import React, { useState } from 'react';
import { View, Modal, TouchableWithoutFeedback, TextInput } from 'react-native';
import Text from '@components/Text';
import { ButtonRole, Color, Percentages } from '@constants/common';
import styles from './styles';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';

const EditGroupNameModal = ({
  visible,
  onClose,
  saveName,
  channelName,
}: any) => {
  const [groupName, setGroupName] = useState('');
  const { t } = useTranslation();

  const closeModal = () => {
    onClose();
  };
  const checkRole = () => {
    return channelName == groupName || groupName == '';
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={closeModal}>
      <TouchableWithoutFeedback onPress={closeModal}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.bottomSheet}>
              <View>
                <Text
                  content={'Labels.chatFeed.ChangeGroupName'}
                  style={styles.channelHeader}
                />
                <View style={styles.spaceBetweenView}>
                  <TextInput
                    allowFontScaling={false}
                    defaultValue={channelName}
                    placeholder={t('Labels.chatFeed.EnterName')}
                    placeholderTextColor={Color.white}
                    style={styles.inputStyle}
                    onChangeText={val => setGroupName(val)}
                  />
                </View>

                <View style={styles.btnLogin}>
                  <Button
                    onPress={closeModal}
                    width={Percentages.percent45}
                    title={'Buttons.CANCEL'}
                    role={ButtonRole.transparentContainerYellow}
                    color={Color.white}
                  />
                  <TextWrapper style={styles.spacing16} />
                  <Button
                    disabled={checkRole()}
                    onPress={() => saveName(groupName)}
                    width={Percentages.percent45}
                    color={Color.chineseBlack}
                    title={'Buttons.SAVE'}
                    role={checkRole() ? ButtonRole.default : ButtonRole.primary}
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
export default EditGroupNameModal;
