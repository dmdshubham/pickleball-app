import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import Text from '@components/Text';
import styles from './styles';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import ToggleSwitch from '@components/ToggleSwitch';
import { ChatEnum, SliceNames } from '@constants/common';
import { groupSettingsMenu } from '../../../../../data/DummyDataList';
import MenuItem from '../MenuItem';
import { GroupSettingsMenuItem, GroupSettingsMenuProps } from './types';
import { Labels } from '@constants/labels';
import { useTranslation } from 'react-i18next';

const GroupSettingsMenu = ({
  onChangeToggle,
  onPressMember,
  onPressLeaveGroup,
  onPressGame,
  onPressCourts,
  channel,
  isNotificationToggled,
}: GroupSettingsMenuProps) => {
  const { t } = useTranslation();
  const [isToggled, setIsToggled] = useState<boolean>(false);
  const handlePress = (key: string) => {
    switch (key) {
      case ChatEnum.members:
        onPressMember();
        break;
      case ChatEnum.games:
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
      totalMembers={channel?.memberCount}
      item={item}
      handlePress={() => handlePress(item.key)}
    />
  );

  const filteredMenuItem = groupSettingsMenu
    .filter(item => {
      if (channel?.customType === String(ChatEnum.PrivateChat)) {
        return t(item.label) === Labels.chatFeed.leaveGroup;
      } else if (channel?.customType === String(ChatEnum.court)) {
        return (
          t(item.label) === Labels.chatFeed.members ||
          t(item.label) === Labels.chatFeed.leaveGroup
        );
      } else if (channel?.customType === String(ChatEnum.game)) {
        return item.key !== ChatEnum.games && item.key !== SliceNames.courts;
      } else if (channel?.myMemberState === String(ChatEnum.joined)) {
        return item;
      } else {
        return t(item.label) !== ChatEnum.leave_group;
      }
    })
    .map(val => {
      if (
        channel?.customType === String(ChatEnum.PrivateChat) &&
        t(val.label) === Labels.chatFeed.leaveGroup
      ) {
        return {
          ...val,
          label: 'Labels.chatFeed.leaveChat',
        };
      }
      return val;
    });

  return (
    <View style={styles.menuContainer}>
      {/* Comment this section temporary */}
      {/* {channel?.joinedAt !== 0 ? (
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
          <ToggleSwitch isToggled={isToggled} onChangeToggle={setIsToggled} />
        </View>
      ) : null} */}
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
