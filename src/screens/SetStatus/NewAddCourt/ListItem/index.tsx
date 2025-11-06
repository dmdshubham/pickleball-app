import { View } from 'react-native';
import { styles } from './styles';
import { FavouriteSelected, LocBlack } from '@assets/images';
import Text from '@components/Text';
import { Color, CountInt, Fonts, FontSizes, Spacing } from '@constants/common';
import { ListItemProps } from '../Types/types';
import Card from '@components/Card';
import TouchableOpacity from '@components/Touchable';
import { useTheme } from '@styles/theme/ThemeProvider';
import UnSelectedCheckBox from '@assets/images/unselectedCheckBox';
import { CheckboxIcon } from '@assets/images/checkbox';

const ListItem = ({
  item,
  handleSelectCourt,
  selectedCourts,
}: ListItemProps) => {
  const isFavorite = item?.flags?.includes('favorite');
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={() => handleSelectCourt(item)}>
      <Card>
        <View style={styles.listItemView}>
          <View style={styles.listFirstItemView}>
            {isFavorite ? (
              <FavouriteSelected />
            ) : (
              <LocBlack
                fill={theme.colors.primary}
                color={theme.colors.background}
              />
            )}
            <View style={styles.width100}>
              <Text
                content={item?.court_name?.trim()}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontSmall4}
                lineHeight={Spacing.large2}
                style={styles.textStyle}
                color={!theme.dark ? Color.chineseBlack : Color.white}
              />
              <Text
                content={item?.full_address}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall4}
                style={styles.textStyle}
                color={theme.dark ? Color.aquaMarine1 : Color.greyDim}
              />
              <Text
                content={`${item?.count_friends_playing || CountInt.count0} Friends playing`}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall4}
                style={styles.textStyle}
                color={!theme.dark ? Color.chineseBlack : Color.white}
              />
            </View>
          </View>
          {selectedCourts?.some(
            court => court?.location_id === item?.location_id,
          ) ? (
            <CheckboxIcon />
          ) : (
            <UnSelectedCheckBox />
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
};

export default ListItem;
