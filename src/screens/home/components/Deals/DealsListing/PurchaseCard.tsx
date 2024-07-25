import React, { } from 'react';
import { View, Image } from 'react-native';
import { styles } from './styles';
import { NEWS_DUMMY_IMG } from '@assets/images';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, Spacing } from "@constants/common";

const PurchaseCard = ({ item }) => (
    <View style={styles.purchaseCardMainView}>
        <View style={styles.purchaseCardImgView} />
        <View style={styles.purchaseCardTextView}>
            <View style={styles.discountView} >
                <Text
                    content={item.PurchaseCardDiscount}
                    fontFamily={Fonts.sfProRegular}
                    fontSize={FontSizes.fontSmall2}
                    style={{color:'black'}}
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
                style={{ marginTop: Spacing.medium1 }}
                fontFamily={Fonts.workSansRegular}
                fontSize={FontSizes.fontMedium3}
                style={{color:"#D9F518", marginTop:10}}
            />

        </View>
    </View>
);

export default PurchaseCard;
