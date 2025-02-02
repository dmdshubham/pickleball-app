import { CountInt, DateFormat, Length } from '@constants/common';
import moment from 'moment-timezone';

export const getDaysOfWeek = () => {
  const today = moment().tz(moment.tz.guess()).startOf(DateFormat.day);
  
  const startDate = today.clone().subtract(CountInt.count2, DateFormat.days);
  
  return Array.from({ length: Length.length7 + CountInt.count2 }, (_, i) => {
    const currentDay = startDate.clone().add(i, DateFormat.days);
    return {
      day: currentDay.format(DateFormat.ddd).toUpperCase(),
      date: currentDay.format(DateFormat.YYYY_MM_DD),
    };
  });
};

export const formatDate = (dateString: string) => {
  const date = moment.tz(dateString, DateFormat.YYYY_MM_DD, moment.tz.guess());
  return date.format(DateFormat.dddd_DD_MMM);
};

