import { GameEventProps } from '../../types/common';

export type CalendarViewTypeProps = 'month' | 'week';

export interface CalendarHeadingProps {
  onPressNext: () => void;
  onPressPrevious: () => void;
  monthAndWeekText: string;
  disabledPrevious?: boolean;
  disabledNext?: boolean;
}
export interface CalendarDateProps {
  dateEvents: GameEventProps[];
  date: string;
  eventCount?: number;
}
