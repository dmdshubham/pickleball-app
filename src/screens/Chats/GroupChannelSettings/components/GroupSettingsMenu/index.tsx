import React from 'react';
import { View, FlatList } from 'react-native';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import styles from './styles';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import ToggleSwitch from '@components/ToggleSwitch';
import { ChatEnum, SliceNames } from '@constants/common';
import InviteLink from '@components/InviteLink';
import {
  GameInviteLink,
  groupSettingsMenu,
} from '../../../../../data/DummyDataList';
import MenuItem from '../MenuItem';
import { GroupSettingsMenuItem, GroupSettingsMenuProps } from './types';

const GroupSettingsMenu = ({
  onChangeToggle,
  onPressMember,
  onPressLeaveGroup,
  onPressGame,
  onPressCourts,
}: GroupSettingsMenuProps) => {
  const handlePress = (key: string) => {
    switch (key) {
      case ChatEnum.members:
        onPressMember();
        break;
      case ChatEnum.game:
        onPressGame();
        break;
      case SliceNames.courts:
        onPressCourts();
        break;
      case ChatEnum.leaveGroup:
        onPressLeaveGroup();
        break;
      default:
    }
  };

  const renderItem = ({
    item,
    index,
  }: {
    item: GroupSettingsMenuItem;
    index: number;
  }) => <MenuItem item={item} handlePress={() => handlePress(item.key)} />;

  return (
    <View style={styles.menuContainer}>
      <View style={styles.menuItem}>
        <View style={styles.rowCenter}>
          <View style={styles.notificationIconView}>
            <YellowBellIcon />
          </View>
          <Text
            content={'Labels.chatFeed.notifications'}
            style={styles.menuTextStyle}
          />
        </View>
        <ToggleSwitch onChangeToggle={onChangeToggle} />
      </View>
      <FlatList
        data={groupSettingsMenu}
        extraData={groupSettingsMenu}
        scrollEnabled={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
      />
      <View style={styles.inviteLinkContainer}>
        <InviteLink link={GameInviteLink} />
      </View>
    </View>
  );
};
export default GroupSettingsMenu;
