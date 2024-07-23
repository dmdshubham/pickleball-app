import React, { } from 'react';
import { View, Image, ScrollView } from 'react-native';
import { styles } from './styles';
import NewsList from '../NewsList';
import { Color, Fonts, FontWeight, FontSizes, Spacing } from "@constants/common";
import Button from '@components/Button';
import { ButtonRole } from '@constants/common';
import SinglesDoublesNews from '../../../../components/SinglesDoublesNews';
import { AD_DUMMY } from '@assets/images';
import Text from '@components/Text';
import { Labels } from '@constants/labels';

const NewsTab = () => {

    const SignupBox = () => {
        return (
            <View style={styles.signupBoxView}>
                <Text
                    content={Labels.homeFeed.Want_to_view_games}
                    fontFamily={Fonts.workSans}
                    fontSize={FontSizes.fontMedium3}
                    fontWeight={FontWeight.medium}
                    style={styles.textStyle}
                />
                <Button
                    onPress={() => { }} 
                    color={Color.chineseBlack} 
                    height={Spacing.medium1} 
                    title={Labels.common.Sign_Up} 
                    role={ButtonRole.primary} />
            </View>
        )
    }

    return (
        <ScrollView style={styles.container}>
            <NewsList />
            <Image style={styles.adImg} source={AD_DUMMY} />
            <SignupBox />
            <SinglesDoublesNews />
        </ScrollView>
    );
};
export default NewsTab;