import { DateFormat, DAYS_OF_WEEK } from '@constants/common';
import { LANGUAGE_CODE } from '@constants/languageCode';
import moment from 'moment';

export const getDaysOfWeek = () => {
  const today = moment();
  const startDate = today.clone().subtract(2, DateFormat.days);
  const endDate = startDate.clone().add(6, DateFormat.days);

  return Array.from({ length: 7 }, (_, i) => {
    const currentDay = startDate.clone().add(i, DateFormat.days);
    return {
      day: DAYS_OF_WEEK[currentDay.day()],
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
