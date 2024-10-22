import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Color, Dimension, Fonts, FontSizes, Opacity } from '@constants/common';
import {
  PracticeNet,
  Pink_heart,
  EventShareIcon,
  DoublesBatCircle,
  SinglesBatCircle,
  DrillsIcon,
} from '@assets/images';
import { GameInfoType } from '@enums/ENUM';
import { styles } from './styles';
import { EventCardProps } from '../../types/common';
import { Labels } from '@constants/labels';
import { useTranslation } from 'react-i18next';

const CalendarEventCard = ({
  onPressShare,
  eventTime,
  eventType,
  eventLocation,
  participants,
  status,
  gameLevel,
  onPressEventCard,
  style,
}: EventCardProps) => {
  const backgroundColor: any = {
    Practice: styles.practiceBackground,
    Doubles: styles.doublesBackground,
    Singles: styles.singlesBackground,
    Drills: styles.drillsBackground,
  };
  const titleColor =
    eventType === GameInfoType.DOUBLES ? Color.white : Color.black;
  const EventIcon: any = {
    Practice: (
      <PracticeNet height={Dimension.xxSmall2} width={Dimension.xxSmall2} />
    ),
    Doubles: <DoublesBatCircle />,
    Singles: <SinglesBatCircle />,
    Drills: <DrillsIcon />,
  };
  const { t } = useTranslation();
  return (
    <TouchableOpacity
      onPress={onPressEventCard}
      activeOpacity={Opacity.opacity7}>
      <View style={[styles.cardContainer, style]}>
        <View style={[styles.cardHeader, backgroundColor[eventType]]}>
          <View style={styles.headingTextWrapper}>
            <Text
              content={eventType}
              fontSize={FontSizes.fontMedium3}
              fontFamily={Fonts.workSansMedium}
              color={titleColor}
            />
            <Text
              content={' ' + gameLevel}
              fontSize={FontSizes.fontMedium3}
              fontFamily={Fonts.workSansLight}
              color={titleColor}
            />
          </View>
          <View style={styles.iconContainer}>{EventIcon[eventType]}</View>
        </View>
        <View style={styles.bottomContainer}>
          <Text
            content={eventTime}
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            color={Color.white}
          />
          <View style={styles.bottomRowContainer}>
            <View style={styles.textWrapper}>
              <View style={styles.locationTextWrapper}>
                <Pink_heart />
                <Text
                  content={' ' + eventLocation}
                  fontSize={FontSizes.fontSmall2}
                  fontFamily={Fonts.sfProMedium}
                  color={Color.white}
                />
              </View>
              <Text
                content={
                  status +
                  ' ' +
                  '\u00B7' +
                  ' ' +
                  `${participants}/4` +
                  ' ' +
                  t('Labels.calendarFeed.Players')
                }
                fontSize={FontSizes.fontSmall2}
                fontFamily={Fonts.sfProMedium}
                color={Color.white}
                style={styles.privateText}
              />
            </View>
            <TouchableOpacity activeOpacity={0.7} onPress={onPressShare}>
              <EventShareIcon />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CalendarEventCard;
