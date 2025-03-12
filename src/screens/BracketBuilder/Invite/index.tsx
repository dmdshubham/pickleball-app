import React, { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  SafeAreaView,
  StatusBar,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';

import Header from '@components/Header';
import { Color } from '@constants/common';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import globalStyles from '@styles/globalStyles';
import { goBack, navigate } from '@utils/navUtils';
import { isiOS } from '@constants/platform';
import { BehaviourType, Status } from '@enums/ENUM';
import InviteTopTab from './inviteTopTab';
import { styles } from './style';
import PlayerSearchModal from '../components/PlayerSearchModal';
import { setFriendsToInviteInfo } from '@redux/reducers/inviteToGameSlice';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { AddFriendsToInviteProps } from '../../../types/common';
import { UserProfileLink } from '../../../data/DummyDataList';
import useGetUserProfile from '@redux/hooks/useGetUserProfile';
import { updateScannedUserData } from '../../../models/playerModel';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useGameInvite } from '@redux/hooks/useGameInvite';

const InviteFriendsGroupContact = () => {
  const { t } = useTranslation();
  const route = useRoute();
  const dispatch = useDispatch<AppDispatch>();
  const { friendsToInviteInfo } = useSelector(
    (state: RootState) => state.reducer.inviteToGame,
  );

  const { getUserProfileDetails } = useGetUserProfile();

  const { initialTab, gameId, gameDayId } = route.params;

  const [isSearchEnable, setIsSearchEnable] = useState(false);

  const {
    joinGameStatus,
    loading: inviteLoading,
    pickupGameInviteFriendWithQRScan,
  } = useGameInvite();

  const selectedPlayerToInvite =
    friendsToInviteInfo &&
    friendsToInviteInfo?.filter(friendEntry => friendEntry.game_uid === gameId);

  let friendsInvitedList = selectedPlayerToInvite || [];

  const handleAddFriendsToGame = (
    game_Id: string,
    newFriends: AddFriendsToInviteProps['friends_invited'],
  ) => {
    const friendList = friendsToInviteInfo || [];
    const friendsToAdd = Array.isArray(newFriends) ? newFriends : [newFriends];
    const existingGameIndex = friendList.findIndex(
      item => item?.game_uid === game_Id,
    );
    if (existingGameIndex !== -1) {
      const updatedState = friendList.map((friendEntry, index) => {
        if (index === existingGameIndex) {
          const currentFriendsInvited = friendEntry.friends_invited || [];
          const newFriendsInvited = [...currentFriendsInvited];
          friendsToAdd.forEach(newFriend => {
            const isFriendAlreadyInvited = newFriendsInvited.some(
              existingFriend => existingFriend.uuid === newFriend.uuid,
            );
            if (isFriendAlreadyInvited) {
              const filteredFriends = newFriendsInvited.filter(
                existingFriend => existingFriend.uuid !== newFriend.uuid,
              );
              newFriendsInvited.length = 0;
              newFriendsInvited.push(...filteredFriends);
            } else {
              newFriendsInvited.push(newFriend);
            }
          });
          return {
            ...friendEntry,
            friends_invited: newFriendsInvited.length
              ? newFriendsInvited
              : null,
          };
        }
        return friendEntry;
      });

      const hasFriendsInvited = updatedState.some(
        item => item.game_uid === game_Id && item.friends_invited?.length > 0,
      );

      if (hasFriendsInvited) {
        dispatch(setFriendsToInviteInfo(updatedState));
      } else {
        const filteredUpdatedState = updatedState.filter(
          item => item.friends_invited?.length > 0,
        );
        dispatch(
          setFriendsToInviteInfo(
            filteredUpdatedState.length ? filteredUpdatedState : null,
          ),
        );
      }
    } else {
      const updatedFriendList = [
        ...friendList,
        { game_uid: game_Id, friends_invited: [...friendsToAdd] },
      ];

      dispatch(setFriendsToInviteInfo(updatedFriendList));
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (joinGameStatus === Status.SUCCESS) {
        goBack();
      }
    }, [joinGameStatus]),
  );

  const _handleQRCodeScan = useCallback((val: string) => {
    const linkId = val?.replace(UserProfileLink, '');
    pickupGameInviteFriendWithQRScan({
      gameId,
      friends_id: linkId,
      gameDayId: gameDayId,
    });
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaContianer}>
      {inviteLoading && <ActivityIndicatorComponent visible={inviteLoading} />}
      <KeyboardAvoidingView
        style={globalStyles.flex1}
        behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}>
        <StatusBar backgroundColor={Color.chineseBlack} />
        <View style={styles.container}>
          <Header
            goBack={() => goBack()}
            title={t('Labels.gameInvite.Invite')}
            titleStyle={styles.headerTitle}
            disabledHeaderRight={false}
          />
          <InviteTopTab
            friendListInfo={friendsInvitedList[0]?.friends_invited || []}
            setIsSearchEnable={setIsSearchEnable}
            initialTab={initialTab}
            gameId={gameId}
            gameDayId={gameDayId}
            onPressDelete={val => handleAddFriendsToGame(gameId, val)}
            onScanQRCode={_handleQRCodeScan}
          />
        </View>
        <PlayerSearchModal
          onPressUser={val => {
            handleAddFriendsToGame(gameId, val);
          }}
          onPressNext={() => setIsSearchEnable(false)}
          isVisible={isSearchEnable}
          onPressArrowLeft={() => setIsSearchEnable(false)}
          selectedUser={friendsInvitedList[0]?.friends_invited || []}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default InviteFriendsGroupContact;
