import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { MyHostedGamesCardProps } from './types';
import { createStyles } from './styles';
import {
  convertUTCtoTimezone,
  getTimeWithCurrentTimeZone,
} from '@utils/commonUtils';
import { CrownHostIcon, PlusWhite } from '@assets/images';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';
import { navigate } from '@utils/navUtils';
import {
  BRACKET_INVITE_PLAYERS,
  BRACKET_PICKUP_PICKLEBALL,
  GAME_DETAILS,
  GAME_TIER,
  RECORD_YOUR_GAMES,
} from '@constants/screens';
import { CountInt } from '@constants/common';
import { useLookupTimezones } from '@screens/HomeFeed/YourProfile/hooks/useLookupTimezones';
import { getGetInvitedList } from '@screens/BracketBuilder/Invite/ManageInvites/hooks/getGetInvitedList';
import { getTierListApi } from '@apis/Services/tiersService';
import { t } from 'i18next';

const MyHostedGamesCard: React.FC<MyHostedGamesCardProps> = ({
  uuid,
  name,
  dateTimeStart,
  playingCount = 0,
  notPlayingCount = 0,
  waitlistCount = 0,
  noReplyCount = 0,
  gameDayId,
  isPrivate,
  category_id,
  format_id,
  timezone_id,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const { lookupTimezone } = useLookupTimezones();

  const openGameDetails = () => {
    if (category_id === CountInt.count3) {
      navigate(RECORD_YOUR_GAMES, {
        recordGameId: uuid,
        recordGameType: format_id === CountInt.count1 ? 'Doubles' : 'Singles',
        isOrganizer: true,
      });
    } else {
      navigate(BRACKET_PICKUP_PICKLEBALL, {
        screen: GAME_DETAILS,
        params: {
          gameId: uuid,
          isOrganizer: true,
          gameDayId: gameDayId,
          categoryId: category_id,
        },
      });
    }
  };

  const { totalCount: totalCountInvite } = getGetInvitedList();
  const addPlayerToGame = async () => {
    openGameDetails();
    if (category_id != CountInt.count3) {
      if (isPrivate) {
        const params = {
          gameId: uuid,
        };
        let count = 0;
        const tierList = await getTierListApi(params);
        await tierList.forEach(item => {
          if (item.num_of_groups > 0 || item.num_of_members > 0) {
            count = count + 1;
          }
        });
        setTimeout(() => {
          if (count) {
            navigate(GAME_TIER, {
              name: name,
              gameId: uuid,
              isShowSuccessScreen: true,
            });
          } else {
            navigate(BRACKET_INVITE_PLAYERS, {
              initialTab:
                totalCountInvite > CountInt.count0
                  ? CountInt.count1
                  : CountInt.count3,
              heading: t('Labels.brackets.tierNumber', {
                tierNumber: CountInt.count1,
              }),
              tierId: CountInt.count1,
              gameId: uuid,
              isPrivet: true,
            });
          }
        }, 500);
      } else {
        navigate(BRACKET_INVITE_PLAYERS, {
          initialTab:
            totalCountInvite > CountInt.count0
              ? CountInt.count1
              : CountInt.count3,
          heading: t('Labels.brackets.tierNumber', {
            tierNumber: CountInt.count1,
          }),
          tierId: CountInt.count1,
          gameId: uuid,
          fromHomeScreen: true,
        });
      }
    }
  };

  const playerCountView = (playerCount: any, playingStatus: string) => {
    return (
      <View style={styles.playerCountContainer}>
        <Text content={playerCount} style={styles.playerCount} />
        <Text content={playingStatus} style={styles.playingStatus} />
      </View>
    );
  };

  const convertTimezone = (timezoneId: number, time: string) => {
    if (timezoneId == CountInt.count0) {
      const formatTime = getTimeWithCurrentTimeZone(time);
      return formatTime;
    }
    const timezone = Array.isArray(lookupTimezone)
      ? lookupTimezone?.find(tz => tz.id == timezoneId)
      : null;
    if (!timezone) {
      const formatTime = getTimeWithCurrentTimeZone(time);
      return formatTime;
    }
    const formatedTime = convertUTCtoTimezone(timezone, time);
    return formatedTime;
  };

  return (
    <TouchableOpacity
      style={[globalStyles.cardBorder, globalStyles.cardStyle]}
      onPress={openGameDetails}>
      <Text style={styles.title} content={name} numberOfLines={1} />
      <Text
        style={styles.dateTime}
        content={convertTimezone(timezone_id, dateTimeStart)}
      />
      <View style={globalStyles.divider} />
      <View style={styles.rowContainer}>
        {playerCountView(playingCount, 'Labels.setStatus.playing')}
        {playerCountView(notPlayingCount, 'Labels.setStatus.Not_Playing')}
      </View>
      <View style={[styles.rowContainer, styles.smallMarginTop]}>
        {playerCountView(waitlistCount, 'Labels.setStatus.waitList')}
        {playerCountView(noReplyCount, 'Labels.setStatus.noReply')}
      </View>
      <View style={globalStyles.divider} />
      <View style={styles.buttonsContainer}>
        <View style={styles.hostView}>
          <CrownHostIcon color={theme.colors.primary} />
          <Text content={'Labels.homeFeed.Host'} style={styles.host} />
        </View>
        <TouchableOpacity
          style={styles.addPlayerView}
          onPress={addPlayerToGame}>
          <PlusWhite color={theme.colors.textInActive} />
          <Text
            content={'Labels.brackets.addPlayer'}
            style={styles.addPlayer}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default MyHostedGamesCard;
