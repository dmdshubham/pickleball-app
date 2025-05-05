import React, { useState } from 'react';
import { View, Pressable, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import moment from 'moment-timezone';
import { navigate } from '@utils/navUtils';
import { ShowGlobalToast } from '@utils/toastProvider';
import { GAME_INFO, GROUP_CHANNEL } from '@constants/screens';
import { foramtDateToTime } from '@utils/commonUtils';
import CalendarEventCard from '@components/CalendarEventCard';
import ModalView from '@components/ModalView';
import { CloseYellow } from '@assets/images';
import { Props } from './types';
import { getDaysOfWeek, formatDate } from './utils';
import styles from './styles';
import {
  Color,
  DateFormat,
  Durations,
  HitSlop,
  ToastEnumType,
} from '@constants/common';
import Text from '@components/Text';
import { getLevelRange } from '../../../../../models/gameModel';
import { FlatList } from 'react-native-gesture-handler';

const HorizontalEventCalendar = ({ events = [] }: Props) => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [isSheetVisible, setSheetVisible] = useState<boolean>(false);
  const { t } = useTranslation();

  const daysOfWeekData = getDaysOfWeek();
  const todayDate = moment()
    .tz(moment.tz.guess())
    .format(DateFormat.YYYY_MM_DD);

  const isEventDay = (date: string) =>
    Array.isArray(events) && events.some(event => event.date === date);

  const handleDatePress = (date: string) => {
    if (isEventDay(date)) {
      setSelectedDate(date);
      setSheetVisible(true);
    }
  };

  const selectedEvents = Array.isArray(events)
    ? events.find(event => event.date === selectedDate)
    : null;

  const renderDayItem = ({ item }) => {
    const isToday = item.date === todayDate;
    return (
      <Pressable onPress={() => handleDatePress(item.date)}>
        <View style={styles.itemContainer}>
          <Text
            content={`${item.day}`}
            style={[
              styles.dayText,
              isEventDay(item.date) && isToday
                ? styles.eventText
                : styles.dayText,
            ]}
          />
          <View style={isToday ? styles.underline : styles.defaultStyle} />
          <View
            style={[
              styles.card,
              isEventDay(item.date) && styles.eventCard,
              {
                borderColor: isEventDay(item.date)
                  ? Color.arcticLime
                  : Color.white,
              },
            ]}>
            <Text
              content={`${moment(item.date).date()}`}
              style={[
                styles.dateText,
                isEventDay(item.date) && styles.eventText,
              ]}
            />
          </View>
        </View>
      </Pressable>
    );
  };

  const renderEventItem = ({ item }) => {
    const handleChatNavigation = () => {
      setSheetVisible(false);
      item?.channel_url
        ? navigate(GROUP_CHANNEL, { channelUrl: item.channel_url })
        : ShowGlobalToast(
            'Alert.cannotAccessTheChannel',
            ToastEnumType.error,
            Durations.High,
            ToastEnumType.modal,
          );
    };

    const eventTime = `${foramtDateToTime(item.start_date)} | ${item.num_of_games} ${t('Labels.exploreScreen.Games')}`;
    const gameLevel = `${getLevelRange(item.skill_min_level, item.skill_max_level)}`;
    const gamePlayers =
      item.max_players === 0
        ? t('Labels.calendarFeed.noLimit')
        : `${item.how_many_joined}/${item.max_players} ${t('Labels.calendarFeed.Players')}`;

    return (
      <CalendarEventCard
        onPressEventCard={() => {
          setSheetVisible(false);
          const gameDetails = {
            type: item?.game_format?.game_format,
            levelRange: gameLevel,
            date: moment(item?.start_date).format(DateFormat.ddd_d_MMMM),
            time: eventTime,
            address: item?.location_details.court_name,
            players: gamePlayers,
          };
          navigate(GAME_INFO, { gameDetails, gameId: item?.id });
        }}
        eventLocation={item?.location_details.court_name}
        eventTime={eventTime}
        eventType={item?.game_format?.game_format}
        onPressShare={handleChatNavigation}
        status={
          item?.is_private
            ? t('Labels.homeFeed.PrivateGame')
            : t('Labels.homeFeed.Public')
        }
        gameLevel={gameLevel}
        participants={gamePlayers}
        style={styles.eventCardStyle}
        playersTypeId={item?.players_type_id}
        gameFormatId={item?.game_format_id}
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={daysOfWeekData}
        keyExtractor={item => item.date}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={renderDayItem}
      />

      {isSheetVisible && selectedEvents && (
        <ModalView
          showBlurBackground
          onRequestClose={() => setSheetVisible(false)}>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <View style={styles.topHeadingView}>
                <Text
                  content={`${formatDate(selectedEvents.date)}`}
                  style={styles.modalHeadText}
                />
                <TouchableOpacity
                  onPress={() => setSheetVisible(false)}
                  style={styles.closeImgStyle}
                  hitSlop={{
                    top: HitSlop.hitSlop30,
                    bottom: HitSlop.hitSlop30,
                    left: HitSlop.hitSlop50,
                    right: HitSlop.hitSlop50,
                  }}>
                  <CloseYellow />
                </TouchableOpacity>
              </View>
              <FlatList
                nestedScrollEnabled
                showsVerticalScrollIndicator={false}
                data={selectedEvents.games}
                keyExtractor={item => item.id.toString()}
                style={styles.dateListContainer}
                renderItem={renderEventItem}
              />
            </View>
          </View>
        </ModalView>
      )}
    </View>
  );
};

export default HorizontalEventCalendar;
