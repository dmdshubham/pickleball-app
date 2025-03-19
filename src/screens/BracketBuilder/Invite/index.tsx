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
  const [searchSelectedFriends, setSearchSelectedFriends] = useState([]);
  const [selectedFriends, setSelectedFriends] = useState([]);
  const {
    joinGameStatus,
    loading: inviteLoading,
    pickupGameInviteFriendWithQRScan,
  } = useGameInvite();

  const selectedPlayerToInvite =
    friendsToInviteInfo &&
    friendsToInviteInfo?.filter(friendEntry => friendEntry.game_uid === gameId);

  let friendsInvitedList = selectedPlayerToInvite || [];

  const handleSelectItem = item => {
    setSearchSelectedFriends(prevSelected => {
      const isAlreadySelected = prevSelected.find(
        selectedFriend => selectedFriend.uuid === item.uuid,
      );
      return isAlreadySelected
        ? prevSelected.filter(
            selectedFriend => selectedFriend.uuid !== item.uuid,
          )
        : [...prevSelected, item];
    });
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

  const onNextSearch = () => {
    setIsSearchEnable(false);
    setSelectedFriends(searchSelectedFriends);
  };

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
            friendListInfo={selectedFriends}
            setIsSearchEnable={setIsSearchEnable}
            initialTab={initialTab}
            gameId={gameId}
            gameDayId={gameDayId}
            onScanQRCode={_handleQRCodeScan}
            setSelectedFriends={setSelectedFriends}
            setSearchSelectedFriends={setSearchSelectedFriends}
          />
        </View>
        <PlayerSearchModal
          onPressUser={val => handleSelectItem(val)}
          onPressNext={() => onNextSearch()}
          isVisible={isSearchEnable}
          onPressArrowLeft={() => setIsSearchEnable(false)}
          selectedUser={searchSelectedFriends}
          setSearchSelectedFriends={setSearchSelectedFriends}
          selectedFriends={selectedFriends}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default InviteFriendsGroupContact;
