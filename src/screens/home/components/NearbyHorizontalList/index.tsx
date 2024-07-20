import React, { useState } from 'react';
import { View, FlatList, Text } from 'react-native';
import { styles } from './styles';
import { Location_marker } from '@assets/images';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { Color, ButtonRole } from '@constants/common';
import { DummyData } from '@screens/home/NearbyDummyList';

const NearbyHorizontalList = () => {

    const [listData, setListData] = useState(DummyData)

    const renderListItems = (item: object, index: any) => {
        return (
            <View style={styles.listMainView}>
                <View style={styles.listImgView}>

                </View>
                <View style={styles.listTextView}>
                    <Text style={styles.dateText}>{item.startDate} - {item.endDate}</Text>
                    <Text style={styles.listTitleText}>{item.title}</Text>
                    <View style={styles.locationView}>
                        <Location_marker />
                        <Text style={styles.listAddressText}>{item.address}</Text>
                    </View>
                    <Button
                        onPress={() => { }} color={Color.chineseBlack} height={10} title={Buttons.REGISTER_NOW} role={ButtonRole.primary} />
                </View>
            </View>
        );
    };

    return (
        <View style={styles.listContainer}>
            <FlatList data={listData}
                horizontal
                contentContainerStyle={{ gap: 10 }}
                renderItem={({ item, index }) => renderListItems(item, index)}>
            </FlatList>
        </View>
    );
};
export default NearbyHorizontalList;

