import { useState } from 'react';
import { View, Image } from 'react-native';
import { styles } from './styles';
import { NEWS_DUMMY_IMG } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';

const ListItem = ({ item }: ListItemProps) => {
  const [imageIndex, setImageIndex] = useState(1)
  const totalImages = 5
  return(
  <View style={styles.listMainView}>
    <Image style={styles.listImgView} source={NEWS_DUMMY_IMG} />
    <View style={styles.yellowBoxView}>
      <Text
        content={`${imageIndex.toString()}/${totalImages}`}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontSmall2}
        style={styles.discountText}
      />
    </View>
    <View style={styles.listTextView}>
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
    </View>
  </View>
);
}

export default ListItem;
