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
import { hoursData, minutesData } from '../../../data/DummyDataList';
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

const GameTierEdit = () => {
  const route = useRoute();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const dispatch = useDispatch();
  const [selectedHour, setSelectedHour] = useState();
  const [selectedMinute, setSelectedMinute] = useState();
  const { loading, timeInviteData } = useSelector(
    (state: RootState) => state?.reducer?.addTimeInviteSlice,
  );
  const { heading = Labels.common.tier1, tierId = '' } = route.params as {
    heading: string;
  };

  const handleContinue = () => {
    if (!selectedHour || !selectedMinute) {
      return;
    }
    const hour = parseInt(selectedHour, CountInt.count10);
    const minute = parseInt(selectedMinute, CountInt.count10);
    const totalSeconds = hour * 3600 + minute * 60;
    const tier = parseInt(heading.replace(/\D/g, ''), 10);
    const params = {
      tier_id: tier,
      invitation_window: totalSeconds,
    };
    dispatch(AddTimeInvite(params));
  };

  useEffect(() => {
    console.log(timeInviteData);
    if (timeInviteData?.success) {
      dispatch(resettierListSliceData());
      goBack();
    }
  }, [timeInviteData]);

  return (
    <CommonSafeAreaView style={styles.safeAreaStyles}>
      {/* TODO:  SOME TEXT AND VALUES ARE STATIC AS OF NOW BECAUSE API IS NOT PREPARED WILL CHANGE ONCE WE HAVE THE RESPONSE FROM API*/}
      <Header
        title="Buttons.BACK"
        goBack={goBack}
        rightElement={
          <PencilCircleIcon
            rectFill={theme.colors.primary}
            pathStroke={theme.colors.background}
          />
        }
      />
      <ActivityIndicatorComponent visible={loading} />
      <ScrollView>
        <View style={styles.parentContainerStyle}>
          <Text
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            content="Sat, Nov 15"
            style={styles.eventNametext}
          />
          <Text
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            content={heading}
            style={[styles.eventNametext, styles.marginBottomSmall]}
          />
          <View style={styles.gameInfoView}>
            <BlueInfoIcon />
            <Text
              content={'Labels.scramble.editTierInfo'}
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
                data={hoursData}
                value={selectedHour}
                setValue={setSelectedHour}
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
                data={minutesData}
                value={selectedMinute}
                setValue={setSelectedMinute}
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
          onPress={() => handleContinue()}
          role={ButtonRole.primary}
          disabled={!selectedHour || !selectedMinute}
          title="Buttons.SAVE"
          titleStyle={styles.buttonText}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default GameTierEdit;
