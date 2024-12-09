import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { Alignment, BorderWidth, Color, FlexDirection, Fonts, FontSizes, Percentages, Spacing } from '@constants/common';
import { isAndroid } from '@constants/platform';

export const styles = StyleSheet.create({
    iconContainer: {
        paddingTop: isAndroid ? Spacing.medium4 : Spacing.large1,
    },
    daySubContainer: {
        flexDirection: FlexDirection.column,
        justifyContent: Alignment.center,
        alignSelf: Alignment.stretch,
        width: Percentages.percent30
    },
    monthSubContainer: {
        flexDirection: FlexDirection.column,
        justifyContent: Alignment.center,
        alignSelf: Alignment.stretch,
        width: Percentages.percent60
    },
    textStyle: {
        marginBottom: Spacing.small3,
    },
    dateContainer: {
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between,
        alignItems: Alignment.center,
        paddingVertical: Spacing.medium1,
        marginTop: Spacing.medium1,
        marginBottom: Spacing.medium1,
    },
})
const baseViewStyle: ViewStyle = {
    paddingVertical: Spacing.small4,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.gray,
    paddingRight: Spacing.xxxLarge3,
};

const baseTextStyle: TextStyle = {
    fontSize: FontSizes.fontLarge2,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
};

export const pickerSelectStyles = StyleSheet.create({
    inputIOS: {
        ...baseViewStyle,
        ...baseTextStyle,
    },
    inputAndroid: {
        ...baseViewStyle,
        ...baseTextStyle,
    },
    placeholder: { color: Color.cadetGrey },
});

export const pickerDisabledStyles = StyleSheet.create({
  inputIOS: {
    ...baseViewStyle,
    ...baseTextStyle,
  },
  inputAndroid: {
    ...baseViewStyle,
    ...baseTextStyle,
  },
  placeholder: { color: Color.gray },
});
