import React, { useEffect, useState } from 'react';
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
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Opacity,
  Percentages,
  Thickness,
  Width,
} from '@constants/common';

import { INVITE_SUCCESS } from '@constants/screens';
import { formatNumber, rf } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { GameInviteLink } from '../../../../data/DummyDataList';
import { FriendListTypes } from '../../../../types/common';
import { friendListStyles } from './styles';
import { t } from 'i18next';
import { ShareQRCode } from '@components/ShareQRCode';
import { ScanQRCode } from '@components/ScanQRCode';
import CommonAlertModal from '@components/CommonAlertModal';

const InviteFriends = ({ setIsSearchEnable, friendListInfo }) => {
  const [friendsList, setFirendsList] = useState([]);
  const [showQrCode, setShowQRCode] = useState<boolean>(false);
  const [scanQrCode, setScanQRCode] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [QrValue, setQrValue] = useState<string>('');

  useEffect(() => {
    setFirendsList(friendListInfo);
  }, [friendListInfo]);

  const handleSendInvites = () => {
    navigate(INVITE_SUCCESS);
  };

  const renderSelectedFriends = ({
    item,
    index,
  }: {
    item: FriendListTypes;
    index: number;
  }) => {
    let profileUrl = item?.profile_image
      ? {
          url: item?.profile_image,
        }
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
            {/* TODO US UT will be the city country from api */}
            <Text
              content={'US UT, ' + formatNumber(item.phone)}
              style={friendListStyles.cityDetail}
            />
          </View>
          <TouchableOpacity
            onPress={() => {}}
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
        data={friendsList}
        keyExtractor={(_, index) => index?.toString()}
        renderItem={renderSelectedFriends}
        contentContainerStyle={friendListStyles.paddingBottom10}
      />
      <View style={friendListStyles.bottomShareContainer}>
        <InviteLink link={GameInviteLink} />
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
            color={Color.arcticLime}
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
            color={Color.arcticLime}
            role={ButtonRole.primary}
            title={'Labels.brackets.shareQR'}
            titleStyle={friendListStyles.buttonTitle}
          />
        </View>
      </View>
      <Button
        onPress={() => handleSendInvites()}
        style={friendListStyles.sendInviteButton}
        color={Color.arcticLime}
        role={ButtonRole.primary}
        title={t('Labels.brackets.sendInvites')}
        titleStyle={friendListStyles.buttonTitle}
      />
      <ShareQRCode
        qrTitle="Labels.brackets.shareQRCode"
        joinToDescription="Labels.brackets.shareQRDescription"
        qrValue={GameInviteLink}
        onPressButton={() => setShowQRCode(false)}
        isVisible={showQrCode}
        buttonTitle="Buttons.DONE"
      />
      <ScanQRCode
        isVisible={scanQrCode}
        onRequestClose={() => setScanQRCode(false)}
        scannedValue={val => {
          if (val) {
            setShowSuccessModal(true);
            setQrValue(val);
          }
        }}
      />
      <CommonAlertModal
        setSheetVisible={(val) => setShowSuccessModal(val)}
        buttonDirection={FlexDirection.column}
        hideTransparentButton
        showBlurBackground
        isSheetVisible={showSuccessModal}
        onPressFilledButton={() => setShowSuccessModal(false)}
        content="Labels.brackets.addedUserToGame">
        <Text
          fontFamily={Fonts.sfProRegular}
          fontSize={rf(FontSizes.fontMedium1)}
          style={friendListStyles.joinedGameNameText}
          content="Feb 3, 2025 Doubles Pickup Game" // TODO : STATIC AS OF NOW BECAUSE THIS TEXT SHOULD BE DYNAMIC
        />
      </CommonAlertModal>
    </CommonSafeAreaView>
  );
};

export default InviteFriends;
