import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { CloseYellow, PickleballYellow } from '@assets/images';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { DummyData } from '../../../../data/GamesNearList'
import ListItem from './ListItem';
import { Labels } from '@constants/labels';

const GamesNearYou = ({ handleClose }) => {

    const [listData, setListData] = useState(DummyData)

    return (
        <ModalView>
            <View style={globalStyles.centeredView}>
                <View style={styles.modalView}>
                    <View style={styles.topHeadingView}>
                        <PickleballYellow />
                        <View style={styles.headingTitleView}>
                            <Text
                                content={"13 " +  Labels.homeFeed.Games_near_you}
                                fontFamily={Fonts.workSansSemiBold}
                                fontSize={FontSizes.fontMedium5}
                            />
                            <Text
                                content={"6 " + Labels.exploreScreen.Games + " . " + "7 " + Labels.homeFeed.Open_play}
                                fontFamily={Fonts.sfProSemibold}
                                fontSize={FontSizes.fontSmall2}
                                style={styles.countStyle}
                            />
                        </View>
                        <TouchableOpacity onPress={handleClose} style={styles.closeImgStyle}>
                            <CloseYellow />
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        data={listData}
                        contentContainerStyle={styles.flatlistStyle}
                        style={styles.listMainStyle}
                        renderItem={({ item }) =>
                            <View>
                                <ListItem item={item} />
                            </View>
                        }>
                    </FlatList>
                </View>

            </View>
        </ModalView>
    );
};
export default GamesNearYou;

