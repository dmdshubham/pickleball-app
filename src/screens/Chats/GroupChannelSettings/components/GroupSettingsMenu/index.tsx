import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import styles from './styles';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import ToggleSwitch from '@components/ToggleSwitch';
import { ButtonRole, ChatEnum, Color, SliceNames } from '@constants/common';
import InviteLink from '@components/InviteLink';
import {
  GameInviteLink,
  groupLeaveOption,
  groupSettingsMenu,
} from '../../../../../data/DummyDataList';
import MenuItem from '../MenuItem';
import { GroupSettingsMenuItem, GroupSettingsMenuProps } from './types';
import Button from '@components/Button';
import { useJoinGroup } from '@redux/hooks/useJoinGroup';

const GroupSettingsMenu = ({
  onChangeToggle,
  onPressMember,
  onPressLeaveGroup,
  onPressGame,
  onPressCourts,
}: GroupSettingsMenuProps) => {
  const { joinGroupWithCode, joinGroupData, loading, groupJoiningCode } = useJoinGroup()
  const [isUserJoined, setIsUserJoined] = useState(false) // TODO - isAlready joined logic from backend.
  const [groupOptions, setGroupOptions] = useState(groupSettingsMenu)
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

  const onJoinGroup = () => {
    // joinGroupWithCode("1")  // TODO - need to replace with joining code.
    setIsUserJoined(true)
    setGroupOptions(prev => [...prev, groupLeaveOption]) // TODO: can add more option on join group
  }

  const renderItem = ({
    item,
    index,
  }: {
    item: GroupSettingsMenuItem;
    index: number;
  }) => <MenuItem item={item} handlePress={() => handlePress(item.key)} />;

  return (
    <View style={styles.menuContainer}>
      {isUserJoined ?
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
      </View> : null
      }
      <FlatList
        data={groupOptions}
        extraData={groupOptions}
        scrollEnabled={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
      />
      <View style={styles.inviteLinkContainer}>
        <InviteLink link={GameInviteLink} />
      </View>
      {!isUserJoined ?
      <View style={styles.bottomButton}>
        <Button 
          title={Labels.chatFeed.joinGroup}
          onPress={onJoinGroup} 
          color={Color.chineseBlack}
          role={ButtonRole.primary}
        />
      </View> : null}
    </View>
  );
};
export default GroupSettingsMenu;
