import React from 'react';
import { View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import { Fonts, FontSizes } from '../../../constants/common';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { styles } from './styles'
import { Buttons, Labels } from '@constants/labels';
import { BG_SAVED_GAMES } from '@assets/images';
import GameScore from './GameScore';
import { SavedGameProps } from './types';
import { HOME_FEED } from '@constants/screens';
import { useNavigation } from '@react-navigation/native';

//TODO : the content here is from API and need to create common component if multiple CircleProfiles

const SavedGames = ({ gameType = 'singles', resultType = 'looser' }: SavedGameProps) => {

    const navigation = useNavigation();
    const resultContent = (resultType: string) => {
        return resultType === 'winner' ? Labels.savedGames.winnerNote : Labels.savedGames.winnerNote
    }
    
    return (
        <ImageBackground image={BG_SAVED_GAMES}>
            <View>
                <View style={styles.modelContainer}>
                    <View style={styles.subContainer}>
                        <Text
                            content={resultContent(resultType)}
                            fontFamily={Fonts.workSansSemiBold}
                            fontSize={FontSizes.fontLarge4}
                        />
                        <View style={styles.imgTextContainer}>
                            <GameScore
                                gameType={gameType}
                                resultType='winner'
                            />
                            <GameScore
                                gameType={gameType}
                                resultType='looser'
                            />
                        </View>

                        <View style={styles.scoreContainer}>
                            <Text
                                content='15 - 20'
                                style={styles.scoreText}
                            />
                            <Text
                                content='32:15'
                                style={styles.timeText}
                            />
                        </View>
                    </View>
                </View>
            </View>
            <OnboardingFooter
                backTitle={Buttons.HOME}
                nextTitle={Buttons.PLAY_ANOTHER_GAME}
                onBackPress={() => navigation.navigate(HOME_FEED)}
                onNextPress={() => { }}
                backButtonWidth={'30%'}
                nextButtonWidth={'60%'}
            />
        </ImageBackground>
    );
};

export default SavedGames;
