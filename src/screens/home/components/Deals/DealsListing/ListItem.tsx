import React, { } from 'react';
import { View, Image } from 'react-native';
import { styles } from './styles';
import { NEWS_DUMMY_IMG } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from "@constants/common";

const ListItem = ({ item }) => (
    <View style={styles.listMainView}>
        
        <Image style={styles.listImgView} source={NEWS_DUMMY_IMG} />
        <View style={{ width: 40, borderRadius: 16, backgroundColor: '#D9F518', position:'absolute', paddingVertical:3, alignSelf:'flex-end', alignItems:'center', right:10, top:10 }}>
            <Text
                content={'0/5'}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall2}
                style={{ color: "black" }}
            />
        </View>
        <View style={styles.listTextView}>
            <Text
                content={item.visit}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall2}
            />
            <Text
                content={item.discount}
                fontFamily={Fonts.workSansRegular}
                fontSize={FontSizes.fontMedium3}
                style={styles.dateText}
            />
            <Text
                content={item.address}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall2}
                style={styles.dateText}
            />
        </View>
    </View>
);

export default ListItem;
