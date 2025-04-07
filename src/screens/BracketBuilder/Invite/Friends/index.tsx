import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Image, TouchableOpacity, View } from 'react-native';

import {
  CHAT_USER_DEFAULT_PIC,
  DeleteTrashIcon,
  QrScanIcon,
  Search,
} from '@assets/images';
import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import InviteLink from '@components/InviteLink';
import Text from '@components/Text';
import {
  ButtonRole,
  ChatEnum,
  Color,
  DateFormat,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Length,
  Opacity,
  Percentages,
  Thickness,
  Width,
} from '@constants/common';

import { INVITE_SUCCESS } from '@constants/screens';
import { formatNumber, rf } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { PickupGameLink } from '../../../../data/DummyDataList';
import { friendListStyles } from './styles';
import { t } from 'i18next';
import { ShareQRCode } from '@components/ShareQRCode';
import { ScanQRCode } from '@components/ScanQRCode';
import CommonAlertModal from '@components/CommonAlertModal';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { Status } from '@enums/ENUM';
import { FriendItem, FriendListTypes, FriendsGameInviteProps } from '../types';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import useJoinGameViaLink from '@redux/hooks/useJoinGameViaLink';

const InviteFriends = ({
  setIsSearchEnable,
  friendListInfo,
  gameId,
  gameDayId,
  onScanQRCode,
  setSelectedFriends,
  setSearchSelectedFriends,
}: FriendsGameInviteProps) => {
  const { getPickupGameData, pickupGameData } = useGetPickupGameDetails();
  const [showQrCode, setShowQRCode] = useState<boolean>(false);
  const [scanQrCode, setScanQRCode] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [QrValue, setQrValue] = useState<string>('');
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const { joinGame } = useJoinGameViaLink();

  useEffect(() => {
    if (gameId) {
      getPickupGameData(gameId);
    }
  }, [gameId]);

  const gameStartDate = moment(
    pickupGameData?.pickup_game.date_time_start,
  ).format(DateFormat.MMM_DD_YYYY);

  const { gameInviteData, loading, pickupGameInviteFriends } = useGameInvite();

  const handleSendInvites = () => {
    const uuids = friendListInfo?.map(item => item.uuid);
    pickupGameInviteFriends({
      gameId,
      friends_ids: uuids,
      game_day_id: gameDayId,
    });
  };

  useFocusEffect(
    useCallback(() => {
      setSelectedFriends([]);
    }, []),
  );

  const isButtonDisabled = useMemo(() => {
    return friendListInfo.length === Length.length0;
  }, [friendListInfo.length, Length.length0]);

  useFocusEffect(
    useCallback(() => {
      if (gameInviteData === Status.SUCCESS) {
        navigate(INVITE_SUCCESS, {
          inviteMemberList: friendListInfo,
        });
      }
    }, [gameInviteData, friendListInfo]),
  );

  const handleDelete = (uuid: string | number | undefined) => {
    const filteredArray: FriendListTypes[] = friendListInfo.filter(
      (item: FriendListTypes) => item.uuid !== uuid,
    );
    setSelectedFriends(filteredArray);
    setSearchSelectedFriends(filteredArray);
  };

  const renderSelectedFriends = ({
    item,
  }: {
    item: FriendItem;
    index: number;
  }) => {
    const profileUrl = item?.profile_picture_url
      ? { uri: item?.profile_picture_url }
      : CHAT_USER_DEFAULT_PIC;
    return (
      <>
        <View style={friendListStyles.userItemContainer}>
          <Image source={profileUrl} style={friendListStyles.avatar} />
          <View style={friendListStyles.userInfoContainer}>
            <Text
              content={item?.first_name + ' ' + item?.last_name}
              style={friendListStyles.username}
            />
            <Text
              content={
                item?.state_abbreviation + ', ' + item?.country_abbreviation
              }
              style={friendListStyles.cityDetail}
            />
          </View>
          <TouchableOpacity
            onPress={() => handleDelete(item?.uuid)}
            style={friendListStyles.moreOptionsButton}>
            <DeleteTrashIcon height={Height.height20} width={Width.width20} />
          </TouchableOpacity>
        </View>
      </>
    );
  };

  return (
    <CommonSafeAreaView style={friendListStyles.safeAreaContainer}>
      <TouchableOpacity
        onPress={() => setIsSearchEnable(true)}
        style={friendListStyles.searchContainer}>
        <Text
          content={t('Labels.brackets.searchName')}
          style={friendListStyles.searchName}
        />
        <Search />
      </TouchableOpacity>
      <FlatList
        data={friendListInfo}
        keyExtractor={(_, index) => index?.toString()}
        renderItem={renderSelectedFriends}
        contentContainerStyle={friendListStyles.paddingBottom10}
      />
      <View style={friendListStyles.bottomShareContainer}>
        <InviteLink
          link={`${PickupGameLink}${gameId}&gameDayId=${gameDayId}&invited_by=${userData?.uuid}`}
        />
        <View style={friendListStyles.qrButtonRowContainer}>
          <Button
            width={Percentages.percent48}
            activeOpacity={Opacity.opacity7}
            sideImageComponent={
              <QrScanIcon
                strokeWidth={Thickness.small2}
                strokeLinecap={ChatEnum.round}
                strokeLinejoin={ChatEnum.round}
              />
            }
            onPress={() => setScanQRCode(true)}
            style={friendListStyles.scanQRButton}
            role={ButtonRole.primary}
            title={'Labels.brackets.scanQr'}
            titleStyle={friendListStyles.buttonTitle}
          />
          <Button
            width={Percentages.percent48}
            activeOpacity={Opacity.opacity7}
            sideImageComponent={
              <QrScanIcon
                strokeWidth={Thickness.small2}
                strokeLinecap={ChatEnum.round}
                strokeLinejoin={ChatEnum.round}
              />
            }
            onPress={() => setShowQRCode(true)}
            style={friendListStyles.scanQRButton}
            role={ButtonRole.primary}
            title={'Labels.brackets.shareQR'}
            titleStyle={friendListStyles.buttonTitle}
          />
        </View>
      </View>
      <Button
        onPress={() => handleSendInvites()}
        style={friendListStyles.sendInviteButton}
        role={isButtonDisabled ? ButtonRole.default : ButtonRole.primary}
        disabled={isButtonDisabled}
        title={t('Labels.brackets.sendInvites')}
        titleStyle={friendListStyles.buttonTitle}
      />
      <ShareQRCode
        qrTitle="Labels.brackets.shareQRCode"
        joinToDescription="Labels.brackets.shareQRDescription"
        additionalDescription={
          gameStartDate + ' ' + pickupGameData?.pickup_game.name
        }
        qrValue={`${PickupGameLink}${gameId}&gameDayId=${gameDayId}&invited_by=${userData?.uuid}`}
        onPressButton={() => setShowQRCode(false)}
        isVisible={showQrCode}
        buttonTitle="Buttons.DONE"
        onRequestClose={() => setShowQRCode(false)}
      />
      <ScanQRCode
        isVisible={scanQrCode}
        onRequestClose={() => setScanQRCode(false)}
        scannedValue={val => {
          if (val) {
            setQrValue(val);
            onScanQRCode && onScanQRCode(val);
          }
        }}
      />
      <CommonAlertModal
        setSheetVisible={val => setShowSuccessModal(val)}
        buttonDirection={FlexDirection.column}
        hideTransparentButton
        showBlurBackground
        isSheetVisible={showSuccessModal}
        onPressFilledButton={() => setShowSuccessModal(false)}
        content={t('Labels.brackets.addedUserToGame', {
          userName: 'John Doe',
        })}>
        <Text
          fontFamily={Fonts.sfProRegular}
          fontSize={rf(FontSizes.fontMedium1)}
          style={friendListStyles.joinedGameNameText}
          content={gameStartDate + ' ' + pickupGameData?.pickup_game.name}
        />
      </CommonAlertModal>
    </CommonSafeAreaView>
  );
};

export default InviteFriends;
