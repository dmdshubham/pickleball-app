import { CrossIcon, PlusYellow } from '@assets/images';
import Button from '@components/Button';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { commonStyles } from '@styles/globalStyles';
import { TouchableOpacity, View } from 'react-native';
import { createStyles, styles } from './styles';
import { ItemProps, RenderAvailabilityItemProps } from './types';
import { convertSingleTimeTo12HourFormat } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import TrashIcon from '@assets/images/trashIcon';
import moment from 'moment';
import Card from '@components/Card';

const RenderAvailability = (
  item: ItemProps,
  handleAvailability: RenderAvailabilityItemProps['handleAvailability'],
  handleRemove: HandleRemoveProps['handleRemove'],
  index: string,
  availableDay,
  setSelectTimeVisible,
  setIsStartTime,
  setIsEndTime,
  startTimeValue,
  endTimeValue,
  setAvailableDay,
  setStartTimeValue,
  setEndTimeValue,
) => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  return (
    <View key={index} style={[globalStyles.marginTop16]}>
      <Card
        cardStyle={{
          width: Percentages.hundred,
          borderColor: Color.raisinCharcoal,
          borderRadius: Spacing.medium2,
          borderWidth: Spacing.xSmall1,
          paddingHorizontal: Spacing.medium2,
          paddingVertical: Spacing.xxSmall,
          backgroundColor: Color.chineseBlack,
        }}>
        <View style={styles.container2}>
          <Text
            content={item?.day}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            color={theme.colors.text}
          />

          <Button
            title={'Labels.availability.Add_Availability'}
            role={ButtonRole.transparentContainerYellow}
            color={theme.colors.text}
            sideImageComponent={<PlusYellow />}
            onPress={() => handleAvailability(item?.day)}
            style={{ borderWidth: CountInt.count0 }}
            titleStyle={styles.titleStyle}
          />
        </View>
        {item?.availableTimes?.length > 0 && (
          <View style={styles.selectTimeStyle} />
        )}
        {item?.availableTimes?.length > CountInt.count0
          ? item.availableTimes.map((time: { time: string }) => (
              <View style={styles.container1}>
                <View style={styles.row1}>
                  <View style={styles.column}>
                    <Text
                      style={styles.label}
                      content={'Labels.setStatus.StartTime'}
                    />
                    <View style={styles.selectBox}>
                      <Text
                        style={styles.selectText}
                        content={convertSingleTimeTo12HourFormat(
                          time?.time_from,
                        )}
                      />
                    </View>
                  </View>

                  <View style={styles.column}>
                    <Text
                      style={styles.label}
                      content={'Labels.setStatus.EndTime'}
                    />
                    <View style={styles.selectBox}>
                      <Text
                        style={styles.selectText}
                        content={convertSingleTimeTo12HourFormat(time?.time_to)}
                      />
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={() => handleRemove(time?.id)}
                    style={styles.deleteButton}>
                    <TrashIcon />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          : null}

        {availableDay === item?.day ? (
          <View style={styles.container1}>
            <View style={styles.row1}>
              <View style={styles.column}>
                <Text
                  style={styles.label}
                  content={'Labels.setStatus.StartTime'}
                />
                <TouchableOpacity
                  onPress={() => {
                    setSelectTimeVisible(true);
                    setIsStartTime(true);
                    setIsEndTime(false);
                  }}
                  style={styles.selectBox}>
                  <Text
                    style={styles.selectText}
                    content={
                      startTimeValue
                        ? moment(startTimeValue).format(DateFormat.HH_MM_A)
                        : 'Labels.setStatus.Select'
                    }
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.column}>
                <Text
                  style={styles.label}
                  content={'Labels.setStatus.EndTime'}
                />
                <TouchableOpacity
                  onPress={() => {
                    setSelectTimeVisible(true);
                    setIsStartTime(false);
                    setIsEndTime(true);
                  }}
                  style={styles.selectBox}>
                  <Text
                    style={styles.selectText}
                    content={
                      endTimeValue
                        ? moment(endTimeValue).format(DateFormat.HH_MM_A)
                        : 'Labels.setStatus.Select'
                    }
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                onPress={() => {
                  setAvailableDay('');
                  setStartTimeValue(null);
                  setEndTimeValue(null);
                }}
                style={styles.deleteButton}>
                <TrashIcon />
              </TouchableOpacity>
            </View>
          </View>
        ) : null}
      </Card>
    </View>
  );
};

export default RenderAvailability;
