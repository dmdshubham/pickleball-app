import React, { useState} from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { Games_nearby, Friends_looking, Game_requests, Tournaments_near } from '@assets/images';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { Dimension, FontSizes, Fonts } from '@constants/common';
import GamesNearYou from '../../GamesNearYou';
import TournamentsNearYou from '../../TournamentsNearYou';

const NearbyGridView = () => {

    const [isVisibleGamesNear,setIsVisibleGamesNear] = useState(false);
    const [isVisibleTournamentsNear,setIsVisibleTournamentsNear] = useState(false);

    const handleClose = () => setIsVisibleGamesNear(false);

    const handleCloseTournaments = () => setIsVisibleTournamentsNear(false);
    
    return (
        <View>
            <View style={styles.squareOuterView}>
                <TouchableOpacity onPress={()=>setIsVisibleGamesNear(true)}  style={styles.squareView}>
                    <View style={styles.imageView}>
                        <Text
                            content={"0"}
                            fontFamily={Fonts.sfProRegular}
                            fontSize={Dimension.medium3}
                        />
                        <Games_nearby />
                    </View>
                    <Text
                        content={Labels.homeFeed.Games_near_you}
                        fontFamily={Fonts.workSansRegular}
                        fontSize={FontSizes.fontMedium3}
                    />
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>setIsVisibleTournamentsNear(true)}  style={styles.squareView}>
                    <View style={styles.imageView}>
                        <Text
                            content={"0"}
                            fontFamily={Fonts.sfProRegular}
                            fontSize={Dimension.medium3}
                        />
                        <Tournaments_near />
                    </View>
                    <Text
                        content={Labels.homeFeed.Tournaments_near_you}
                        fontFamily={Fonts.workSansRegular}
                        fontSize={FontSizes.fontMedium3}
                    />
                </TouchableOpacity>
            </View>

            <View style={styles.squareOuterView}>
                <View style={styles.squareView}>
                    <View style={styles.imageView}>
                        <Text
                            content={"0"}
                            fontFamily={Fonts.sfProRegular}
                            fontSize={Dimension.medium3}
                        />
                        <Friends_looking />
                    </View>
                    <Text
                        content={Labels.homeFeed.Friends_looking}
                        fontFamily={Fonts.workSansRegular}
                        fontSize={FontSizes.fontMedium3}
                    />
                </View>
                <View style={styles.squareView}>
                    <View style={styles.imageView}>
                        <Text
                            content={"0"}
                            fontFamily={Fonts.sfProRegular}
                            fontSize={Dimension.medium3}
                        />
                        <Game_requests />
                    </View>
                    <Text
                        content={Labels.homeFeed.Game_requests}
                        fontFamily={Fonts.workSansRegular}
                        fontSize={FontSizes.fontMedium3}
                    />
                </View>
            </View>
            {isVisibleGamesNear ? <GamesNearYou handleClose={handleClose} /> : null}
            {isVisibleTournamentsNear ? <TournamentsNearYou handleCloseTournaments={handleCloseTournaments} /> : null}
        </View>
    );
};
export default NearbyGridView;

