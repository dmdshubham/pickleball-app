import React, { useState } from 'react';
import { View, FlatList, Text, Image } from 'react-native';
import { styles } from './styles';
import { NEWS_DUMMY_IMG } from '@assets/images';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { Color, ButtonRole } from '@constants/common';
import { DummyData } from '@screens/home/NewsDummyList';

const NewsList = () => {

    const [listData, setListData] = useState(DummyData)

    const renderListItems = (item: object, index: any) => {
        return (
            <View style={styles.listMainView}>
                <View style={styles.listImgView}>
                    <Image style={styles.listImgView} source={NEWS_DUMMY_IMG} />
                </View>
                <View style={styles.listTextView}>
                    <Text style={styles.listTitleText}>{item.title}</Text>
                    <Text style={styles.dateText}>{item.date} . {item.time}</Text>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.listContainer}>
            <FlatList data={listData}
                contentContainerStyle={{ gap: 10 }}
                renderItem={({ item, index }) => renderListItems(item, index)}>
            </FlatList>
        </View>
    );
};
export default NewsList;

