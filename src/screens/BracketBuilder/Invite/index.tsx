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
import { DateFormat, FlexDirection, Fonts, FontSizes } from '@constants/common';
import { isiOS } from '@constants/platform';
import { BehaviourType, Status } from '@enums/ENUM';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import globalStyles from '@styles/globalStyles';
import { rf } from '@utils/commonUtils';
import { goBack, navigate } from '@utils/navUtils';
import moment from 'moment';
import { UserProfileLink } from '../../../data/DummyDataList';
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

  const {
    joinGameStatus,
    loading: inviteLoading,
    pickupGameInviteFriendWithQRScan,
    scanQrResponse,
  } = useGameInvite();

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
    goBack();
  };
  return (
    <SafeAreaView style={styles.safeAreaContianer}>
      {inviteLoading && (
        <ActivityIndicatorComponent withModal={false} visible={inviteLoading} />
      )}
      <KeyboardAvoidingView
        style={globalStyles.flex1}
        behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}>
        <StatusBar />
        <View style={styles.container}>
          <Header
            goBack={() => goBack()}
            title={t('Buttons.BACK')}
            titleStyle={styles.headerTitle}
            disabledHeaderRight={false}
            rightElement={<ScanQRIcon />}
            onPressRightText={() => setIsQrModalOpen(true)}
          />
          <InviteTopTab
            initialTab={initialTab}
            gameId={gameId}
            gameDayId={gameDayId}
          />
        </View>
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
