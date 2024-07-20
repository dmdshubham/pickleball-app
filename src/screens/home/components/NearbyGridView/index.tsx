import React, { } from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';
import { Games_nearby, Friends_looking, Game_requests, Tournaments_near } from '@assets/images';
import { Labels } from '@constants/labels';

const NearbyGridView = () => {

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
    );
};
export default NearbyGridView;

