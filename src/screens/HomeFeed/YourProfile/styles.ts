import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
  textDecorationLine,
  Thickness,
  windowHeight,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { autosuggestStyle } from '@screens/AddNewCourt/AddCourtAddress/styles';
import { StyleSheet } from 'react-native';

const HeightWidth = {
  profilePic: 156,
  editIcon: 32,
};

export const styles = StyleSheet.create({
  safeView: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  container: { flex: Spacing.xSmall1, marginHorizontal: Spacing.medium4 },
  imageView: {
    alignItems: Alignment.flex_start,
  },
  profileView: {
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
    backgroundColor: Color.white,
  },
  marginTop48: {
    marginTop: Spacing.xxxLarge3,
  },
  profileEdit: {
    bottom: Percentages.percent20,
    left: Percentages.percent60,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: HeightWidth.editIcon,
    height: HeightWidth.editIcon,
    borderRadius: HeightWidth.editIcon / 2,
  },
  imageStyle: {
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
  },
  marginBottom90: {
    height: Height.height150,
    backgroundColor: Color.black,
  },
  marginTop24: { marginTop: Spacing.large3 },
  saveStyle: {
    position: Position.absolute,
    bottom: isiOS ? Dimension.medium2 : Dimension.xLarge2,
    width: Percentages.percent90,
    alignSelf: Alignment.center,
  },
  marginBottom24: { marginBottom: Spacing.large3 },
  mapContainer: {
    height: windowHeight / 3,
    marginTop: Spacing.large3,
  },
  bottomTexts: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginBottom: Spacing.medium4,
  },
  paddingBottom150: { paddingBottom: Spacing.xxxLarge4 },
  suggestionsContainer: {
    left: Dimension.xxxxSmall1,
    right: Dimension.xxxxSmall1,
    borderRadius: BorderRadius.medium2,
    zIndex: 1,
  },
  autosuggestionContainer: {
    textInputContainer: autosuggestStyle.textInputContainer,
    textInput: autosuggestStyle.textInput,
    listView: autosuggestStyle.listView,
    description: autosuggestStyle.description,
    row: autosuggestStyle.row,
    poweredContainer: autosuggestStyle.poweredContainer,
  },
  check: {
    marginRight: Spacing.small4,
    height: Spacing.large3,
    width: Spacing.large3,
    borderColor: Color.arcticLime,
    borderWidth: BorderWidth.small1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    borderRadius: BorderRadius.small3,
  },
  checkBoxView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  countryCodeWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    borderWidth: Thickness.small1,
    borderColor: Color.dimGray,
    paddingVertical: Spacing.small3,
    borderRadius: BorderRadius.medium2,
    height: Spacing.xxxLarge3,
  },
  countryCodeText: {
    marginRight: Spacing.small2,
    paddingLeft: Spacing.small2,
  },
  phoneInputParent: {
    marginBottom: Spacing.xxSmall,
  },
  phoneInputWrapper: {
    flex: Spacing.xSmall1,
    marginLeft: Spacing.small4,
    borderColor: Color.dimGray,
    height: Percentages.hundred,
    paddingVertical: Spacing.small2,
  },
  rowInputWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.small3,
  },
  phoneNumber: {
    paddingBottom: Spacing.xxSmall,
    borderBottomWidth: Spacing.xxSmall,
  },
  bottom11: { bottom: Spacing.small1 },

  textStyle: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Height.height24,
    color: Color.white,
    marginBottom: Spacing.large1,
  },
  alignRowWise: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  dropDownStyle: {
    height: Spacing.xxxLarge4,
    borderBottomColor: Color.dimGray,
    borderBottomWidth: BorderWidth.small1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.shadowGray,
    paddingHorizontal: Spacing.medium2,
    borderRadius: BorderRadius.medium2,
  },
  placeholderStyle: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.interRegular,
  },
  label: {
    marginBottom: Spacing.medium1,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
  },
  width30: { width: Percentages.percent30 },
  headerContainer: {
    backgroundColor: Color.chineseBlack,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
  errorText: {
    color: Color.lightSalmonPink,
    fontSize: FontSizes.fontSmall2,
    fontFamily: Fonts.sfProRegular,
    marginLeft: Spacing.small3,
  },
  errorViewStyle: {
    flexDirection: FlexDirection.row,
  },
  marginTop16: {
    marginTop: Spacing.medium4,
  },
  marginBottom40: { marginBottom: Spacing.xLarge2 },
  termsTxt: {
    flex: Flex.flex1,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontSmall4,
    marginTop: Spacing.medium4,
    backgroundColor: Color.transparent,
    color: Color.white,
    lineHeight: Height.height20,
    textAlign: Alignment.left,
  },
  boldTxt: {
    fontFamily: Fonts.workSansSemiBold,
  },
  linkTxt: {
    color: Color.arcticLime,
    textDecorationLine: textDecorationLine.underline,
  },
  textAlertStyle: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
  },
  checkboxStyle: {
    alignSelf: Alignment.flex_start,
    marginTop: Spacing.large2,
    marginLeft: Spacing.medium4,
  },
  toggleContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    marginTop: Spacing.large2,
    marginLeft: Spacing.medium4,
  },
  toggleTxt: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
  uuidView: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
});
