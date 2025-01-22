import {
  Alignment,
  Color,
  FontWeight,
  Position,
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
    marginTop: Spacing.large3,
  },
  bottomBtnContainer:{
    position: Position.relative,
    alignSelf: Alignment.center,
    backgroundColor: Color.transparent,
    paddingTop: Spacing.xxSmall,
  },
  emptyFriendsIcon: {
    marginVertical: rw(Spacing.large3),
  },
});
