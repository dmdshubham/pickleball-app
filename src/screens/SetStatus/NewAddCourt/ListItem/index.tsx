import { View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import {
  FavouriteSelected,
  LocBlack,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, Spacing } from '@constants/common';
import { ListItemProps } from '../Types/types';
import Card from '@components/Card';

const ListItem = ({
  item,
  handleSelectCourt,
  selectedCourts,
}: ListItemProps) => {
  const getAddress = fullAddress => {
    return fullAddress
      ? fullAddress.split(',')[2] + ' ' + fullAddress.split(',')[3]
      : null;
  };
  const isFavorite = item?.flags?.includes('favorite');
  console.log('item', item);

  return (
    <TouchableOpacity onPress={() => handleSelectCourt(item)}>
      <Card>
        <View style={styles.listItemView}>
          <View style={styles.listFirstItemView}>
            {isFavorite ? <FavouriteSelected /> : <LocBlack />}
            <View style={{ width: '100%' }}>
              <Text
                content={item?.court_name?.trim()}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontSmall4}
                lineHeight={Spacing.large2}
                style={styles.textStyle}
              />
              <Text
                content={item?.full_address}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall4}
                style={styles.textStyle}
                color={Color.aquaMarine1}
              />
              <Text
                content={'5 friends playing'}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall4}
                style={styles.textStyle}
                color={Color.white}
              />
            </View>
          </View>
          {selectedCourts?.some(
            court => court?.location_id === item?.location_id,
          ) ? (
            <RadioSelected
              strokColor={Color.black}
              fillColor={Color.arcticLime}
            />
          ) : (
            <RadioUnseleted fillColor={Color.lightGrey} />
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
};

export default ListItem;
