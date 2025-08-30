import { View } from 'react-native';
import { styles } from './styles';
import { FavouriteSelected, LocBlack } from '@assets/images';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  IconSize,
  Spacing,
} from '@constants/common';
import { ListItemProps } from '../Types/types';
import TouchableOpacity from '@components/Touchable';
import { useTheme } from '@styles/theme/ThemeProvider';

const ListItem = ({
  item,
  handleSelectCourt,
  selectedCourts,
}: ListItemProps) => {
  const isSelected = selectedCourts?.some(
    court => court?.location_id === item?.location_id,
  );
  const isFavorite = item?.flags?.includes('favorite');
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={() => handleSelectCourt(item)}>
      <View style={styles.listItemView}>
        <View style={styles.listFirstItemView}>
          {isFavorite ? (
            <FavouriteSelected
              width={IconSize.iconSize48}
              height={IconSize.iconSize48}
            />
          ) : (
            <LocBlack
              width={IconSize.iconSize48}
              height={IconSize.iconSize48}
              fill={Color.lightGrey}
            />
          )}
          <View style={styles.locationTextWrapper}>
            <Text
              content={item?.court_name?.trim()}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              numberOfLines={CountInt.count2}
            />
            <Text
              content={`${item.city ? item.city + ', ' : ''}${[item.state_abbreviation, item.country_abbreviation].filter(Boolean).join(' ')}`}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
              lineHeight={Spacing.large2}
            />
          </View>
        </View>

        <View
          style={[
            styles.radioButton,
            {
              borderColor: isSelected ? theme.colors.primary : Color.lightGrey,
            },
          ]}>
          {isSelected && (
            <View
              style={[
                styles.radioButtonInner,
                {
                  backgroundColor: theme.colors.primary,
                  borderColor: Color.lightGrey,
                },
              ]}
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ListItem;
