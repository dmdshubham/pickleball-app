import React from 'react';
import { View, StyleSheet } from 'react-native';
import Button from '../Button';
import TextWrapper from '../TextWrapper';
import { Alignment, ButtonRole, Color, FlexDirection, Position, Spacing, percent45 } from '../../constants/common';
import { Buttons } from '../../constants/labels';

interface OnboardingFooterProps {
    onBackPress: () => void,
    onNextPress: () => void,
    backTitle?: string,
    nextTitle?: string,
}

const OnboardingFooter = ({
    onBackPress,
    onNextPress,
    backTitle = Buttons.BACK,
    nextTitle = Buttons.NEXT }: OnboardingFooterProps) => {
    return (
        <View style={styles.btnLogin}>
            <Button
                width={percent45}
                title={backTitle}
                role={ButtonRole.transparentContainerYellow}
                color={Color.white}
                onPress={onBackPress}
            />
            <TextWrapper style={styles.spacing16} />
            <Button
                width={percent45}
                color={Color.chineseBlack}
                title={nextTitle}
                role={ButtonRole.primary}
                onPress={onNextPress}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    btnLogin: {
        position: Position.absolute,
        bottom: Spacing.large4,
        flexDirection: FlexDirection.row,
        justifyContent: 'space-between',
        alignSelf: Alignment.center
    },
    spacing16: {
        height: Spacing.medium4,
    },
});

export default OnboardingFooter;
