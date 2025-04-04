import { View } from 'react-native';
import { styles } from './styles';
import {
  FavouriteSelected,
  LocBlack,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';
import TouchableOpacity from '@components/Touchable';

const ListItem = ({
  item,
  handleSelectCourt,
  selectedCourts,
}: ListItemProps) => {
  const isFavorite = item?.flags?.includes('favorite');
  return (
    <TouchableOpacity onPress={() => handleSelectCourt(item)}>
      <View style={styles.listItemView}>
        <View style={styles.listFirstItemView}>
          {isFavorite ? <FavouriteSelected /> : <LocBlack />}
          <Text
            content={item?.court_name?.trim()}
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium1}
            style={styles.textStyle}
          />
        </View>
        {selectedCourts?.some(
          court => court?.location_id === item?.location_id,
        ) ? (
          <RadioSelected />
        ) : (
          <RadioUnseleted />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default ListItem;
