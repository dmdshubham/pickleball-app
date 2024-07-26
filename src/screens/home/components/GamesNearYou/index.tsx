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

const GamesNearYou = ({ handleClose }) => {

    const [listData, setListData] = useState(DummyData)

    return (
        <View>
            <ModalView>
                <View style={globalStyles.centeredView}>
                    <View style={styles.modalView}>
                        <View style={styles.topHeadingView}>
                            <PickleballYellow />
                            <View style={styles.headingTitleView}>
                                <Text
                                    content={"13 Games near you"}
                                    fontFamily={Fonts.workSansSemiBold}
                                    fontSize={FontSizes.fontMedium5}
                                />
                                <Text
                                    content={"6 Games . 7 Open play"}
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
        </View>
    );
};
export default GamesNearYou;

