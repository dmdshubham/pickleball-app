import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  SafeAreaView,
  StatusBar,
  View,
} from 'react-native';

import ScanQRIcon from '@assets/images/scanQRIcon';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CommonAlertModal from '@components/CommonAlertModal';
import Header from '@components/Header';
import Text from '@components/Text';
import {
  DateFormat,
  FlexDirection,
  Fonts,
  FontSizes,
  Timeout,
} from '@constants/common';
import { Labels } from '@constants/labels';
import { isiOS } from '@constants/platform';
import * as screens from '@constants/screens';
import { BehaviourType, Status } from '@enums/ENUM';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import globalStyles from '@styles/globalStyles';
import { rf } from '@utils/commonUtils';
import { goBack, navigate } from '@utils/navUtils';
import moment from 'moment';
import { UserProfileLink } from '../../../data/DummyDataList';
import PlayerSearchModal from '../components/PlayerSearchModal';
import InviteTopTab from './inviteTopTab';
import { friendListStyles } from './Players/styles';
import QrCodeModal from './QrCodeModal';
import { styles } from './style';

const InviteFriendsGroupContact = () => {
  const { t } = useTranslation();
  const route = useRoute();

  const { initialTab, gameId, gameDayId } = route.params;

  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const [isSearchEnable, setIsSearchEnable] = useState(false);
  const [searchSelectedFriends, setSearchSelectedFriends] = useState([]);
  const [selectedFriends, setSelectedFriends] = useState([]);
  const {
    joinGameStatus,
    loading: inviteLoading,
    pickupGameInviteFriendWithQRScan,
    scanQrResponse,
  } = useGameInvite();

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
        setIsQrModalOpen(false);
        setShowSuccessModal(true);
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

  const { getPickupGameData, pickupGameData } = useGetPickupGameDetails();

  useEffect(() => {
    if (gameId) {
      getPickupGameData(gameId);
    }
  }, [gameId]);

  const gameStartDate = moment(
    pickupGameData?.pickup_game.date_time_start,
  ).format(DateFormat.MMM_DD_YYYY);

  const handleJoinFriendSuccess = () => {
    setShowSuccessModal(false);
    navigate(screens.GAME_FEED);
    setTimeout(() => {
      navigate(screens.EXPLORE_FEED, {
        tabName: Labels.exploreScreen.Games,
      });
    }, Timeout.timeout0);
  };
  return (
    <SafeAreaView style={styles.safeAreaContianer}>
      {inviteLoading && <ActivityIndicatorComponent visible={inviteLoading} />}
      <KeyboardAvoidingView
        style={globalStyles.flex1}
        behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}>
        <StatusBar />
        <View style={styles.container}>
          <Header
            goBack={() => goBack()}
            title={t('Labels.gameInvite.Invite')}
            titleStyle={styles.headerTitle}
            disabledHeaderRight={false}
            rightElement={<ScanQRIcon />}
            onPressRightText={() => setIsQrModalOpen(true)}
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
        <QrCodeModal
          modalVisible={isQrModalOpen}
          handleClose={() => setIsQrModalOpen(false)}
          gameId={gameId}
          gameDayId={gameDayId}
          onScanQRCode={_handleQRCodeScan}
        />
        <CommonAlertModal
          setSheetVisible={val => setShowSuccessModal(val)}
          buttonDirection={FlexDirection.column}
          hideTransparentButton
          showBlurBackground
          isSheetVisible={showSuccessModal}
          onPressFilledButton={handleJoinFriendSuccess}
          content={t('Labels.brackets.addedUserToGame', {
            userName: `${scanQrResponse?.first_name} ${scanQrResponse?.last_name}`,
          })}>
          <Text
            fontFamily={Fonts.sfProRegular}
            fontSize={rf(FontSizes.fontMedium1)}
            style={friendListStyles.joinedGameNameText}
            content={gameStartDate + ' ' + pickupGameData?.pickup_game.name}
          />
        </CommonAlertModal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default InviteFriendsGroupContact;
