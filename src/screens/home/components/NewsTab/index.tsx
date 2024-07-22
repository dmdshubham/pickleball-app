import React, { } from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';
import NewsList from '../NewsList';
import { Color, Fonts, Spacing, BorderRadius,FontSizes, Thickness, FlexDirection, Alignment, windowHeight, windowWidth, Dimension } from "@constants/common";
import Button from '@components/Button';
import { ButtonRole } from '@constants/common';
import SinglesNews from '../SinglesNews';

const NewsTab = () => {

    const SignupBox = () =>{
        return(
            <View style={{height:115, backgroundColor:'#2C2934', padding:10, borderRadius:16, marginHorizontal:12, marginTop:20}}>
                <Text style={{color:'white', fontFamily:Fonts.workSans, fontSize:18, marginBottom:15}}>Want to view games near you?</Text>
                <Button
                        onPress={() => { }} color={Color.chineseBlack} height={10} title={'Sign up'} role={ButtonRole.primary} />
                
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <NewsList />
            <SignupBox />
            <SinglesNews />
        </View>
    );
};
export default NewsTab;