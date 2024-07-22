import React, { useState } from 'react';
import { View, FlatList, Text, Image } from 'react-native';
import { styles } from './styles';
import { NEWS_DUMMY_IMG } from '@assets/images';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { Color, ButtonRole } from '@constants/common';
import { DummyData } from '@screens/home/NewsDummyList';


const SinglesNews = () => {

    const [listData, setListData] = useState(DummyData)

    const renderListItems = (item: object, index: any) => {
        return (
            <View style={styles.listMainView}>
                <View style={styles.listImgView}>
                    <Text style={styles.listTitleText}>Singles 2.0-3.0</Text>
                </View>
                <View style={styles.listTextView}>
                    <Text style={styles.listTitleText}>Sat, 13 April</Text>
                    <Text style={styles.dateText}>9:00am - 10:00am</Text>
                    <Text style={[styles.dateText, { fontSize: 12 }]}>Loews Hotels Coronado Bay Resort</Text>
                    <Text style={[styles.dateText, { fontSize: 12 }]}>Private . 3/4 players</Text>
                    <View style={{ flexDirection: 'row' }} >
                        <Button
                            onPress={() => { }} width={'200'} color={Color.chineseBlack} height={10} title={'View'} role={ButtonRole.primary} />
                        <Button
                            onPress={() => { }} color={Color.chineseBlack} height={10} title={'Join'} role={ButtonRole.primary} />
                   
                    </View>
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
export default SinglesNews;