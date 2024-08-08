import Text from '@components/Text';
import { Fonts, FontSizes, ButtonRole } from '@constants/common';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';

const GameTimer = () => {

  return (
    <View style={styles.container}>
      <View>
        <Text
          content={Labels.setStatus.Game_Timer}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
        />
        <Text
          content={'00:00'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          style={styles.timerText}
        />
      </View>
      <View style={styles.BtnView}>
        <Button
          onPress={() => { }}
          title={Buttons.START}
          role={ButtonRole.primary}
        />
      </View>
    </View>
  );
};

export default GameTimer;
