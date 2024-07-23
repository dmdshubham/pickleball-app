import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { Pink_heart, Singles_bat } from '@assets/images';
import Button from '@components/Button';
import { ButtonRole, Percentages, Color, Fonts, FontSizes, } from '@constants/common';
import { DummyData } from '@screens/home/SinglesNewsDummyList';
import NewsVideoView from '../../screens/home/components/NewsVideoView';
import Text from '@components/Text';
import { Labels } from '@constants/labels';

const SinglesDoublesNews = () => {

    const [listData, setListData] = useState(DummyData)

    const renderListItems = (item: object, index: any) => {
        return (
            <View>
                <View style={styles.listMainView}>
                    <View style={styles.listImgView}>
                        <Text
                            content={item.type}
                            fontFamily={Fonts.workSansRegular}
                            fontSize={FontSizes.fontMedium5}
                            color={Color.black}
                        />
                        <View style={styles.singlesBatImg}>
                            <Singles_bat />
                        </View>
                    </View>
                    <View style={styles.listTextView}>
                        <Text
                            content={item.date}
                            fontFamily={Fonts.workSansRegular}
                            fontSize={FontSizes.fontMedium5}
                        />
                        <Text
                            content={item.time}
                            fontFamily={Fonts.sfProRegular}
                            fontSize={FontSizes.fontSmall5}
                            style={styles.dateText}
                        />
                        <View style={styles.pinkHeartView}>
                            <Pink_heart />
                            <Text
                                content={item.address}
                                fontFamily={Fonts.sfProRegular}
                                fontSize={FontSizes.fontSmall5}
                                style={styles.addressText}
                            />
                        </View>
                        <Text
                            content={Labels.homeFeed.Private + item.players}
                            fontFamily={Fonts.sfProRegular}
                            fontSize={FontSizes.fontSmall2}
                            style={styles.addressText}
                        />
                        <View style={styles.buttonsView} >
                            <Button
                                width={Percentages.percent45}
                                title={Labels.homeFeed.View}
                                role={ButtonRole.transparentContainerYellow}
                                color={Color.white}
                                onPress={() => { }}
                            />
                            <Button
                                width={Percentages.percent45}
                                color={Color.chineseBlack}
                                title={Labels.homeFeed.Join}
                                role={ButtonRole.primary}
                                onPress={() => { }}
                            />
                        </View>
                    </View>
                </View>
                <NewsVideoView />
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
export default SinglesDoublesNews;