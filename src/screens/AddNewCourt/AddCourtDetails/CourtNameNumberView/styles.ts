import { StyleSheet } from 'react-native';
import {
  BorderWidth,
  Color,
  Fonts,
  FontSizes,
  Spacing
} from '@constants/common';

const ITEM_HEIGHT = 50;

export const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start'
  },
  courtName: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
  courtNameInput: {
    borderBottomColor: Color.dimGray,
    borderBottomWidth: BorderWidth.small1,
    paddingVertical: Spacing.medium1,
    fontSize: FontSizes.fontLarge2,
    marginBottom: Spacing.large3,
  },
  numberContainer: {
    height: ITEM_HEIGHT * 3, // Visible items
    overflow: 'hidden',
    borderBottomColor: Color.dimGray,
    borderBottomWidth: 1
  },
  item: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedItem: {
    borderColor: '#007AFF',
    borderWidth: 2,
  },
  itemText: {
    fontSize: 24,
    color: Color.dimGray,
  },
  selectedItemText: {
    color: Color.white,
    fontWeight: 'bold',
  },
  horizontalLine: {
    height:1,
    backgroundColor:'grey'
  }
});
