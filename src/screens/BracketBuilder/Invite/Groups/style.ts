import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Percentages,
  Spacing
} from '@constants/common';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';
  
export const styles = StyleSheet.create({
  friendsContainer: {
    paddingHorizontal:Spacing.medium4,
    backgroundColor:Color.chineseBlack,
    flex: Dimension.xxxxSmall2
  },
  buttonContainer:{
    paddingTop:Spacing.medium3,
  },
  container: {
    backgroundColor: Color.greyDark,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium4,
    flexDirection: FlexDirection.row,
    borderRadius: BorderRadius.medium4,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
      
  },
  groupContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    width:Percentages.percent75
  },
  groupName: {
    marginLeft: Spacing.medium1,
  },
  playerList: {
    gap: Spacing.medium4,
    marginBottom: Spacing.medium4,
  },
  listEmptyContainer: {
    backgroundColor: Color.greyDark,
    justifyContent: Alignment.center,
    padding: rw(Spacing.medium4),
    borderRadius: BorderRadius.medium4,
  },
});
