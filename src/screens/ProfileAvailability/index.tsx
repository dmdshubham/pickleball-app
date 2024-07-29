import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import OnboardingFooter from '../../components/Footer/Onboarding';
import ProgressView from '../authentication/profile/components/ProgressView';
import StepHeader from '../authentication/profile/components/StepHeader';
import RenderAvailability from './RenderAvailability';
import { Labels } from '../../constants/labels';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { Days } from '@enums/ENUM';
import { Steps } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import DropdownList from '../../components/DropdownList';
import TimeZoneList from  '../../data/timezoneList.json';
import RenderSelectTime from './RenderSelectTime';

const ProfileAvailability = () => {
  const [availableDay, setAvailableDay] = useState('');
  const [selectTimeVisible, setSelectTimeVisible] = useState(false);
  const [ days, setDays] = useState(Days);
  const navigation = useNavigation();

  const timeZoneList = TimeZoneList;
  
  const handleBackPress = () => setSelectTimeVisible(false);

  const saveAvailableTime = (timeDuration: string) => {
    const updatedDays = days.map(day =>
      day.day === availableDay ? { ...day, availableTimes: [...day.availableTimes, { time: timeDuration }] } : day
    );
    setDays(updatedDays);
    setSelectTimeVisible(false);
  };

  const handleAvailability = (availableDay: string) => {
    setAvailableDay(availableDay);
    setSelectTimeVisible(true);
  };

  const handleRemove = (day: string, timeIndex: number) => {
    const updatedDays = days.map(d => {
      if (d.day === day) {
        const updatedTimes = d.availableTimes.filter((_, index) => index !== timeIndex);
        return { ...d, availableTimes: updatedTimes };
      }
      return d;
    });
    setDays(updatedDays);
  };

  return (
    <View style={[styles.container]}>
      <SafeAreaView />
      <ProgressView step={Steps.Step4} totalSteps={Steps.Step8} />
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        { selectTimeVisible ?
          <RenderSelectTime
            handleBackPress={handleBackPress}
            saveAvailableTime={saveAvailableTime}
          />
          :
          null }
        <StepHeader
          heading={Labels.availability.Availability_Header}
          subHeading={Labels.availability.Availability_Description}
        />
        <Text
          content={Labels.availability.Time_Zone}
          style={[globalStyles.header2, styles.marginTop24]}
        />
        <DropdownList
          dataList={timeZoneList}
          firstItem={timeZoneList[3]['label']}
        />
        {days.map(item => RenderAvailability(item, handleAvailability, handleRemove)) }
      </ScrollView>
      <View style={globalStyles.footer}>
        <OnboardingFooter
          onBackPress={() => { navigation.goBack(); }}
          onNextPress={() => { }}
        />
      </View>
    </View>
  );
};

export default ProfileAvailability;
