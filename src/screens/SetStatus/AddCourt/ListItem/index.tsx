import { View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { FavouriteSelected, LocBlack, RadioSelected, RadioUnseleted } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';

const ListItem = ({ item, handleSelectCourt, selectedCourts }: ListItemProps) => {
  const isFavorite = item?.flags?.includes('favorite');
  return (
    <View style={styles.listItemView}>
      <View style={styles.listFirstItemView}>
        {isFavorite ? (
          <FavouriteSelected />
        ) : (
          <LocBlack />
        )}
        <Text
          content={item?.court_name}
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontMedium1}
          style={styles.textStyle}
        />
      </View>
      <TouchableOpacity onPress={() => handleSelectCourt(item)}>
        {selectedCourts?.some(court => court?.location_id === item?.location_id) ? (
          <RadioSelected />
        ) : (
          <RadioUnseleted />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default ListItem;
