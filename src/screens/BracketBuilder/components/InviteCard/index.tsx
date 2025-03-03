import { Image, TouchableOpacity, View } from 'react-native';
import { t } from 'i18next';

import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  IconSize,
  Percentages,
  ResizeMode,
  Thickness,
} from '@constants/common';
import {
  CalendarImg,
  CheckMarkLime,
  CrossIcon,
  UsersIcon,
  Location_marker,
  CHAT_USER_DEFAULT_PIC,
} from '@assets/images';
import { InviteGameCardProps } from '../../types';
import {
  bracketBuilderStyles,
  gameCardStyles,
  inviteCardStyles,
} from '../../styles';
import Button from '@components/Button';

const BracketsInviteCard = ({
  tournamentName,
  gameFormat,
  age = '',
  players = CountInt.count0,
  gameLevel = '',
  inviterName = '',
  inviterUserImg,
  date,
  location,
  invitedDate,
  acceptInvitedGame,
  declineInvitedGame,
  onPressInviteCard,
}: InviteGameCardProps) => {
  return (
    <TouchableOpacity
      onPress={() => onPressInviteCard()}
      style={gameCardStyles.gameCard}>
      <View style={inviteCardStyles.inviterUserWrapper}>
        <Image
          resizeMode={ResizeMode.contain}
          style={inviteCardStyles.inviterUserImage}
          source={
            inviterUserImg ? { uri: inviterUserImg } : CHAT_USER_DEFAULT_PIC
          }
        />
        <View>
          <Text
            fontSize={rf(FontSizes.fontMedium1)}
            fontFamily={Fonts.workSansMedium}
            content={inviterName}
            color={Color.white}
            style={inviteCardStyles.inviterNameText}
          />
          <Text
            fontSize={rf(FontSizes.fontSmall2)}
            fontFamily={Fonts.workSansRegular}
            content={'Labels.brackets.organizer'}
            color={Color.white}
          />
        </View>
      </View>
      <Text
        fontSize={rf(FontSizes.fontMedium5)}
        fontFamily={Fonts.workSansMedium}
        content={tournamentName}
        color={Color.white}
        style={bracketBuilderStyles.inviteCardTitleText}
      />
      <Text
        fontSize={rf(FontSizes.fontMedium3)}
        fontFamily={Fonts.workSansRegular}
        content={gameFormat}
        color={Color.white}
      />
      <View style={gameCardStyles.dateTextRowWrapper}>
        <CalendarImg
          width={IconSize.large2}
          height={IconSize.large2}
          color={Color.arcticLime}
          style={gameCardStyles.calendarIconStyle}
        />
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          color={Color.white}
          content={date}
        />
      </View>
      {location && (
        <View style={gameCardStyles.locationRowWrapper}>
          <Location_marker
            height={IconSize.large4}
            width={IconSize.large4}
            style={gameCardStyles.locationIconStyle}
          />
          <Text
            fontSize={rf(FontSizes.fontMedium3)}
            fontFamily={Fonts.workSansRegular}
            color={Color.white}
            content={location}
            style={gameCardStyles.locationTextWidth}
          />
        </View>
      )}
      <View style={gameCardStyles.ageAndLevelTextWrapper}>
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={'Labels.brackets.age'}
          additionalText={age}
          color={Color.white}
        />
        <View style={gameCardStyles.centerDot} />
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={'Labels.brackets.MD'}
          additionalText={gameLevel}
          color={Color.white}
        />
      </View>
      <View style={gameCardStyles.playersRowContainer}>
        <UsersIcon />
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={String(players)}
          additionalText={t('Labels.brackets.players')}
          color={Color.white}
          style={gameCardStyles.gameCardPlayersText}
        />
      </View>
      <Text
        fontSize={rf(FontSizes.fontSmall2)}
        fontFamily={Fonts.sfProRegular}
        content={'Labels.brackets.invited'}
        additionalText={invitedDate}
        color={Color.white}
      />
      <View style={inviteCardStyles.buttonRowContainer}>
        <Button
          onPress={() => declineInvitedGame()}
          role={ButtonRole.default}
          color={Color.arcticLime}
          style={inviteCardStyles.buttonDecline}
          title={'Buttons.DECLINE'}
          fontSize={rf(FontSizes.fontMedium3)}
          width={Percentages.percent45}
          titleStyle={inviteCardStyles.declineButtonTitle}
          sideImageComponent={<CrossIcon />}
        />
        <Button
          onPress={() => acceptInvitedGame()}
          role={ButtonRole.primary}
          title={'Buttons.ACCEPT'}
          width={Percentages.percent45}
          titleStyle={inviteCardStyles.accecptButtonTitleStyle}
          sideImageComponent={
            <CheckMarkLime
              strokColor={Color.black}
              strokeWidth={Thickness.small2}
            />
          }
        />
      </View>
    </TouchableOpacity>
  );
};

export default BracketsInviteCard;
