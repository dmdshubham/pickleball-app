import React, { useState } from 'react';
import { View, FlatList, Image } from 'react-native';
import { styles } from './styles';
import { NEWS_DUMMY_IMG } from '@assets/images';
import { DummyData } from '@screens/home/NewsDummyList';
import Text from '@components/Text';
import { Fonts, FontSizes } from "@constants/common";

const NewsList = () => {

    const [listData, setListData] = useState(DummyData)

    const renderListItems = (item: object, index: any) => {
        return (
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
    };

    return (
        <View style={styles.listContainer}>
            <FlatList
                data={listData}
                renderItem={({ item, index }) => renderListItems(item, index)}>
            </FlatList>
        </View>
    );
};
export default NewsList;

