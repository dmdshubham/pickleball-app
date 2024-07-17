import { windowWidth } from '@constants/common';
import React, { useState } from 'react';
import { View, PanResponder } from 'react-native';
import { styles } from './styles'

interface SliderProps {
    min?: number,
    max?: number,
    initialValue?: number,
    onValueChange?: () => void
}

const Slider = ({ 
    min = 0, 
    max = 100, 
    initialValue = 0, 
    onValueChange 
}: SliderProps) => {
    const [value, setValue] = useState(initialValue);
    const trackWidth = windowWidth - 50;
    const thumbSize = 40;
    let startValue = value;

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
            startValue = value;
        },
        onPanResponderMove: (evt, gestureState) => {
            const newValue = Math.min(Math.max(startValue + (gestureState.dx / trackWidth) * (max - min), min), max);

            if (onValueChange) {
                onValueChange(newValue);
                setValue(newValue);
            }
        },
        onPanResponderRelease: () => {
        },
    });

    const leftPosVal = () => {
        const leftVal = ((value - min) / (max - min)) * trackWidth - thumbSize / 2;
        return leftVal;
    }

    return (
        <View style={styles.container}>
            <View style={[styles.track, { width: trackWidth }]} />
            <View
                style={[
                    styles.thumb,
                    {
                        left: leftPosVal() 
                    },
                ]}
                {...panResponder.panHandlers}
            />
        </View>
    );
};

export default Slider;
