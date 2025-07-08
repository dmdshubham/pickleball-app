import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import Text from '@components/Text';
import { createStyles } from './styles';
import { ChatEnum, CountInt } from '@constants/common';
import MenuItem from '../MenuItem';
import { GroupSettingsMenuItem, GroupSettingsMenuProps } from './types';
import { Labels } from '@constants/labels';
import { useTranslation } from 'react-i18next';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import ToggleSwitch from '@components/ToggleSwitch';
import { useTheme } from '@styles/theme/ThemeProvider';
import MemberIcon from '@assets/images/members';

const GroupSettingsMenu = ({
  onPressMember,
  onChangeMuteToggle,
  channel,
}: GroupSettingsMenuProps) => {
  const { t } = useTranslation();
  const [isToggled, setIsToggled] = useState<boolean>(false);
  const { theme } = useTheme();
  const styles = createStyles(theme);

  useEffect(() => {
    if (channel?.myPushTriggerOption === ChatEnum.off) {
      setIsToggled(true);
    } else {
      setIsToggled(false);
    }
  }, [channel]);

  const handlePress = async (key: string) => {
    switch (key) {
      case ChatEnum.members:
        onPressMember();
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
      totalMembers={channel?.memberCount - CountInt.count1}
      item={item}
      handlePress={() => handlePress(item.key)}
    />
  );

  const groupSettingsMenu = [
    {
      icon: <MemberIcon color={theme.colors.primary} />,
      label: 'Labels.chatFeed.members',
      subtitle: Labels.chatFeed.subtitle,
      key: ChatEnum.members,
    },
  ];

  const filteredMenuItem = groupSettingsMenu
    .filter(item => {
      if (channel?.customType === String(ChatEnum.PrivateChat)) {
        return t(item.label) === Labels.chatFeed.leaveGroup;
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
      <View style={styles.menuItem}>
        <View style={styles.rowCenter}>
          <View style={styles.notificationIconView}>
            <YellowBellIcon color={theme.colors.primary} />
          </View>
          <Text
            content={'Labels.chatFeed.muteChat'}
            style={styles.menuTextStyle}
          />
        </View>
        <ToggleSwitch
          isToggled={isToggled}
          onChangeToggle={() => {
            onChangeMuteToggle(), setIsToggled(!isToggled);
          }}
        />
      </View>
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
