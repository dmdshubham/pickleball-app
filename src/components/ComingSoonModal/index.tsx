import React from 'react';
import { View } from 'react-native';
import { ComingSoon } from '@assets/images';
import Button from '@components/Button';
import ModalView from '@components/ModalView';
import { ButtonRole } from '@constants/common';
import { createStyles, styles } from './styles';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';

interface ComingSoonModalProps {
  visible: boolean;
  onRequestClose: () => void;
}

const ComingSoonModal = ({ visible, onRequestClose }: ComingSoonModalProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <ModalView
      visible={visible}
      onRequestClose={onRequestClose}
      showBlurBackground={true}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <ComingSoon style={styles.image} />
          <Text
            content={'Labels.common.comingSoon'}
            style={styles.comingSoonText}
          />
          <Text
            content={'Labels.common.comingSoonDesc'}
            style={styles.descriptionText}
          />
          <Button
            title={'Buttons.CLOSE'}
            onPress={onRequestClose}
            role={ButtonRole.primary}
            style={styles.closeButton}
          />
        </View>
      </View>
    </ModalView>
  );
};

export default ComingSoonModal;
