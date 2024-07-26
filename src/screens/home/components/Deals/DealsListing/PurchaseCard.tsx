import React, { } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes, Spacing } from "@constants/common";

const PurchaseCard = ({ item }) => (
    <View style={styles.purchaseCardMainView}>
        <View style={styles.purchaseCardImgView} />
        <View style={styles.purchaseCardTextView}>
            <View style={styles.discountView} >
                <Text
                    content={item.PurchaseCardDiscount}
                    fontFamily={Fonts.sfProRegular}
                    fontSize={FontSizes.fontSmall2}
                    style={styles.discountText}
                />
            </View>
            <Text
                content={item.purchaseItemName}
                style={{ marginTop: Spacing.medium1 }}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall2}
            />
            <Text
                content={item.purchaseAmount}
                fontFamily={Fonts.workSansRegular}
                fontSize={FontSizes.fontMedium3}
                style={styles.purchaseAmount}
            />
        </View>
    </View>
);

export default PurchaseCard;
