import React from 'react';
import { View, TouchableWithoutFeedback } from 'react-native';
import { styles } from './styles';
import { ShareModalProps } from './types';
import InviteLink from '@components/InviteLink';
import ModalView from '@components/ModalView';

const ShareLinkModal = ({
  isSheetVisible,
  setSheetVisible,
  title,
  link,
}: ShareModalProps) => {
  return (
    <ModalView
      visible={isSheetVisible}
      onRequestClose={() => setSheetVisible(false)}
      showBlurBackground={true}
      animation="fade">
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
    </ModalView>
  );
};

export default ShareLinkModal;
