import React from 'react';
import { View, TouchableWithoutFeedback } from 'react-native';
import { createStyless, styles } from './styles';
import { ShareModalProps } from './types';
import InviteLink from '@components/InviteLink';
import ModalView from '@components/ModalView';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { clearShareUrl } from '@redux/reducers/tinyUrlSlice';
import { useTheme } from '@styles/theme/ThemeProvider';

const ShareLinkModal = ({
  isSheetVisible,
  setSheetVisible,
  title,
  link,
  shareMessage,
  onCloseShare,
}: ShareModalProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const onClosePopup = () => {
    dispatch(clearShareUrl());
    setSheetVisible(false);
    onCloseShare && onCloseShare();
  };
  const { theme } = useTheme();
  const styles = createStyless(theme);
  return (
    <ModalView
      visible={isSheetVisible}
      onRequestClose={onClosePopup}
      showBlurBackground={true}
      animation="fade">
      <TouchableWithoutFeedback onPress={onClosePopup}>
        <View style={styles.overlay}>
          <View style={styles.shareContainer}>
            <InviteLink
              title={title}
              link={`${link}`}
              shareMessage={shareMessage ?? ''}
              style={styles.shareInnerView}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </ModalView>
  );
};

export default ShareLinkModal;
