import React, { } from 'react';
import { Image, ScrollView } from 'react-native';
import { styles } from './styles';
import NewsList from '../NewsList';
import SinglesNews from '../SinglesNews';
import { AD_DUMMY } from '@assets/images';
import SignupBox from './SignupBox/SignupBox';

const NewsTab = () => {

    return (
        <ScrollView style={styles.container}>
            <NewsList />
            <Image style={styles.adImg} source={AD_DUMMY} />
            <SignupBox />
            <SinglesNews />
        </ScrollView>
    );
};
export default NewsTab;