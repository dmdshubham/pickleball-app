import { View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes, Spacing } from '@constants/common';
import { ListItemProps, PurchaseCardPros } from '../Types/types';

const PurchaseCard = ({ item }: PurchaseCardPros) => (
  <View style={styles.purchaseCardMainView}>
    <View style={styles.purchaseCardImgView} />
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
