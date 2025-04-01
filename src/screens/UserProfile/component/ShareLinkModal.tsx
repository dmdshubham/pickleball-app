import React from 'react';
import { Modal, View, TouchableWithoutFeedback } from 'react-native';
import { styles } from './styles';
import { ShareModalProps } from './types';
import InviteLink from '@components/InviteLink';

const ShareLinkModal = ({
  isSheetVisible,
  setSheetVisible,
  title,
  link,
}: ShareModalProps) => {
  return (
    <Modal
      transparent
      visible={isSheetVisible}
      animationType="fade"
      onRequestClose={() => setSheetVisible(false)}>
      <TouchableWithoutFeedback onPress={() => setSheetVisible(false)}>
        <View style={styles.overlay}>
          <View style={styles.shareContainer}>
            <InviteLink
              title={title}
              link={`${link}`}
              style={styles.shareInnerView}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ShareLinkModal;
