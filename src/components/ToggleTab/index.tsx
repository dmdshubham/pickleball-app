import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { useTheme } from '@styles/theme/ThemeProvider';
import Text from '@components/Text';
import { Fonts, FontSizes, PointValue } from '@constants/common';
import { createStyles } from './styles';

interface ToggleTabProps {
    leftLabel: string;
    rightLabel: string;
    isLeftSelected: boolean;
    onChange: (value: boolean) => void;
    containerStyle?: ViewStyle;
}

const ToggleTab = ({ leftLabel,
    rightLabel,
    isLeftSelected,
    onChange,
    containerStyle }: ToggleTabProps) => {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    return (
        <View style={[styles.typeToggle, containerStyle]}>
            <TouchableOpacity
                style={[
                    styles.option,
                    isLeftSelected && styles.selectedOption,
                ]}
                onPress={() => onChange(true)}
                activeOpacity={PointValue.point8}
            >
                <Text
                    content={leftLabel}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontSmall4}
                    style={[styles.text, isLeftSelected && styles.selectedText]}
                />
            </TouchableOpacity>

            <TouchableOpacity
                style={[
                    styles.option,
                    !isLeftSelected && styles.selectedOption,
                ]}
                onPress={() => onChange(false)}
                activeOpacity={PointValue.point8}
            >
                <Text
                    content={rightLabel}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontSmall4}
                    style={[styles.text, !isLeftSelected && styles.selectedText]}
                />
            </TouchableOpacity>
        </View>
    );
};

export default ToggleTab;
