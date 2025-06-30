import { Image, View } from 'react-native';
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
import { createStyles, createStyles2, inviteCardStyless } from '../../styles';
import Button from '@components/Button';
import GrayCalendarIcon from '@assets/images/grayCalendarIcon';
import RatingRange from '@assets/images/ratingRange';
import Players from '@assets/images/players';
import AgeRate from '@assets/images/ageRate';
import TouchableOpacity from '@components/Touchable';
import PrivetGameIcon from '@assets/images/privetGameIcon';
import { useTheme } from '@styles/theme/ThemeProvider';

const BracketsInviteCard = ({
  tournamentName,
  formatIcon,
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
  isPrivet,
}: InviteGameCardProps) => {
  const { theme } = useTheme();
  const bracketBuilderStyles = createStyles(theme);
  const gameCardStyles = createStyles2(theme);
  const inviteCardStyles = inviteCardStyless(theme);
  return (
    <TouchableOpacity
      onPress={() => onPressInviteCard()}
      style={gameCardStyles.gameCardContainer}>
      <View style={gameCardStyles.inviteGameCard}>
        <View style={[bracketBuilderStyles.topButtonRowContainer]}>
          <Text
            fontSize={rf(FontSizes.fontMedium1)}
            fontFamily={Fonts.workSansMedium}
            numberOfLines={CountInt.count1}
            content={tournamentName}
            color={Color.white}
            style={bracketBuilderStyles.width90Percentage}
          />
          {formatIcon}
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
        <View style={gameCardStyles.dateTextRowWrapper}>
          <GrayCalendarIcon color={Color.white} />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.workSansRegular}
            color={Color.white}
            content={date}
            style={{ marginLeft: Spacing.medium4 }}
          />
        </View>
        {ratingRange && (
          <View style={gameCardStyles.ageAndLevelTextWrapper}>
            <RatingRange color={Color.white} />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.workSansRegular}
              color={Color.white}
              content={ratingRange}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
        )}
        <View style={gameCardStyles.ageAndLevelTextWrapper}>
          <AgeRate color={Color.white} />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            content={age}
            color={Color.white}
            style={{ marginLeft: Spacing.medium1 }}
          />
        </View>
        <View style={gameCardStyles.playersRowContainer}>
          <Players color={Color.white} />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            content={String(players)}
            additionalText={t('Labels.brackets.players')}
            color={Color.white}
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
      {(location || isPrivet) && (
        <View style={inviteCardStyles.cardBottom}>
          {location && (
            <View style={inviteCardStyles.inviterUserWrapper}>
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
          {isPrivet ? (
            <View style={inviteCardStyles.leftAuto}>
              <PrivetGameIcon />
            </View>
          ) : null}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default BracketsInviteCard;
