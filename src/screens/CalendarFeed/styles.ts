import { StyleSheet } from 'react-native';
import {
  Percentages,
  Spacing,
  Color,
  Alignment,
  Fonts,
  FlexDirection,
  Dimension,
  FontSizes,
} from '@constants/common';
import { rf, rh, rw } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  safeAreaContainer: {
    flexGrow: Spacing.xSmall1,
    backgroundColor: Color.black,
  },
  container: {
    backgroundColor: Color.black,
    flex: Spacing.xSmall1,
  },
  header: {
    flexDirection: FlexDirection.row,
    paddingHorizontal: Spacing.large3,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    height: Dimension.xxxLarge3,
    marginBottom: 0,
    marginTop: 0,
  },
  separatorLine: {
    height: Spacing.xSmall1,
    width: Percentages.hundred,
    backgroundColor: Color.black,
  },
  dateListContainer: {
    paddingBottom: rh(Spacing.spacing100),
  },
  iconAndTextWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  backIcon: {
    marginRight: rw(Spacing.medium2),
    padding: Spacing.small1,
  },
  buttonRowWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.large2,
    marginBottom: rh(Spacing.medium1),
    justifyContent:Alignment.space_between
  },
  buttonTitle:{
    fontSize:rf(FontSizes.fontSmall4)
  }
});
