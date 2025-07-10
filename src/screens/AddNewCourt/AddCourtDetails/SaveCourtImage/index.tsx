import React from 'react';
import { View, Modal, Image } from 'react-native';
import Text from '@components/Text';
import globalStyles from '../../../../styles/globalStyles';
import { Buttons, Labels } from '../../../../constants/labels';
import { createStyles } from './styles';
import OnboardingFooter from '@components/Footer/Onboarding';
import { SaveCourtImageProps } from './Types/Types';
import ModalView from '@components/ModalView';
import { useTheme } from '@styles/theme/ThemeProvider';

const SaveCourtImageModal = ({
  modalVisibleImgSaved,
  courtPic,
  setModalVisibleImgSaved,
  setIsSaveClicked,
}: SaveCourtImageProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <ModalView
      showBlurBackground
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
            <Image style={styles.imageStyle} source={{ uri: courtPic }} />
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
    </ModalView>
  );
};

export default SaveCourtImageModal;
