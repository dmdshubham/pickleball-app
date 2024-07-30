import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { Location_marker } from '@assets/images';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { Color, ButtonRole } from '@constants/common';
import { DummyData } from '../../../../data/NearbyDummyList'
import Text from '@components/Text';
import { Spacing, FontSizes, Fonts } from '@constants/common';
import { ItemProps } from './types';

const NearbyHorizontalList = () => {

    const [listData, setListData] = useState(DummyData)

    const renderListItems = (item: ItemProps) => {
        return (
            <View style={styles.listMainView}>
                <View style={styles.listImgView} />
                <View style={styles.listTextView}>
                    <Text
                        content={item.startDate + "-" + item.endDate}
                        fontFamily={Fonts.sfProRegular}
                        fontSize={FontSizes.fontSmall2}
                    />
                    <Text
                        content={item.title}
                        style={{ marginTop: Spacing.medium1 }}
                        fontFamily={Fonts.sfProRegular}
                        fontSize={FontSizes.fontMedium3}
                    />
                    <View style={styles.locationView}>
                        <Location_marker />
                        <Text
                            content={item.address}
                            fontFamily={Fonts.sfProRegular}
                            fontSize={FontSizes.fontSmall2}
                            style={{ marginVertical: Spacing.medium1, marginLeft: Spacing.small3 }}
                        />
                    </View>
                    <Button
                        onPress={() => { }} color={Color.chineseBlack} height={Spacing.medium1} title={Buttons.REGISTER_NOW} role={ButtonRole.primary} />
                </View>
            </View>
        );
    };

    return (
        <View style={styles.listContainer}>
            <FlatList data={listData}
                horizontal
                contentContainerStyle={styles.flatlistStyle}
                renderItem={({ item }) => renderListItems(item)}>
            </FlatList>
        </View>
    );
};
export default NearbyHorizontalList;

