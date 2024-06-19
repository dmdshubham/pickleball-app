import React from 'react';
import { Pressable, Text } from 'react-native';
import {
    ButtonRole, FontWeight, Alignment,
    ButtonSubType, Color, FontSizes, Dimension, IconSize, Spacing
} from '../../constants';
import { getContainerStyle } from './buttonStyles';

interface ButtonProps {
    bordered?: boolean;
    disabled?: boolean;
    fontSize?: number;
    fontWeight?: FontWeight;
    height?: number;
    iconColor?: string;
    iconName?: string;
    iconPosition?: Alignment;
    iconSize?: number;
    isSelected?: boolean;
    loading?: boolean;
    marginHorizontal?: number;
    marginVertical?: number;
    onPress: () => void;
    role?: ButtonRole;
    round?: boolean;
    subType?: ButtonSubType;
    title: string;
}

const Button: React.FC<ButtonProps> = ({
    bordered = false,
    disabled = false,
    fontSize = FontSizes.fontMedium3,
    fontWeight = FontWeight.medium,
    height = Dimension.medium2,
    iconColor = Color.white,
    iconName,
    iconPosition = Alignment.left,
    iconSize = IconSize.large2,
    loading = false,
    marginHorizontal = Spacing.large3,
    onPress,
    role,
    round = true,
    subType = ButtonSubType.filled,
    title,
}) => {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled || loading}
            style={role && getContainerStyle(role)}
        >
            {/* {iconName && <IconComponent />} */} 
            <Text
                style={{
                    color: bordered ? Color.white : Color.black,
                    fontSize,
                    fontWeight
                }}
            >
                {title}
            </Text>
        </Pressable>
    );
};

export default Button;