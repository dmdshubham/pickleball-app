import React, { } from 'react';
import { View, Image } from 'react-native';
import { styles } from './styles';
import { NEWS_DUMMY_IMG } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from "@constants/common";
import { ListItemProps } from '../Types/types';

const ListItem = ({ item} : ListItemProps) => (
    <View style={styles.listMainView}>
        <View style={styles.listImgView}>
            <Image style={styles.listImgView} source={NEWS_DUMMY_IMG} />
        </View>
        <View style={styles.listTextView}>
            <Text
                content={item.title}
                fontFamily={Fonts.workSansRegular}
                fontSize={FontSizes.fontMedium5}
            />
            <Text
                content={item.date + " . " + item.time}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall2}
                style={styles.dateText}
            />
        </View>
    </View>
);

export default ListItem;
