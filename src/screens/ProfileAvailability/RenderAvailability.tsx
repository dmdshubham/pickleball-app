import { CrossIcon, PlusYellow } from '@assets/images';
import Button from '@components/Button';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Percentages,
} from '@constants/common';
import { Labels } from '@constants/labels';
import globalStyles, { commonStyles } from '@styles/globalStyles';
import { TouchableOpacity, View } from 'react-native';
import { createStyles, styles } from './styles';
import { ItemProps, RenderAvailabilityItemProps } from './types';
import { convertTo12HourFormat } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';

const RenderAvailability = (
  item: ItemProps,
  handleAvailability: RenderAvailabilityItemProps['handleAvailability'],
  handleRemove: HandleRemoveProps['handleRemove'],
  index: string,
) => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);
  return (
    <View key={index} style={globalStyles.marginTop16}>
      <Text
        content={item?.day}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium5}
        style={globalStyles.marginBottom8}
        color={theme.colors.text}
      />
      {item.availableTimes.length > 0
        ? item.availableTimes.map(
            (time: { time: string }, innderIndex: string) => (
              <View key={innderIndex} style={styles.availabileTimeView}>
                <Text
                  content={convertTo12HourFormat(
                    `${time.time_from} - ${time.time_to}`,
                  )}
                  style={globalStyles.header2}
                />
                <TouchableOpacity
                  key={innderIndex}
                  style={styles.crossIcon}
                  onPress={() => handleRemove(time.id)}>
                  <CrossIcon color={theme.colors.text} />
                </TouchableOpacity>
              </View>
            ),
          )
        : null}
      <Button
        width={Percentages.hundred}
        title={'Labels.availability.Add_Availability'}
        role={ButtonRole.transparentContainerYellow}
        color={theme.colors.text}
        sideImageComponent={<PlusYellow />}
        onPress={() => handleAvailability(item?.day)}
      />
    </View>
  );
};

export default RenderAvailability;
