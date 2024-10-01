import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Buttons, Labels } from '@constants/labels';
import Text from '@components/Text';
import { ArrowLeft } from '@assets/images';
import styles from './styles';

const HeaderComponent = ({ goBack }: any) => {

    return (
        <View style={styles.headerContainer}>
            <View style={styles.rowCenter}>
                <TouchableOpacity onPress={() => goBack()}>
                    <ArrowLeft />
                </TouchableOpacity>
                <Text
                    content={Labels.chatFeed.groupInformation}
                    style={styles.title}
                />
            </View>
            <TouchableOpacity>
                <Text
                    content={Buttons.EDIT}
                    style={styles.editText}
                />
            </TouchableOpacity>
        </View>
    );
};
export default HeaderComponent;
