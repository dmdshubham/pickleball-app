import React, { useCallback, useState } from 'react';
/* eslint-disable radix */
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native';
import Wheel, { WheelStyleProps } from './Wheel';
import { styles } from './styles';
import { TimeType, Times } from '@enums/ENUM';
import { createNumberList } from '@utils/commonUtils';
import { Dimension } from '@constants/common';
import Text from '@components/Text';

const MILLISECONDS_PER_MINUTE = 60 * 1000;
const MILLISECONDS_PER_HOUR = MILLISECONDS_PER_MINUTE * 60;
const MILLISECONDS_PER_DAY = MILLISECONDS_PER_HOUR * 24;

const DEFAULT_TYPE_TYPES = [TimeType.hours12, ':', TimeType.min, TimeType.ampm];

const TWENTY_FOUR_LIST = createNumberList(24);
const TWELVE_LIST = new Array(12)
  .fill(0)
  .map((_, index) => (index + 1 < 10 ? `0${index + 1}` : `${index + 1}`));
const SIXTY_LIST = createNumberList(60);

interface Props {
  value?: number | null;
  onChange: (value: number) => void;
  containerStyle?: StyleProp<ViewStyle>;
  onScroll?: (scrollState: boolean) => void;
  textStyle?: TextStyle;
  wheelProps?: WheelStyleProps;
  timeFormat?: (string | TimeType)[];
}

export default function TimePicker({
  value,
  onChange,
  onScroll,
  containerStyle,
  textStyle,
  wheelProps = {},
  timeFormat = DEFAULT_TYPE_TYPES,
}: Props): React.ReactElement {
  const [current, setCurrent] = useState(
    (value ?? Date.now()) % MILLISECONDS_PER_DAY,
  );
  const [hour, setHour] = useState(Math.floor(current / MILLISECONDS_PER_HOUR));
  const [minute, setMinute] = useState(
    Math.floor(current / MILLISECONDS_PER_MINUTE) % 60,
  );
  const [second, setSecond] = useState(Math.floor(current / 1000) % 60);

  const changeTimeValue = useCallback(
    (type: Times.HOUR | Times.MINUTE | Times.SECOND, newValue: number) => {
      let newHour = hour;
      let newMinute = minute;
      let newSecond = second;
      switch (type) {
        case Times.HOUR:
          setHour(newValue);
          newHour = newValue;
          break;
        case Times.MINUTE:
          setMinute(newValue);
          newMinute = newValue;
          break;
        case Times.SECOND:
          setSecond(newValue);
          newSecond = newValue;
          break;
      }
      const newCurrent =
        newHour * MILLISECONDS_PER_HOUR +
        newMinute * MILLISECONDS_PER_MINUTE +
        newSecond * 1000;
      setCurrent(newCurrent);
      onChange && onChange(newCurrent);
    },
    [hour, minute, onChange, second],
  );
  const renderTimeView = timeType => {
    switch (timeType) {
      case TimeType.ampm:
        return (
          <Wheel
            key={TimeType.ampm}
            value={hour >= 12 ? Times.PM : Times.AM}
            values={[Times.AM, Times.PM]}
            setValue={newValue => {
              changeTimeValue(
                Times.HOUR,
                (hour % 12) + (newValue === Times.PM ? 12 : 0),
              );
            }}
            onScroll={onScroll}
            textStyle={textStyle}
            {...wheelProps}
            wheelHeight={Dimension.dimension125}
          />
        );

      case TimeType.hours24:
      case TimeType.hours12:
        const use24HourSystem = timeType === TimeType.hours24;
        let displayHour = use24HourSystem ? hour : hour % 12;
        if (!use24HourSystem && displayHour === 0) {
          displayHour = 12;
        }
        const displayHourValue =
          displayHour < 10 ? `0${displayHour}` : `${displayHour}`;
        return (
          <Wheel
            key={Times.HOUR}
            value={displayHourValue}
            values={use24HourSystem ? TWENTY_FOUR_LIST : TWELVE_LIST}
            setValue={newValue => {
              changeTimeValue(
                Times.HOUR,
                (parseInt(newValue) % 12) + (hour >= 12 ? 12 : 0),
              );
            }}
            onScroll={onScroll}
            textStyle={textStyle}
            {...wheelProps}
            wheelHeight={Dimension.dimension125}
          />
        );
      case TimeType.min:
        return (
          <Wheel
            key={'min'}
            value={minute < 10 ? `0${minute}` : `${minute}`}
            values={SIXTY_LIST}
            setValue={newValue =>
              changeTimeValue(Times.MINUTE, parseInt(newValue))
            }
            onScroll={onScroll}
            textStyle={textStyle}
            {...wheelProps}
            wheelHeight={Dimension.dimension125}
          />
        );
      default:
        return <Text content={timeType} style={textStyle} />;
    }
  };
  return (
    <View style={[styles.container, containerStyle]}>
      {timeFormat.map(timeType => renderTimeView(timeType))}
    </View>
  );
}
