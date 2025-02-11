import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  SafeAreaView,
  StatusBar,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';

import Header from '@components/Header';
import { Color } from '@constants/common';
import { useRoute } from '@react-navigation/native';
import globalStyles from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import { isiOS } from '@constants/platform';
import { BehaviourType } from '@enums/ENUM';
import { friendList } from '../../../data/DummyDataList';
import InviteTopTab from './inviteTopTab';
import { styles } from './style';
import PlayerSearchModal from '../components/PlayerSearchModal';

const InviteFriendsGroupContact = () => {
  const { t } = useTranslation();
  const route = useRoute();
  const { initialTab,gameId,gameDayId } = route.params;

  const [isSearchEnable, setIsSearchEnable] = useState(false);
  const [selectedFriends, setSelectedFriends] = useState([]);

  const handleSelectItem = item => {
    setSelectedFriends(prevSelected => {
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

  return (
    <SafeAreaView style={styles.safeAreaContianer}>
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
            setSelectedFriends={setSelectedFriends}
          />
        </View>
        <PlayerSearchModal
          onPressUser={val => handleSelectItem(val)}
          data={friendList}
          onPressNext={() => setIsSearchEnable(false)}
          isVisible={isSearchEnable}
          onPressArrowLeft={() => setIsSearchEnable(false)}
          selectedUser={selectedFriends}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default InviteFriendsGroupContact;
