import React, { useEffect, useState } from 'react';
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
import Text from '@components/Text';
import { navigate } from '@utils/navUtils';
import TabHeader from '@components/TabHeader';
import FriendsGameInvite from './FriendsGameInvite';
import GroupGameInvite from './GroupGameInvite';
import * as screens from '../../constants/screens';
import {
  GameInviteLink,
  GroupInviteLink,
} from '../../data/DummyDataList';
import { GameInviteTypeProps, GroupProps } from './types';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useGetUserFollowingList from '@redux/hooks/useGetUserFollowingList';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { Status } from '@enums/ENUM';
import { useGetUserGroups } from '@redux/hooks/useGetUserGroups';

const GameInvite = ({
  isGroupCreate,
  onPressCancle,
  onCreateGroup,
  joiningCode,
  gameId,
}: GameInviteTypeProps) => {
  const [tabName, setTab] = useState('Labels.gameInvite.Friends');
  const [selectedGroups, setSelectedGroups] = useState<number[]>([]);
  const [friendsList, setFriendsList] = useState([]);
  const [selectedFriendIds, setSelectedFriendIds] = useState<string[]>([]);
  const userProps = useUserTrackingProps();
  const { inviteFriends, inviteGroups, gameInviteData } = useGameInvite();
  const { getUserGroups, userGroupData } = useGetUserGroups();
  const { getUserFollowingList, followingData, loading } =
    useGetUserFollowingList();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const tabItemPress = (itemName: any) => {
    setTab(itemName);
    setSelectedGroups([]);
    setSelectedFriendIds([]);
    desectAllFriends();
    amplitudeTrackEvent(`${itemName} clicked`, userProps, {
      screenName: screens.GAME_INVITE,
    });
  };

  useEffect(() => {
    if (followingData && followingData?.length) {
      const friendList = followingData?.map(friendData => {
        const userDetails = {
          userId: friendData.uuid,
          userName: `${friendData.first_name} ${friendData.last_name}`,
          profileImage: friendData.profile_image,
        };
        return {
          userDetails,
          isSelected: false,
          isAlreadySelected: false,
        };
      });
      setFriendsList(friendList);
    }
  }, [followingData, loading]);

  useEffect(() => {
    getUserFollowingList(userData?.uuid ?? '');
    getUserGroups();
  }, []);

  useEffect(() => {
    if (gameInviteData === Status.SUCCESS) {
      const invitedMembers = getInvitedName();
      onPressCancle && onPressCancle();
      navigate(screens.GAME_INVITE_SUCCESS, {
        inviteType: tabName,
        inviteMemberList: invitedMembers,
        gameId: gameId,
      });
    }
  }, [gameInviteData]);

  const getInvitedName = () => {
    if (tabName === 'Labels.gameInvite.Friends') {
      let invitedFriendsName: string[] = [];
      friendsList.map(friend => {
        if (
          selectedFriendIds.some(
            selectedId => selectedId === friend?.userDetails?.userId,
          )
        ) {
          invitedFriendsName.push(friend?.userDetails?.userName);
        }
      });
      return invitedFriendsName;
    } else {
      let invitedGroupsName: string[] = [];
      userGroupData.map((group: GroupProps) => {
        if (selectedGroups.some(selectedId => selectedId === group?.id)) {
          invitedGroupsName.push(group?.group_name);
        }
      });
      return invitedGroupsName;
    }
  };

  const desectAllFriends = () => {
    const friendList = friendsList?.map(friendData => {
      friendData.isSelected = false;
      return friendData;
    });
    setFriendsList(friendList);
  };
  const onGroupSelect = (groupId: number) => {
    if (selectedGroups.indexOf(groupId) != -1) {
      setSelectedGroups(selectedGroups.filter(id => id !== groupId));
    } else {
      setSelectedGroups([...selectedGroups, groupId]);
    }
  };

  const onFriendSelect = (frindId: string) => {
    if (selectedFriendIds.indexOf(frindId) != -1) {
      setSelectedFriendIds(selectedFriendIds.filter(id => id !== frindId));
    } else {
      setSelectedFriendIds([...selectedFriendIds, frindId]);
    }
  };

  const getInviteLink = () => {
    if (isGroupCreate) {
      return `${GroupInviteLink}${joiningCode}`;
    }
    return `${GameInviteLink}${joiningCode}`;
  };

  const renderTabContent = () => {
    switch (tabName) {
      case 'Labels.gameInvite.Friends':
        return (
          <FriendsGameInvite
            onFriendSelect={onFriendSelect}
            inviteLink={getInviteLink()}
            friendsList={friendsList}
          />
        );
      case 'Labels.gameInvite.Groups':
        return (
          <GroupGameInvite
            onGroupSelect={onGroupSelect}
            userGroups={userGroupData ?? []}
          />
        );
      default:
        break;
    }
  };

  const onCancelPress = () => {
    onPressCancle && onPressCancle();
    amplitudeTrackEvent(amplitudeEvents.BACK_CLICK, userProps, {
      screenName: screens.GAME_INVITE,
    });
  };

  const inviteFriendsOrGroup = () => {
    if (isGroupCreate) { // Group invite flow pending
      onPressCancle && onPressCancle();
      const invitedMembers = getInvitedName();
      navigate(screens.GROUP_INVITE_SUCCESS, {
        inviteType: tabName,
        inviteMemberList: invitedMembers,
      });
      onCreateGroup && onCreateGroup();
    } else {
      if (tabName === 'Labels.gameInvite.Friends') {
        inviteFriends({ gameId, friends_ids: selectedFriendIds });
      } else {
        inviteGroups({ gameId, group_id: selectedGroups });
      }
    }
    amplitudeTrackEvent(amplitudeEvents.INVITE_FRIENDS, userProps, {
      screenName: screens.GAME_INVITE,
      inviteType: tabName,
    });
  };

  const ifButtonDisabled = () => {
    if (tabName === 'Labels.gameInvite.Groups') {
      return selectedGroups.length === 0;
    }
    if (tabName === 'Labels.gameInvite.Friends') {
      return selectedFriendIds.length === 0;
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
        <ScrollView showsVerticalScrollIndicator={false}>
          {loading ? (
            <ActivityIndicatorComponent visible={loading} />
          ) : (
            renderTabContent()
          )}
          <View style={styles.footerView} />
        </ScrollView>
        {renderButtons()}
      </View>
    </SafeAreaView>
  );
};

export default GameInvite;
