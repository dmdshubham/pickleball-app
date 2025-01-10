import React, { useEffect, useState } from 'react';
import { FlatList, Image, TouchableOpacity, View } from 'react-native';

import {
  CHAT_USER_DEFAULT_PIC,
  DelectTrashIcon,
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
  Height,
  Thickness,
  Width,
} from '@constants/common';

import { INVITE_SUCCESS } from '@constants/screens';
import { formatNumber } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { GameInviteLink } from '../../../../data/DummyDataList';
import { FriendListTypes } from '../../../../types/common';
import { friendListStyles } from './styls';
import { t } from 'i18next';

const InviteFriends = ({ setIsSearchEnable, friendListInfo }) => {
  const [friendsList, setFirendsList] = useState([]);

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
            <DelectTrashIcon height={Height.height20} width={Width.width20} />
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
        <Button
          sideImageComponent={
            <QrScanIcon
              strokeWidth={Thickness.small2}
              strokeLinecap={ChatEnum.round}
              strokeLinejoin={ChatEnum.round}
            />
          }
          onPress={() => {}}
          style={friendListStyles.scanQRButton}
          color={Color.arcticLime}
          role={ButtonRole.primary}
          title={'Labels.chatFeed.scanQrCode'}
          titleStyle={friendListStyles.buttonTitle}
        />
      </View>
      <Button
        onPress={() => handleSendInvites()}
        style={friendListStyles.sendInviteButton}
        color={Color.arcticLime}
        role={ButtonRole.primary}
        title={t('Labels.brackets.sendInvites')}
        titleStyle={friendListStyles.buttonTitle}
      />
    </CommonSafeAreaView>
  );
};

export default InviteFriends;
