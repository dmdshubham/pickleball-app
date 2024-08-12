import { View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Buttons, Labels } from '@constants/labels';
import { useNavigation } from '@react-navigation/native';
import { GAME_RESULTS } from '@constants/screens';
import { useState } from 'react';

interface EndGameProps {
    handleClose: () => void;
    endGame: () => void;
}

const EndGamePopup = ({
  handleClose, 
  endGame
}: EndGameProps) => {
  const navigation = useNavigation();

  const handleEndGame = () =>{
    endGame();
    navigation.navigate(GAME_RESULTS);
    handleClose();
  };

  return (
    <ModalView>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.textView}>
            <Text
              content={Labels.setStatus.Want_End_The_Game}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontLarge6}
            />
          </View>
          <OnboardingFooter
            backTitle={Buttons.CANCEL}
            nextTitle={Buttons.End_Game}
            onBackPress={handleClose}
            onNextPress={() => handleEndGame()}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default EndGamePopup;
