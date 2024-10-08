import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';

export const RenderDayTime = (item: { day: string; timeSlot: boolean }) => {
  return (
    <Text
      content={`.  ${item?.dayTime?.dow} ${item.timeSlot}`}
      style={[
        globalStyles.secondaryText,
        globalStyles.marfinLeft8,
        globalStyles.marginTop4,
      ]}
    />
  );
};
