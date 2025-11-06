import { Image, View } from 'react-native';
import { t } from 'i18next';
import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import {
  ButtonRole,
  CountInt,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { Location_marker, CHAT_USER_DEFAULT_PIC } from '@assets/images';
import { InviteGameCardProps } from '../../types';
import { createStyles, inviteCardStyless } from '../../styles';
import Button from '@components/Button';
import GrayCalendarIcon from '@assets/images/grayCalendarIcon';
import RatingRange from '@assets/images/ratingRange';
import Players from '@assets/images/players';
import AgeRate from '@assets/images/ageRate';
import TouchableOpacity from '@components/Touchable';
import PrivetGameIcon from '@assets/images/privetGameIcon';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createInviteStyles } from './styles';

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
  inviteAcceptLoading
}: InviteGameCardProps) => {
  const { theme } = useTheme();
  const styles = createInviteStyles(theme);
  const bracketBuilderStyles = createStyles(theme);
  const inviteCardStyles = inviteCardStyless(theme);
  return (
    <TouchableOpacity
      onPress={() => onPressInviteCard()}
      style={styles.gameCardContainer}>
      <View style={styles.inviteGameCard}>
        <View style={styles.topButtonRowContainer}>
          <Text
            fontSize={rf(FontSizes.fontMedium1)}
            fontFamily={Fonts.workSansMedium}
            numberOfLines={CountInt.count1}
            content={tournamentName}
            style={bracketBuilderStyles.width90Percentage}
          />
          {/* {formatIcon} */}
        </View>
        <View style={inviteCardStyles.inviterUserWrapper}>
          <Image
            resizeMode={ResizeMode.contain}
            style={styles.inviterUserImage}
            source={
              inviterUserImg ? { uri: inviterUserImg } : CHAT_USER_DEFAULT_PIC
            }
          />
          <View style={inviteCardStyles.organiserContainer}>
            <Text
              fontSize={rf(FontSizes.fontMedium1)}
              fontFamily={Fonts.interRegular}
              content={inviterName}
              numberOfLines={CountInt.count1}
              style={inviteCardStyles.inviterNameText}
            />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.interRegular}
              content={'Labels.brackets.organizer'}
            />
          </View>
        </View>
        <View style={styles.dateTextRowWrapper}>
          <GrayCalendarIcon color={theme.colors.textActive} />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.workSansRegular}
            content={date}
            style={{ marginLeft: Spacing.medium4 }}
          />
        </View>
        {ratingRange && (
          <View style={styles.ageAndLevelTextWrapper}>
            <RatingRange color={theme.colors.textActive} />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.workSansRegular}
              content={ratingRange}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
        )}
        <View style={styles.ageAndLevelTextWrapper}>
          <AgeRate color={theme.colors.textActive} />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            content={age}
            style={{ marginLeft: Spacing.medium1 }}
          />
        </View>
        <View style={styles.playersRowContainer}>
          <Players color={theme.colors.textActive} />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            content={String(players)}
            additionalText={t('Labels.brackets.players')}
            style={{ marginLeft: Spacing.medium1 }}
          />
        </View>
        <Text
          fontSize={rf(FontSizes.fontSmall4)}
          fontFamily={Fonts.interRegular}
          content={'Labels.brackets.invited'}
          additionalText={invitedDate}
        />
        <View style={inviteCardStyles.buttonRowContainer}>
          <Button
            onPress={() => declineInvitedGame()}
            role={ButtonRole.default}
            color={'#572BD6'}
            style={styles.buttonDecline}
            title={'Buttons.DECLINE'}
            fontSize={rf(FontSizes.fontMedium3)}
            width={Percentages.percent45}
          />
          <Button
            activeOpacity={Opacity.opacity5}
            onPress={() => acceptInvitedGame()}
            role={ButtonRole.primary}
            title={'Buttons.ACCEPT'}
            width={Percentages.percent45}
            titleStyle={inviteCardStyles.accecptButtonTitleStyle}
            loading={inviteAcceptLoading}
            showLoadingIndicator
          />
        </View>
      </View>
      <View style={styles.cardBottom}>
        {location && (
          <View style={inviteCardStyles.inviterUserWrapper}>
            <Location_marker
              color={theme.colors.locationIconColor}
              height={Spacing.large3}
              width={Spacing.large3}
            />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.interRegular}
              content={location}
              style={styles.locationName}
              numberOfLines={CountInt.count1}
            />
          </View>
        )}
        {isPrivet ? (
          <View style={inviteCardStyles.leftAuto}>
            <PrivetGameIcon pathFill={theme.colors.locationIconColor} />
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default BracketsInviteCard;
