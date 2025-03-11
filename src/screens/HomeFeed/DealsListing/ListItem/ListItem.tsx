import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes, Spacing, windowWidth } from '@constants/common';
import { ListItemProps } from '../Types/types';
import ImageSlider from '@components/ImageSlider';

//TODO: This file is not in use, will delete in future
const ListItem = ({ item, onCardPress }: ListItemProps) => {
  const horizontalMargin = Spacing.medium3

  const getImageWidth = () => {
    return windowWidth - (horizontalMargin*2)
  }
  return(
  <View 
    style={[styles.listMainView, {
      marginHorizontal: Spacing.medium3,
    }]}
  >
    <ImageSlider images={item.images} imageWidth={getImageWidth()} />
    <TouchableOpacity
      style={styles.listTextView}
      onPress={onCardPress}
    >
      <Text
        content={item.visitCount ?? ""}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontSmall2}
      />
      <Text
        content={`Get ${item.discount} off`}
        fontFamily={Fonts.workSansRegular}
        fontSize={FontSizes.fontMedium3}
        style={styles.dateText}
      />
      <Text
        content={item.description}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontSmall2}
        style={styles.dateText}
      />
    </TouchableOpacity>
  </View>
);
}

export default ListItem;
