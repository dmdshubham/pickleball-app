import { Animated } from "react-native";

const extrapolateVal = 'clamp'

export const getHeaderHeight = (scrollY: Animated.Value) => {
    return scrollY.interpolate({
        inputRange: [0, 200],
        outputRange: [200, 180],
        extrapolate: extrapolateVal,
    })
}

export const getFontSize = (scrollY: Animated.Value) => {
    return scrollY.interpolate({
        inputRange: [32, 200],
        outputRange: [32, 24],
        extrapolate: extrapolateVal,
    })
}

export const getTextOpacity = (scrollY: Animated.Value) => {
    return scrollY.interpolate({
        inputRange: [0, 100],
        outputRange: [1, 0],
        extrapolate: extrapolateVal,
    })
}