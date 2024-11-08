import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const inviteFriendsStyles = StyleSheet.create({
  safeAreaContainer: {
    backgroundColor: Color.chineseBlack,
  },
  container: {
    paddingHorizontal: rw(Spacing.large3),
    flex: Spacing.xSmall1,
  },
  inviteFriendsText: {
    marginTop: rh(Spacing.medium2),
    marginBottom: rh(Spacing.medium3),
  },
  searchContactText: {
    marginBottom: rh(Spacing.small4),
  },
  searchContainer: {
    marginBottom: rh(Spacing.medium3),
  },
  contactsText: {
    marginBottom: rh(Spacing.medium3),
  },
  profileImage: {
    height: rw(Dimension.xSmall2),
    width: rw(Dimension.xSmall2),
  },
  contactContainer: {
    marginVertical: rh(Spacing.small2),
  },
  buttonContainer: {
    paddingBottom: Spacing.small4,
    paddingTop: Spacing.small4,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    width: Percentages.hundred,
    alignSelf: Alignment.center,
  },
  bottomContainer: {
    flex: Spacing.small1
  },
  contactName: {
    marginLeft: rw(Spacing.medium4),
  },
});
