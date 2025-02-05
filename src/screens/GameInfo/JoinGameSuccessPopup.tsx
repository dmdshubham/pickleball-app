import { View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { JoinGameSuccessProps } from './types';
import Button from '@components/Button';
import { ButtonRole, Color, Percentages } from '@constants/common';
import UndoWhite from '@assets/images/undoWhite';

const JoinGameSuccessPopup = ({
  undoJoin,
  onContinue,
  isUndoEnable = true,
}: JoinGameSuccessProps) => {
  return (
    <ModalView>
      <View style={styles.centeredView}>
        <View style={styles.joinGameModal}>
          <View style={styles.textView}>
            <Text
              content={'Labels.gameScreen.gameJoined'}
              style={globalStyles.primaryText}
            />
          </View>
          <View style={styles.buttonContainer}>
            {isUndoEnable && (
              <Button
                width={Percentages.percent45}
                title={'Buttons.UNDO'}
                role={ButtonRole.transparentContainerYellow}
                color={Color.white}
                onPress={undoJoin}
                sideImageComponent={<UndoWhite />}
                titleStyle={styles.spaceIcon}
              />
            )}
            <Button
              width={
                isUndoEnable ? Percentages.percent45 : Percentages.percent60
              }
              color={Color.chineseBlack}
              title={'Buttons.CONTINUE'}
              role={ButtonRole.primary}
              onPress={onContinue}
            />
          </View>
        </View>
      </View>
    </ModalView>
  );
};
export default JoinGameSuccessPopup;
