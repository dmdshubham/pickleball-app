import React, { } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { Games_nearby, Friends_looking, Game_requests, Tournaments_near } from '@assets/images';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { Dimension, FontSizes, Fonts } from '@constants/common';

const NearbyGridView = () => {

    return (
        <View>
            <View style={styles.squareOuterView}>
                <View style={styles.squareView}>
                    <View style={styles.imageView}>
                        <Text
                            content={"0"}
                            fontFamily={Fonts.sfPro}
                            fontSize={Dimension.medium3}
                        />
                        <Games_nearby />
                    </View>
                    <Text
                        content={Labels.homeFeed.Games_near_you}
                        fontFamily={Fonts.workSans}
                        fontSize={FontSizes.fontMedium3}
                    />
                </View>
                <View style={styles.squareView}>
                    <View style={styles.imageView}>
                        <Text
                            content={"0"}
                            fontFamily={Fonts.sfPro}
                            fontSize={Dimension.medium3}
                        />
                        <Tournaments_near />
                    </View>
                    <Text
                        content={Labels.homeFeed.Tournaments_near_you}
                        fontFamily={Fonts.workSans}
                        fontSize={FontSizes.fontMedium3}
                    />
                </View>
            </View>

            <View style={styles.squareOuterView}>
                <View style={styles.squareView}>
                    <View style={styles.imageView}>
                        <Text
                            content={"0"}
                            fontFamily={Fonts.sfPro}
                            fontSize={Dimension.medium3}
                        />
                        <Friends_looking />
                    </View>
                    <Text
                        content={Labels.homeFeed.Friends_looking}
                        fontFamily={Fonts.workSans}
                        fontSize={FontSizes.fontMedium3}
                    />
                </View>
                <View style={styles.squareView}>
                    <View style={styles.imageView}>
                        <Text
                            content={"0"}
                            fontFamily={Fonts.sfPro}
                            fontSize={Dimension.medium3}
                        />
                        <Game_requests />
                    </View>
                    <Text
                        content={Labels.homeFeed.Game_requests}
                        fontFamily={Fonts.workSans}
                        fontSize={FontSizes.fontMedium3}
                    />
                </View>
            </View>
        </View>
    );
};
export default NearbyGridView;

