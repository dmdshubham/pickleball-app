import React, { } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { Color, Fonts, FontSizes, Spacing } from "@constants/common";
import Button from '@components/Button';
import { ButtonRole } from '@constants/common';
import Text from '@components/Text';
import { Labels } from '@constants/labels';

const SignupBox = () => {
    return (
        <View style={styles.signupBoxView}>
            <Text
                content={Labels.homeFeed.Want_to_view_games}
                fontFamily={Fonts.workSansRegular}
                fontSize={FontSizes.fontMedium3}
                style={styles.textStyle}
            />
            <Button
                onPress={() => { }}
                color={Color.chineseBlack}
                height={Spacing.medium1}
                title={Labels.common.Sign_Up}
                role={ButtonRole.primary} />
        </View>
    );
};

export default SignupBox;
