import {
  Alignment,
  Color,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
  Thickness,
} from '@constants/common';
import { rf, rh } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const codePickerStyles = StyleSheet.create({
  container: {
    flex: Spacing.xSmall1,
    justifyContent: Alignment.center,
  },
  modalContainer: {
    flex: Spacing.xSmall1,
    justifyContent: Alignment.flex_end,
    backgroundColor: Color.transparentLightBlack,
  },
  modalContent: {
    backgroundColor: Color.chineseBlack,
    borderTopLeftRadius: Spacing.large2,
    borderTopRightRadius: Spacing.large2,
    borderWidth: Thickness.small1,
    borderColor: Color.gray,
    maxHeight: Percentages.percent60,
    minHeight: Percentages.percent20,
    padding: Spacing.large2,
  },
  searchInput: {
    fontSize: rf(FontSizes.fontSmall4),
    fontFamily: Fonts.workSansMedium,
  },
  countryItem: {
    paddingVertical: rh(Spacing.small3)
  },
  inputParent: {
    marginBottom: Spacing.medium2,
  },
  itemSeparator: {
    height: Spacing.xSmall1,
    backgroundColor: Color.dimGray,
    width: Percentages.hundred,
  },
  listContainerStyle:{
    paddingBottom:rh(Spacing.small3)
  }
});
