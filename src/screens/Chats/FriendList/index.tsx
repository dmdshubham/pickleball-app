import React from 'react';
import { FlatList, Image, ImageProps, View } from 'react-native';

import CommonSafeAreaView from '@components/CommonSafeareaView';
import PlusYellowHeader from '@assets/images/plusYellowHeader';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { friendListStyles } from './styles';
import { FriendsListData, GameInviteLink } from '../../../data/DummyDataList';
import { ButtonRole, ChatEnum, Color, Thickness } from '@constants/common';
import Text from '@components/Text';
import { TouchableOpacity } from 'react-native-gesture-handler';
import MoreIcon from '@assets/images/moreIcon';
import InviteLink from '@components/InviteLink';
import Button from '@components/Button';
import { QrScanIcon } from '@assets/images';

const FriendList = () => {
  const renderAllUser = ({
    item,
    index,
  }: {
    item: { name: string; profileUrl: ImageProps['source'] };
    index: number;
  }) => {
    return (
      <>
        <View style={friendListStyles.userItemContainer}>
          <Image source={item?.profileUrl} style={friendListStyles.avatar} />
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
        onPressRightText={() => {}}
      />
      <FlatList
        data={FriendsListData}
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
