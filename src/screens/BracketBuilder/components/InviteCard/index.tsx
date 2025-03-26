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
  Spacing,
  Thickness,
} from '@constants/common';
import {
  CalendarImg,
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
import GrayCalendarIcon from '@assets/images/grayCalendarIcon';
import RatingRange from '@assets/images/ratingRange';
import ClubIcon from '@assets/images/clubIcon';
import Players from '@assets/images/players';
import AgeRate from '@assets/images/ageRate';

const BracketsInviteCard = ({
  tournamentName,
  gameFormat,
  age = '',
  players = CountInt.count0,
  inviterName = '',
  inviterUserImg,
  date,
  location,
  invitedDate,
  acceptInvitedGame,
  declineInvitedGame,
  onPressInviteCard,
  ratingRange,
}: InviteGameCardProps) => {
  return (
    <TouchableOpacity
      onPress={() => onPressInviteCard()}
      style={gameCardStyles.gameCardContainer}>
      <View style={gameCardStyles.inviteGameCard}>
        <View style={[bracketBuilderStyles.topButtonRowContainer]}>
          <Text
            fontSize={rf(FontSizes.fontMedium1)}
            fontFamily={Fonts.workSansMedium}
            content={tournamentName}
            color={Color.white}
          />
          <ClubIcon />
        </View>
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
              fontFamily={Fonts.interRegular}
              content={inviterName}
              color={Color.white}
              style={inviteCardStyles.inviterNameText}
            />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.interRegular}
              content={'Labels.brackets.organizer'}
              color={Color.white}
            />
          </View>
        </View>
        {/* <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={gameFormat}
          color={Color.white}
        /> */}
        <View style={gameCardStyles.dateTextRowWrapper}>
          <GrayCalendarIcon />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.workSansRegular}
            color={Color.aquaMarine1}
            content={date}
            style={{ marginLeft: Spacing.medium4 }}
          />
        </View>
        {ratingRange && (
          <View style={gameCardStyles.ageAndLevelTextWrapper}>
            <RatingRange />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.workSansRegular}
              color={Color.aquaMarine1}
              content={ratingRange}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
        )}
        <View style={gameCardStyles.ageAndLevelTextWrapper}>
          <AgeRate />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            content={age}
            color={Color.aquaMarine1}
            style={{ marginLeft: Spacing.medium1 }}
          />
        </View>
        <View style={gameCardStyles.playersRowContainer}>
          <Players />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            content={String(players)}
            additionalText={t('Labels.brackets.players')}
            color={Color.aquaMarine1}
            style={{ marginLeft: Spacing.medium1 }}
          />
        </View>
        <Text
          fontSize={rf(FontSizes.fontSmall4)}
          fontFamily={Fonts.interRegular}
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
          />
          <Button
            onPress={() => acceptInvitedGame()}
            role={ButtonRole.primary}
            title={'Buttons.ACCEPT'}
            width={Percentages.percent45}
            titleStyle={inviteCardStyles.accecptButtonTitleStyle}
          />
        </View>
      </View>
      {location && (
        <View style={inviteCardStyles.cardBottom}>
          <Location_marker
            color={Color.textLight}
            height={Spacing.large3}
            width={Spacing.large3}
          />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            content={location}
            style={{ marginLeft: Spacing.small3 }}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default BracketsInviteCard;
