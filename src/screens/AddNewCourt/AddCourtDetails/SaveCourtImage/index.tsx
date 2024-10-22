import React from 'react';
import { View, Modal, Image } from 'react-native';
import Text from '@components/Text';
import globalStyles from '../../../../styles/globalStyles';
import { Buttons, Labels } from '../../../../constants/labels';
import { styles } from './styles';
import OnboardingFooter from '@components/Footer/Onboarding';
import { SaveCourtImageProps } from './Types/Types';

const SaveCourtImageModal = ({
  modalVisibleImgSaved,
  courtPic,
  setModalVisibleImgSaved,
  setIsSaveClicked,
}: SaveCourtImageProps) => {
  return (
    <Modal
      transparent={true}
      animationType="slide"
      visible={modalVisibleImgSaved}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.uploadImages}>
            <Text
              style={[globalStyles.primaryText, styles.headingTxt]}
              content={'Labels.addCourt.New_Court_Pic'}
            />
          </View>
          {courtPic ? (
            <Image
              style={styles.imageStyle}
              resizeMode="center"
              source={{ uri: courtPic }}
            />
          ) : null}
          <OnboardingFooter
            backTitle={'Buttons.CANCEL'}
            nextTitle={'Buttons.SAVE'}
            onBackPress={() => {
              setModalVisibleImgSaved(false);
              setIsSaveClicked(false);
            }}
            onNextPress={() => {
              setIsSaveClicked(true);
              setModalVisibleImgSaved(false);
            }}
          />
        </View>
      </View>
    </Modal>
  );
};

export default SaveCourtImageModal;
