import { DAYS_OF_WEEK } from '@constants/common';
import { LANGUAGE_CODE } from '@constants/languageCode';

export const getDaysOfWeek = () => {
  const today = new Date();
  const daysOfWeek = DAYS_OF_WEEK;
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  return Array.from({ length: 7 }, (_, i) => {
    const currentDay = new Date(startOfWeek);
    currentDay.setDate(startOfWeek.getDate() + i);
    return {
      day: daysOfWeek[currentDay.getDay()],
      date: currentDay.toISOString().split('T')[0],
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
