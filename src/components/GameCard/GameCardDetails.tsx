import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import {
  HomeBottomImg,
  Location_marker,
  Pink_heart,
  ProfileEdit,
} from '@assets/images';
import { Color, Fonts, FontSizes, Height } from '@constants/common';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { GameCardProps } from './types';
import globalStyles from '@styles/globalStyles';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { isGuestUser } from '@utils/authRoles';
import { useTranslation } from 'react-i18next';

const GameCardDetails = ({
  item,
  editGame,
  canEdit,
  isPrivateCourt = false,
  isGameRequest = false,
}: GameCardProps) => {
  const isGuestLogin = isGuestUser();
  const { t } = useTranslation();
  const getCourtIcon = () =>
    isGuestLogin ? (
      <Location_marker color={Color.white} />
    ) : isPrivateCourt ? (
      <HomeBottomImg
        height={Height.height16}
        width={Height.height16}
        color={Color.iris}
      />
    ) : (
      <Pink_heart />
    ); // TODO: - isFavourite check will be implemented while API integration.

  // Not showing joined player count of game requests
  const getPlayerCount = () =>
    isGameRequest
      ? `${item.players}`
      : `${item?.joinedPlayers ?? 0}/${item.players}`;
  return (
    <>
      <View style={styles.editContainer}>
        <Text
          content={item.date}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium5}
        />
        {canEdit ? (
          <TouchableOpacity style={globalStyles.editPencil} onPress={editGame}>
            <ProfileEdit />
          </TouchableOpacity>
        ) : // Note: removing this for time being as mentioned by Jason
        // : item?.players_profile_pic?.length ? (
        //   <OverlappingProfileCircles images={item.players_profile_pic} />
        // )
        null}
      </View>
      <Text
        content={item.time}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontMedium3}
        style={styles.dateText}
      />
      <View style={styles.pinkHeartView}>
        {getCourtIcon()}
        <Text
          content={item.address}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontSmall2}
          style={styles.addressText}
        />
      </View>
      <View style={styles.invitedView}>
        <Text
          content={
            item.is_private
              ? Labels.homeFeed.PrivateGame
              : Labels.homeFeed.Public
          }
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontSmall2}
          style={styles.addressText}
        />
        <View
          style={[globalStyles.dotSeperator, globalStyles.whiteDotSeparator]}
        />
        <Text
          content={getPlayerCount()}
          fontFamily={Fonts.sfProSemibold}
          fontSize={FontSizes.fontSmall2}
          style={styles.addressText}
        />
      </View>
    </>
  );
};

export default GameCardDetails;
