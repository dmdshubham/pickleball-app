import { ScrollView, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import Text from '@components/Text';
import {
  ButtonRole,
  CountInt,
  CountString,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
} from '@constants/common';
import Button from '@components/Button';
import { t } from 'i18next';
import { useRoute } from '@react-navigation/native';
import { Labels } from '@constants/labels';
import CustomeDropDown from '@components/CustomeDropDown';
import { threeDayHoursDropdown, minutesData, zeroMinutesData } from '../../../data/DummyDataList';
import { useEffect, useState } from 'react';
import BlueInfoIcon from '@assets/images/blueInfoIcon';
import { PencilCircleIcon } from '@assets/images';
import { useDispatch, useSelector } from 'react-redux';
import { addTimeInviteApi } from '@apis/Services/tiersService';
import {
  AddTimeInvite,
  resettierListSliceData,
} from './reducers/AddTimeInviteSlice';
import { RootState } from '@redux/store';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { convertSeconds } from '@utils/commonUtils';

const GameTierEdit = () => {
  const route = useRoute();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const dispatch = useDispatch();
  const [selectedHour, setSelectedHour] = useState<string>();
  const [selectedMinute, setSelectedMinute] = useState<string>();
  const { loading, timeInviteData } = useSelector(
    (state: RootState) => state?.reducer?.addTimeInviteSlice,
  );
  const {
    heading = Labels.common.tier1,
    tierId = '',
    gameId = '',
    name,
    selectedTime,
  } = route.params as {
    heading: string;
  };
  const tier = parseInt(heading.replace(/\D/g, ''), 10);

  useEffect(() => {
    const timeString = convertSeconds(selectedTime);

    const hoursMatch = timeString.match(/(\d+)\s*hours?/i);
    const minutesMatch = timeString.match(/(\d+)\s*minutes?/i);

    const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
    const minutes = minutesMatch ? parseInt(minutesMatch[1], 10) : 0;

    setSelectedHour(hours.toString());
    setSelectedMinute(minutes.toString());
  }, [selectedTime]);
  const disabledButton = !selectedHour || !selectedMinute || (selectedHour === CountString.count0 && selectedMinute === CountString.count0);
  
  const handleContinue = () => {
    if (!selectedHour || !selectedMinute) {
      return;
    }
    const hour = parseInt(selectedHour, CountInt.count10);
    const minute = parseInt(selectedMinute, CountInt.count10);
    const totalSeconds = hour * 3600 + minute * 60;
    const params = {
      tier_id: tier,
      invitation_window: totalSeconds,
      game_id: gameId,
    };
    dispatch(AddTimeInvite(params));
  };

  useEffect(() => {
    if (timeInviteData?.success) {
      dispatch(resettierListSliceData());
      goBack();
    }
  }, [timeInviteData]);

  const onHourChange = (hour: string) => {
    setSelectedHour(hour)
    if(hour === CountString.count72){
      setSelectedMinute(CountString.count0)
    }
  }

  const onMinuteChange = (min: string) => {
      setSelectedMinute(min)
  }

  return (
    <CommonSafeAreaView>
      {/* TODO:  SOME TEXT AND VALUES ARE STATIC AS OF NOW BECAUSE API IS NOT PREPARED WILL CHANGE ONCE WE HAVE THE RESPONSE FROM API*/}
      <Header title="Buttons.BACK" goBack={goBack} />
      <ActivityIndicatorComponent visible={loading} />
      <ScrollView>
        <View style={styles.parentContainerStyle}>
          <Text
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            content={name}
            style={styles.eventNametext}
          />
          <Text
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            content={heading}
            style={[styles.eventNametext, styles.marginBottomSmall]}
          />
          <View style={styles.gameInfoView}>
            <BlueInfoIcon color={theme.colors.scheduleTitle} />
            <Text
              content={t('Labels.scramble.editTierInfo', {tierId: tier})}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
              style={styles.infoText}
            />
          </View>
          <View style={styles.automationContainer}>
            <View style={styles.flex1}>
              <Text
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansMedium}
                content={'Labels.scramble.hours'}
                style={styles.marginBottomMedium1}
              />

              <CustomeDropDown
                data={threeDayHoursDropdown}
                value={selectedHour}
                setValue={onHourChange}
                placeholder={t('Labels.setStatus.Select')}
                dropDownStyle={[styles.boxDropdown]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.placeholderStyle}
              />
            </View>
            <View style={[styles.flex1, styles.marginLeftMedium1]}>
              <Text
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansMedium}
                content={'Labels.scramble.minutes'}
                style={styles.marginBottomMedium1}
              />
              <CustomeDropDown
                data={selectedHour === CountString.count72 ? zeroMinutesData : minutesData}
                value={selectedMinute}
                setValue={onMinuteChange}
                placeholder={t('Labels.setStatus.Select')}
                dropDownStyle={[styles.boxDropdown]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.placeholderStyle}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.bottomButtonsWrapper}>
        <Button
          activeOpacity={Opacity.opacity7}
          width={Percentages.hundred}
          onPress={handleContinue}
          role={disabledButton ? ButtonRole.default : ButtonRole.primary}
          disabled={disabledButton}
          title="Buttons.SAVE"
          titleStyle={styles.buttonText}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default GameTierEdit;
