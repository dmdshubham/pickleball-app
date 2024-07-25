import React from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import OnboardingFooter from '../../../../../components/Footer/Onboarding';
import { Labels } from '../../../../../constants/labels';
import { styles } from './styles';
import ProgressView from '../../components/ProgressView';
import StepHeader from '../../components/StepHeader';
import { useNavigation } from '@react-navigation/native';
import RenderAvailability from './RenderAvailability';
import { Days } from '@enums/ENUM';
import { Steps } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import DropdownList from '../../../../../components/DropdownList';
import TimeZoneList from  '../../../../../data/timezoneList.json'
const StepEight = () => {
  const navigation = useNavigation();
  const timeZoneList = TimeZoneList;

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <ProgressView step={Steps.Step4} totalSteps={Steps.Step8} />
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <StepHeader heading={Labels.availability.Availability_Header} subHeading={Labels.availability.Availability_Description} />
        <Text content={Labels.availability.Time_Zone} style={[globalStyles.header2, styles.marginTop24]} />
        <DropdownList dataList={timeZoneList} firstItem={timeZoneList[3]['label']} />
        {Days.map(title => RenderAvailability(title)) }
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

export default StepEight;
