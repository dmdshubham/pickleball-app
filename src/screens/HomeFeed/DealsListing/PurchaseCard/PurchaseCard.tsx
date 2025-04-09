import { Image, View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Color, CountInt, Fonts, FontSizes, Opacity } from '@constants/common';
import { PurchaseCardPros } from '../Types/types';
import { getAssetsFullUrl } from '@utils/commonUtils';
import ImageSlider from '@components/ImageSlider';
import TouchableOpacity from '@components/Touchable';
import globalStyles from '@styles/globalStyles';

const PurchaseCard = ({ item, onCardPress }: PurchaseCardPros) => (
  <TouchableOpacity
    onPress={onCardPress}
    style={[styles.purchaseCardMainView, globalStyles.cardBorder]}
    disabled={item?.image?.length > 1 ? true : false}>
    {item?.image?.length > CountInt.count1 ? (
      <View style={styles.purchaseCardImgView}>
        <ImageSlider images={item.image} />
      </View>
    ) : (
      <View style={styles.purchaseCardImgView}>
        <Image
          style={styles.dealImg}
          source={{ uri: getAssetsFullUrl(item.image[0]) }}
        />
      </View>
    )}
    <TouchableOpacity
      activeOpacity={Opacity.opacity7}
      onPress={onCardPress}
      style={styles.purchaseCardTextView}>
      <Text
        content={item.title}
        fontFamily={Fonts.sfProMedium}
        fontSize={FontSizes.fontMedium1}
        numberOfLines={2}
      />
      {/* Removing code as per discussion with Jason. */}
      {/* <View style={styles.discountView}>
        <Text
          content={item.offerTag ?? ""}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontSmall2}
          style={styles.discountText}
        />
      </View> */}
      <Text
        content={item.description ?? ''}
        style={styles.purchaseItemName}
        fontFamily={Fonts.interRegular}
        fontSize={FontSizes.fontMedium1}
        color={Color.textGray}
        numberOfLines={3}
      />
      {/* <Text
        content={item.purchaseAmount ?? ""}
        fontFamily={Fonts.workSansRegular}
        fontSize={FontSizes.fontSmall2}
        style={styles.purchaseItemName}
      /> */}
    </TouchableOpacity>
  </TouchableOpacity>
);

export default PurchaseCard;
