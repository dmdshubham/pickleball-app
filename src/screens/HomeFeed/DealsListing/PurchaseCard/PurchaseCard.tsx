import { Image, View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { PurchaseCardPros } from '../Types/types';
import { getAssetsFullUrl } from '@utils/commonUtils';

const PurchaseCard = ({ item }: PurchaseCardPros) => (
  <View style={styles.purchaseCardMainView}>
    <View style={styles.purchaseCardImgView} >
      <Image
        style={styles.dealImg}
        source={{ uri: getAssetsFullUrl(item.image) }}
      />
    </View>
    <View style={styles.purchaseCardTextView}>
      <View style={styles.discountView}>
        <Text
          content={item.offerTag ?? ""}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontSmall2}
          style={styles.discountText}
        />
      </View>
      <Text
        content={item.description ?? ""}
        style={styles.purchaseItemName}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontSmall2}
      />
      <Text
        content={item.purchaseAmount ?? ""}
        fontFamily={Fonts.workSansRegular}
        fontSize={FontSizes.fontMedium3}
        style={styles.purchaseAmount}
      />
    </View>
  </View>
);

export default PurchaseCard;
