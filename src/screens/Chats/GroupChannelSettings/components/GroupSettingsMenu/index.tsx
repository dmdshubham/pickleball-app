import React from 'react';
import { View, FlatList } from 'react-native';
import Text from '@components/Text';
import styles from './styles';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import ToggleSwitch from '@components/ToggleSwitch';
import { ChatEnum, SliceNames } from '@constants/common';
import { groupSettingsMenu } from '../../../../../data/DummyDataList';
import MenuItem from '../MenuItem';
import { GroupSettingsMenuItem, GroupSettingsMenuProps } from './types';

const GroupSettingsMenu = ({
  onChangeToggle,
  onPressMember,
  onPressLeaveGroup,
  onPressGame,
  onPressCourts,
  channel,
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
  }) => (
    <MenuItem
      item={item}
      memberCount={channel?.memberCount}
      handlePress={() => handlePress(item.key)}
    />
  );

  const filteredMenuItem = groupSettingsMenu.filter(ele =>
    channel?.myMemberState === String(ChatEnum.joined)
      ? ele
      : ele.label !== ChatEnum.leave_group,
  );

  return (
    <View style={styles.menuContainer}>
      {channel?.myMemberState === String(ChatEnum.joined) ? (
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
      ) : null}
      <FlatList
        data={filteredMenuItem}
        extraData={filteredMenuItem}
        scrollEnabled={false}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};
export default GroupSettingsMenu;
