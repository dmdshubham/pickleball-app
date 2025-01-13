/* eslint-disable complexity */
import React, { useState, useCallback, useEffect } from 'react';
import {
  TouchableOpacity,
  View,
  LayoutAnimation,
  UIManager,
} from 'react-native';
import moment from 'moment';
import { FlatList } from 'react-native-gesture-handler';
import { useTranslation } from 'react-i18next';
import Text from '@components/Text';
import {
  Color,
  DateFormat,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Thickness,
  ToastEnumType,
} from '@constants/common';
import { ChevronDown, ChevronUp } from '@assets/images';
import { isAndroid } from '@constants/platform';
import { Labels } from '@constants/labels';
import { navigate } from '@utils/navUtils';
import { GAME_INFO, GROUP_CHANNEL } from '@constants/screens';
import { foramtDateToTime, rf } from '@utils/commonUtils';
import { styles } from './styles';
import CalendarEventCard from '../../../components/CalendarEventCard';
import { GameEventProps } from '../../../types/common';
import { CalendarDateProps } from '../types';
import { ShowGlobalToast } from '@utils/toastProvider';

if (isAndroid) {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const CalendarDate = ({ eventCount, date, dateEvents }: CalendarDateProps) => {
  const [showEvents, setShowEvents] = useState<boolean>(false);
  const { t } = useTranslation();
  const _handleDateButton = useCallback(() => {
    LayoutAnimation.configureNext(
      LayoutAnimation.create(200, 'easeInEaseOut', 'opacity'),
    );
    setShowEvents(!showEvents);
  }, [showEvents]);

  const isToday = moment().format(DateFormat.ddd_d_MMM) === date;

  useEffect(() => {
    if (isToday) {
      setShowEvents(true);
    }else{
      setShowEvents(false);
    }
  }, [isToday]);

  const renderItem = ({
    item,
    index,
  }: {
    item: GameEventProps;
    index: number;
  }) => {
    const _handleChatNavigation = () => {
      item?.channel_url
        ? navigate(GROUP_CHANNEL, {
            channelUrl: item?.channel_url,
          })
        : ShowGlobalToast('Alert.cannotAccessTheChannel', ToastEnumType.error);
    };
    const startTime = item?.start_date;
    const endTIme = item?.end_date;
    let eventTime = `${foramtDateToTime(startTime)}-${foramtDateToTime(endTIme)}`;
    let gameLevel = `${item?.skill_min_level.toFixed(1)}-${item?.skill_max_level.toFixed(1)}`;
    let gamePlayers =
      item?.max_players === Length.length0
        ? t('Labels.calendarFeed.noLimit') + ' '
        : `${item.how_many_joined}/${item?.max_players} ${t('Labels.calendarFeed.Players')}`;

    return (
      <CalendarEventCard
        onPressEventCard={() => {
          let gameDetails = {
            type: item?.game_format?.game_format,
            levelRange: gameLevel,
            date: moment(item?.start_date).format(DateFormat.ddd_d_MMMM),
            time: eventTime,
            address: item?.location_details?.court_name,
            players: gamePlayers,
          };
          navigate(GAME_INFO, {
            gameDetails: gameDetails,
            gameId: item?.id,
          });
        }}
        eventLocation={item?.location_details?.court_name}
        eventTime={eventTime}
        eventType={item?.game_format?.game_format}
        onPressShare={_handleChatNavigation}
        status={
          item?.is_private
            ? Labels.homeFeed.PrivateGame
            : Labels.homeFeed.Public
        }
        gameLevel={gameLevel}
        participants={gamePlayers}
        style={[
          styles.eventCardStyle,
          dateEvents?.length - Length.length1 === index && styles.bottomSpacing,
        ]}
      />
    );
  };

  return (
    <>
      <TouchableOpacity
        disabled={dateEvents?.length === Length.length0}
        activeOpacity={Opacity.opacity7}
        onPress={_handleDateButton}>
        <View
          style={[
            styles.container,
            dateEvents?.length >= Length.length1 &&
              showEvents &&
              styles.backgrondColor,
          ]}>
          <View style={styles.textWrapper}>
            <Text
              content={date}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium5}
            />
            {eventCount && eventCount >= Length.length1 ? (
              <View style={styles.eventCount}>
                <Text
                  content={String(eventCount)}
                  additionalText=""
                  fontFamily={Fonts.workSansMedium}
                  fontSize={rf(FontSizes.fontSmall4)}
                  color={Color.black}
                />
              </View>
            ) : null}
          </View>
          {dateEvents?.length >= Length.length1 ? (
            <View style={styles.buttonContainer}>
              {showEvents ? (
                <ChevronUp strokeWidth={Thickness.small2} />
              ) : (
                <ChevronDown strokeWidth={Thickness.small2} />
              )}
            </View>
          ) : null}
        </View>
      </TouchableOpacity>
      {showEvents && (dateEvents?.length > Length.length0 || isToday ) ? (
        <View style={styles.expandedContainer}>
          {dateEvents?.length === Length.length0 ? (
            <Text
              content={'Labels.calendarFeed.noGamesToday'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium5}
              color={Color.lightWhite}
              style={styles.noGamesText}
            />
          ) : (
            <FlatList
              contentContainerStyle={styles.cardListContainer}
              nestedScrollEnabled
              showsVerticalScrollIndicator={false}
              data={dateEvents}
              keyExtractor={(_, index) => index.toString()}
              extraData={dateEvents}
              renderItem={renderItem}
            />
          )}
        </View>
      ) : null}
    </>
  );
};

export default CalendarDate;
