import { Alignment, Color, Dimension, FlexDirection, Fonts, FontSizes, FontWeight, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
      alignItems: Alignment.center, 
      backgroundColor: Color.greyDark,
      flexDirection: FlexDirection.row,
      paddingHorizontal: Spacing.medium4,
    },
    profileCard: {
      borderRadius: Spacing.medium4,
      paddingVertical: Spacing.medium1,
  
    },
    profileCardAsHeader:{
      borderTopLeftRadius: Spacing.large3,
      borderTopRightRadius: Spacing.large3,
      paddingVertical: Spacing.large3,
    },
    titleContainerStyle: {
      flexDirection: FlexDirection.row,
      flexWrap: 'wrap',
      flex: 1,
      marginLeft: Spacing.medium4,
      
    },
    titleStyle: {
      color: Color.arcticLime,
      fontSize: FontSizes.fontMedium5, 
      fontWeight: FontWeight.medium,
      fontFamily: Fonts.workSansMedium,
    },
    subTitleStyle: {
      color: Color.white
    },
    closeImgStyle: {
      width: Dimension.medium1,
      alignItems: Alignment.flex_end,
      alignSelf: Alignment.center
    },

  });