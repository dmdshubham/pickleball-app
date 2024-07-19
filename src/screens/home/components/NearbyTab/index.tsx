// import Text from '@components/Text';
import React, { useState } from 'react';
import { View, FlatList, Text } from 'react-native';
import { styles } from './styles';
import { Color, ButtonRole } from '@constants/common';
import Button from '@components/Button';
import { Buttons, Labels } from '@constants/labels';
import { Games_nearby, Friends_looking, Game_requests, Tournaments_near, Location_marker } from '@assets/images';

const NearbyTab = () => {

    const [listData, setListData] = useState([{
        title: "CIBC Texas Open",
        startDate: "29 May",
        endDate: "2 June",
        address: "Oasis Tennis Club"
    },
    {
        title: "CIBC Texas Open",
        startDate: "29 May",
        endDate: "2 June",
        address: "Oasis Tennis Club"
    },
    {
        title: "CIBC Texas Open",
        startDate: "29 May",
        endDate: "2 June",
        address: "Oasis Tennis Club"
    }])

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

    const gridView = () => {
        return (
            <View>
                <View style={styles.squareOuterView}>
                    <View style={styles.squareView}>
                        <View style={styles.imageView}>
                            <Text style={styles.squareText}>0</Text>
                            <Games_nearby />
                        </View>
                        <Text style={styles.gamesText}>{Labels.homeFeed.Games_near_you}</Text>
                    </View>
                    <View style={styles.squareView}>
                        <View style={styles.imageView}>
                            <Text style={styles.squareText}>0</Text>
                            <Tournaments_near />
                        </View>
                        <Text style={styles.gamesText}>{Labels.homeFeed.Tournaments_near_you}</Text>
                    </View>
                </View>

                <View style={styles.squareOuterView}>
                    <View style={styles.squareView}>
                        <View style={styles.imageView}>
                            <Text style={styles.squareText}>0</Text>
                            <Friends_looking />
                        </View>
                        <Text style={styles.gamesText}>{Labels.homeFeed.Friends_looking}</Text>
                    </View>
                    <View style={styles.squareView}>
                        <View style={styles.imageView}>
                            <Text style={styles.squareText}>0</Text>
                            <Game_requests />
                        </View>
                        <Text style={styles.gamesText}>{Labels.homeFeed.Game_requests}</Text>
                    </View>
                </View>
            </View>
        )
    }

    const bottomHorizontalList = () => {
        return (
            <View style={styles.listContainer}>
                <FlatList data={listData}
                    horizontal
                    contentContainerStyle={{ gap: 10 }}
                    renderItem={({ item, index }) => renderListItems(item, index)}>
                </FlatList>
            </View>
        )
    }

    return (
        <View style={{ marginTop: 20 }}>
            {gridView()}
            {bottomHorizontalList()}

        </View>

    );
};
export default NearbyTab;

