import {
  Alignment,
  Color,
  FontWeight,
  Position,
  Radius,
  Spacing
} from '@constants/common';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
 
  buttonContainer:{
    marginTop: Spacing.large3, 
    marginBottom: Spacing.medium4
  },
  buttonTitleStyle:{
    paddingRight: Spacing.medium1, 
    fontWeight: FontWeight.medium
  },
  playerList: {
    gap: Spacing.medium4,
    paddingTop: Spacing.medium2,
    paddingBottom:Spacing.medium1
  },
  bottomBtnContainer:{
    position: Position.relative,
    alignSelf: Alignment.center,
    backgroundColor: Color.transparent,
    marginTop: Spacing.medium1,
  },
  emptyFriendsIcon: {
    marginVertical: rw(Spacing.large3),
  },
  wrapper: {
    backgroundColor: Color.greyDark,
    borderRadius: Radius.radius20,
    padding: Spacing.medium4,
  },
  loaderBg:{
    backgroundColor: Color.chineseBlack,
  }
});
