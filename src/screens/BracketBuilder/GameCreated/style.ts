import {
  FontWeight,
  Spacing
} from '@constants/common';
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
  
});
