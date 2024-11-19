import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';
import { styles } from './styles';
import Button from '@components/Button';
import {
  ButtonRole,
  Percentages,
  Color,
  FontSizes,
  Fonts,
} from '@constants/common';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { goBack, navigate } from '@utils/navUtils';
import TabHeader from '@components/TabHeader';
import FriendsGameInvite from './FriendsGameInvite';
import GroupGameInvite from './GroupGameInvite';
import * as screens from '../../constants/screens';
import { GameInviteLink, GroupInviteLink, InvitedMembers } from '../../data/DummyDataList';
import { useRoute } from '@react-navigation/native';
import { GameInviteTypeProps } from './types';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeEvents } from '@analytics/amplitudeEvents';

const GameInvite = ({
  isGroupCreate,
  onPressCancle,
  onCreateGroup,
  joiningCode,
}: GameInviteTypeProps) => {
  const route = useRoute();
  const [tabName, setTab] = useState('Labels.gameInvite.Friends');
  const [selectedGroups, setSelectedGroups] = useState([]);
  const userProps = useUserTrackingProps();
  const {gameInviteCode = ''} = route.params;

  const tabItemPress = (itemName: any) => {
    setTab(itemName);
    amplitudeTrackEvent(`${itemName} clicked`, userProps, {
      screenName: screens.GAME_INVITE,
    });
  };

  const onGroupSelect = group => {
    if (selectedGroups.indexOf(group.groupId) != -1) {
      setSelectedGroups(selectedGroups.filter(id => id !== group.groupId));
    } else {
      setSelectedGroups([...selectedGroups, group.groupId]);
    }
  };

  const onFriendSelect = frindId => {
    // TODO: Select Friend logic
  };

  const getInviteLink = () => {
    if(isGroupCreate){
      return `${GroupInviteLink}${joiningCode}`
    }
    return `${GameInviteLink}${gameInviteCode}`
  }

  const renderTabContent = () => {
    switch (tabName) {
      case 'Labels.gameInvite.Friends':
        return <FriendsGameInvite onFriendSelect={onFriendSelect} inviteLink={getInviteLink()} />;
      case 'Labels.gameInvite.Groups':
        return <GroupGameInvite onGroupSelect={onGroupSelect} inviteLink={getInviteLink()} />;
      default:
        break;
    }
  };

  const onCancelPress = () => {
    if (!isGroupCreate) {
      goBack();
    } else {
      onPressCancle && onPressCancle();
    }
    amplitudeTrackEvent(amplitudeEvents.BACK_CLICK, userProps, {
      screenName: screens.GAME_INVITE,
    });
  };

  const inviteFriendsOrGroup = () => {
    if (isGroupCreate) {
      navigate(screens.GROUP_INVITE_SUCCESS, {
        inviteType: tabName,
        inviteMemberList: InvitedMembers,
      });
      onCreateGroup && onCreateGroup();
    } else {
      navigate(screens.GAME_INVITE_SUCCESS, {
        inviteType: tabName,
        inviteMemberList: InvitedMembers,
      });
    }
    amplitudeTrackEvent(amplitudeEvents.INVITE_FRIENDS, userProps, {
      screenName: screens.GAME_INVITE,
      inviteType: tabName,
    });
  };

  const ifButtonDisabled = () => {
    if (tabName === Labels.gameInvite.Groups) {
      return selectedGroups.length === 0;
    }
    return false;
  };

  const renderButtons = () => (
    <View style={styles.buttonContainer}>
      <Button
        width={Percentages.percent45}
        title={'Buttons.CANCEL'}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={onCancelPress}
      />
      <Button
        width={Percentages.percent45}
        color={Color.chineseBlack}
        title={'Buttons.INVITE'}
        role={ifButtonDisabled() ? ButtonRole.default : ButtonRole.primary}
        disabled={ifButtonDisabled()}
        onPress={inviteFriendsOrGroup}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safeView}>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            content={'Labels.gameInvite.Invite'}
            fontSize={FontSizes.fontLarge6}
            fontFamily={Fonts.workSansMedium}
            style={styles.inviteHeader}
          />
          <View style={styles.tabContainer}>
            <TabHeader
              heading={'Labels.gameInvite.Friends'}
              selectedTitle={tabName}
              tabSelectedItem={tabItemPress}
              tabHeaders={[
                'Labels.gameInvite.Friends',
                'Labels.gameInvite.Groups',
              ]}
            />
          </View>
          {renderTabContent()}
          <View style={styles.footerView} />
        </ScrollView>
        {renderButtons()}
      </View>
    </SafeAreaView>
  );
};

export default GameInvite;
