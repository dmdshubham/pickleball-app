import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  View,
  TouchableOpacity,
} from 'react-native';

import CommonSafeAreaView from '@components/CommonSafeareaView';
import PlusYellowHeader from '@assets/images/plusYellowHeader';
import Header from '@components/Header';
import { goBack, push } from '@utils/navUtils';
import {
  ButtonRole,
  ChatEnum,
  Color,
  Fonts,
  FontSizes,
  Thickness,
} from '@constants/common';
import * as screens from '@constants/screens';
import Text from '@components/Text';
import MoreIcon from '@assets/images/moreIcon';
import InviteLink from '@components/InviteLink';
import Button from '@components/Button';
import { CHAT_USER_DEFAULT_PIC, QrScanIcon } from '@assets/images';
import { friendListStyles } from './styles';
import { GameInviteLink } from '../../../data/DummyDataList';
import { FriendListTypes } from '../../../types/common';
import { useSendbirdChatInfo } from '@redux/hooks/useSendbirdChatInfo';
import { rf } from '@utils/commonUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const FriendList = () => {
  const { friendListInfo } = useSendbirdChatInfo();
  const [friendsList, setFirendsList] = useState<FriendListTypes[]>([]);
  const userProps = useUserTrackingProps();

  useEffect(() => {
    setFirendsList(friendListInfo);
  }, [friendListInfo]);
  
  const renderAllUser = ({
    item,
    index,
  }: {
    item: FriendListTypes;
    index: number;
  }) => {
    let profileUrl = item?.profileUrl
      ? {
          url: item?.profileUrl,
        }
      : CHAT_USER_DEFAULT_PIC;
    return (
      <>
        <View style={friendListStyles.userItemContainer}>
          <Image source={profileUrl} style={friendListStyles.avatar} />
          <View style={friendListStyles.userInfoContainer}>
            <Text
              content={
                item?.name === ''
                  ? 'Labels.chatFeed.NoNameWithBrackets'
                  : item?.name
              }
              style={friendListStyles.username}
            />
          </View>
          {!item?.inviteAccepted ? (
            <Text
              content={'Labels.chatFeed.pending'}
              color={Color.lightGrey}
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.sfProRegular}
            />
          ) : null}
          <TouchableOpacity
            onPress={() => {}}
            style={friendListStyles.moreOptionsButton}>
            <MoreIcon />
          </TouchableOpacity>
        </View>
        <View style={friendListStyles.borderStyle} />
      </>
    );
  };

  return (
    <CommonSafeAreaView style={friendListStyles.safeAreaContainer}>
      <Header
        goBack={() => goBack()}
        title={'Labels.chatFeed.friends'}
        titleStyle={friendListStyles.headerTitle}
        rightElement={<PlusYellowHeader />}
        disabledHeaderRight={false}
        onPressRightText={() => {
          push(screens.INVITE_FRIENDS);
          amplitudeTrackEvent(amplitudeEvents.INVITE_FRIENDS, userProps, {
            screenName: screens.FRIEND_LIST,
          });
        }}
      />
      <FlatList
        data={friendsList}
        keyExtractor={(_, index) => index?.toString()}
        renderItem={renderAllUser}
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
    </CommonSafeAreaView>
  );
};

export default FriendList;
