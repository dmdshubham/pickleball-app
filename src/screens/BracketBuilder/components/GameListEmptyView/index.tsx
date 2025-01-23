import { View } from 'react-native';

import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import { styles } from './style';
import { t } from 'i18next';

const GameListEmptyView = ({ tab }) => {
  const getDynamicEmptyText = () => {
    let dynamicText: string = '';
    if (tab === 0) {
      dynamicText = t('Labels.brackets.playingText');
    } else if (tab === 1) {
      dynamicText = t('Labels.brackets.notPlayingText');
    } else if (tab === 2) {
      dynamicText = t('Labels.brackets.waitlistedText');
    } else if (tab === 3) {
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
