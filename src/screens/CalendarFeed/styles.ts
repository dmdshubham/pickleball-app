import { StyleSheet } from 'react-native';
import {
  Percentages,
  Spacing,
  Color,
  Alignment,
  Fonts,
  FlexDirection,
  Dimension,
} from '@constants/common';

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
    paddingHorizontal: Spacing.large4,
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
  dateListContainer:{
    paddingBottom:Spacing.spacing150
  }
});
