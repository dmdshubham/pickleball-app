import { CountInt, DateFormat, Length } from '@constants/common';
import { LANGUAGE_CODE } from '@constants/languageCode';
import { Times } from '@enums/ENUM';
import moment from 'moment';

export const getDaysOfWeek = () => {
  const today = moment().tz(Times.UTC).startOf(DateFormat.day);
  const startDate = today.clone().subtract(CountInt.count2, DateFormat.days);
  const endDate = startDate.clone().add(CountInt.count6, DateFormat.days);

  return Array.from({ length: Length.length7 }, (_, i) => {
    const currentDay = startDate.clone().add(i, DateFormat.days);
    return {
      day:  currentDay.format(DateFormat.ddd).toUpperCase(),
      date: currentDay.format(DateFormat.YYYY_MM_DD),
    };
  });
};

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const weekday = date.toLocaleDateString(LANGUAGE_CODE.EN_US, { weekday: 'long' });
  const day = date.toLocaleDateString(LANGUAGE_CODE.EN_US, { day: '2-digit' });
  const month = date.toLocaleDateString(LANGUAGE_CODE.EN_US, { month: 'short' });
  
  return `${weekday}, ${day} ${month}`;
};
