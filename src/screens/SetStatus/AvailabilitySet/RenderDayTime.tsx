import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { convertTo12HourFormat, getShortDay } from '@utils/commonUtils';

export const RenderDayTime = (item: { day: string; timeSlot: boolean }) => {
  const time = convertTo12HourFormat(
    `${item?.dayTime?.time_from} - ${item?.dayTime?.time_to}`,
  );
  return (
    <Text
      content={`.  ${getShortDay(item?.dayTime?.dow)} ${time}`}
      style={[
        globalStyles.secondaryText,
        globalStyles.marfinLeft8,
        globalStyles.marginTop4,
      ]}
    />
  );
};
