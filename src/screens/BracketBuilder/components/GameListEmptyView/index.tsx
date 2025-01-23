import { View } from 'react-native';

import Text from '@components/Text';
import { Color, CountInt, Fonts, FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import { styles } from './style';
import { t } from 'i18next';

const GameListEmptyView = ({ tab }) => {
  const getDynamicEmptyText = () => {
    let dynamicText: string = '';
    if (tab === CountInt.count0) {
      dynamicText = t('Labels.brackets.playingText');
    } else if (tab === CountInt.count1) {
      dynamicText = t('Labels.brackets.notPlayingText');
    } else if (tab === CountInt.count2) {
      dynamicText = t('Labels.brackets.waitlistedText');
    } else if (tab === CountInt.count3) {
      dynamicText = t('Labels.brackets.invitedText');
    }
    return dynamicText;
  };

  return (
    <View style={styles.wrapper}>
      <Text
        fontSize={rf(FontSizes.fontMedium1)}
        content={getDynamicEmptyText()}
        fontFamily={Fonts.sfProLight}
        color={Color.lightWhite}
      />
    </View>
  );
};
export default GameListEmptyView;
