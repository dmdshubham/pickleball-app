import React, { useState, useCallback } from 'react';
import {
  TouchableOpacity,
  View,
  LayoutAnimation,
  UIManager,
} from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import Text from '@components/Text';
import {
  Color,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Steps,
  Thickness,
} from '@constants/common';
import { ChevronDown, ChevronUp } from '@assets/images';
import { isAndroid } from '@constants/platform';
import { Labels } from '@constants/labels';
import { navigate } from '@utils/navUtils';
import { GAME_INFO, MESSAGE_FEED } from '@constants/screens';
import { rf } from '@utils/commonUtils';
import { SinglesNewsDummyList } from '../../../data/DummyDataList';
import CalendarEventCard from '../../../components/CalendarEventCard';
import { GameEventProps } from '../../../types/common';
import { CalendarDateProps } from '../types';
import { styles } from './styles';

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
        onPressEventCard={() =>
          navigate(GAME_INFO, {
            gameDetails: SinglesNewsDummyList[0],
            gameId: item?.id,
          })
        }
        eventLocation={item?.location}
        eventTime={item?.game_format?.game_time}
        eventType={item?.game_format?.game_format}
        onPressShare={() => navigate(MESSAGE_FEED)}
        status={
          item?.is_private
            ? Labels.homeFeed.PrivateGame
            : Labels.homeFeed.Public
        }
        gameLevel={item?.game_format?.game_level}
        participants={Steps.Step3}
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
      {dateEvents?.length >= Length.length1 && showEvents ? (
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
