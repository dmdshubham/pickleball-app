import { View } from 'react-native';
import { styles } from './styles';
import { FavouriteSelected } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';
import { Labels } from '@constants/labels';
import { convertTo12HourFormat } from '@utils/commonUtils';
import { CourtAndTimeListType } from '@enums/ENUM';

const ListItem = ({ item, screen, type }: ListItemProps) => {
  return (
    <View style={styles.listItemView}>
      {screen === Labels.setStatus.Fav_Courts ?
        <FavouriteSelected />
        :
        null
      }
      <Text
        content={type === CourtAndTimeListType.TIMES ? convertTo12HourFormat(
          `${item?.time_from} - ${item?.time_to}`,
        ): item?.court_name}
        fontFamily={Fonts.workSansSemiBold}
        fontSize={FontSizes.fontMedium1}
        style={screen === Labels.setStatus.Fav_Courts ? styles.textStyle : {}}
      />
    </View>
  );
};

export default ListItem;
