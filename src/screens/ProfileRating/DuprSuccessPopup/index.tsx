import React from 'react';
import { View } from 'react-native';
import Text from '@components/Text';
import ModalView from '@components/ModalView';
import styles from './styles';
import { ANIMATION_TYPE } from '@constants/enum';
import { Labels } from '@constants/labels';
import LoaderIcon from '@assets/images/loaderIcon';

const DuprSuccessPopup = () => {
  return (
    <ModalView
      transparent
      visible={true}
      animationType={ANIMATION_TYPE.FADE}
      showBlurBackground
      onRequestClose={() => {}}>
      <View style={styles.overlay}>
        <LoaderIcon />
        <Text content={Labels.ratings.DuprSync} style={styles.alertText} />
        <Text
          content={Labels.ratings.DuprSyncDesc}
          style={styles.alertTextDesc}
        />
      </View>
    </ModalView>
  );
};

export default DuprSuccessPopup;
