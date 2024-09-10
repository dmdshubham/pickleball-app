import React from 'react';
import Button from '@components/Button';
import Card from '@components/Card';
import Text from '@components/Text';
import { ButtonRole, Color, Percentages } from '@constants/common';
import { View } from 'react-native';
import { styles } from './styles';

interface TextButtonRowProps {
    note: string
    buttonName: string, 
    onButtonPress?: () => void, 

}

const TextButtonRow = ({ note, buttonName, onButtonPress=()=>{} }: TextButtonRowProps) => {
    return (
        <Card>
            <View style={styles.cardView}>
            <Text 
                content={note} 
                style={styles.textWidth}
                color={Color.dimGray}
            />
            <Button
                width={'40%'}
                title={buttonName}
                role={ButtonRole.transparentContainerYellow}
                color={Color.white}
                onPress={onButtonPress}
            />
            </View>
        </Card>
    );
};

export default TextButtonRow;
