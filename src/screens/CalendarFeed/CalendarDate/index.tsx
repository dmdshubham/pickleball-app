import React, { useState, useCallback } from 'react';
import {
  TouchableOpacity,
  View,
  LayoutAnimation,
  UIManager,
} from 'react-native';
import { CalendarDateProps } from '../types';
import { styles } from './styles';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { ChevronDown, ChevronUp } from '@assets/images';
import { isAndroid } from '@constants/platform';
import { FlatList } from 'react-native-gesture-handler';
import { Labels } from '@constants/labels';
import CalendarEventCard from '../../../components/CalendarEventCard';
import { GameEventProps } from '../../../types/common';

if (isAndroid) {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const CalendarDate = ({ eventCount, date, dateEvents }: CalendarDateProps) => {
    const [showEvents, setShowEvents] = useState<boolean>(false);

  const _handleDateButton = useCallback(() => {
    LayoutAnimation.configureNext(
      LayoutAnimation.create(200, 'easeInEaseOut', 'opacity'),
    );
    setShowEvents(!showEvents);
  }, [showEvents]);

  const renderItem = ({
    item,
    index,
  }: {
    item: GameEventProps;
    index: number;
  }) => {
    return (
      <CalendarEventCard
        eventLocation={item?.location}
        eventTime={item?.game_format?.game_time}
        eventType={item?.game_format?.game_format}
        onPressShare={() => {}}
        status={
          item?.is_private
            ? Labels.homeFeed.PrivateGame
            : Labels.homeFeed.Public
        }
        gameLevel={item?.game_format?.game_level}
        participants={3}
        style={[
          styles.eventCardStyle,
          dateEvents?.length - 1 === index && styles.bottomSpacing,
        ]}
      />
    );
  };

  return (
    <>
      <TouchableOpacity
        disabled={dateEvents?.length === 0}
        activeOpacity={0.7}
        onPress={_handleDateButton}>
        <View
          style={[
            styles.container,
            dateEvents?.length >= 1 && showEvents && styles.backgrondColor,
          ]}>
          <View style={styles.textWrapper}>
            <Text
              content={date}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium5}
            />
            {eventCount && eventCount >= 1 ? (
              <View style={styles.eventCount}>
                <Text
                  content={String(eventCount)}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontMedium1}
                  color={Color.black}
                />
              </View>
            ) : null}
          </View>
          {dateEvents?.length >= 1 ? (
            <View style={styles.buttonContainer}>
              {showEvents ? (
                <ChevronUp strokeWidth={2} />
              ) : (
                <ChevronDown strokeWidth={2} />
              )}
            </View>
          ) : null}
        </View>
      </TouchableOpacity>
      {dateEvents?.length >= 1 && showEvents ? (
        <View style={styles.expandedContainer}>
          <FlatList
            contentContainerStyle={styles.cardListContainer}
            nestedScrollEnabled
            showsVerticalScrollIndicator={false}
            data={dateEvents}
            keyExtractor={(_, index) => index.toString()}
            extraData={dateEvents}
            renderItem={renderItem}
          />
        </View>
      ) : null}
    </>
  );
};

export default CalendarDate;
