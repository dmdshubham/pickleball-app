import { View } from 'react-native';
import { styles } from './styles';
import {
  FavouriteSelected,
  LocBlack,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';
import TouchableOpacity from '@components/Touchable';
import { useTheme } from '@styles/theme/ThemeProvider';

const ListItem = ({
  item,
  handleSelectCourt,
  selectedCourts,
}: ListItemProps) => {
  const isFavorite = item?.flags?.includes('favorite');
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={() => handleSelectCourt(item)}>
      <View style={styles.listItemView}>
        <View style={styles.listFirstItemView}>
          {isFavorite ? (
            <FavouriteSelected />
          ) : (
            <LocBlack fill={Color.lightGrey} />
          )}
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
          <RadioSelected
            strokColor={theme.colors.background}
            fillColor={theme.colors.primary}
          />
        ) : (
          <RadioUnseleted fillColor={theme.colors.text} />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default ListItem;
