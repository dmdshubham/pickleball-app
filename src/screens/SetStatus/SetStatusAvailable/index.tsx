import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import Text from '@components/Text';
import { ButtonRole, Color, Fonts, FontSizes } from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import { styles } from './styles';
import SelectTimeView from '../SelectTimeView';
import {
  SetStatusCallbackProps,
  TimeSlot,
  Court,
} from '../SelectCourtsTimeView/Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack } from '@utils/navUtils';
import { CourtAndTimeListType } from '@enums/ENUM';
import AddCourt from '../NewAddCourt';
import ToggleButton from '@components/Button/ToggleButton';
import ToggleSwitch from '@components/ToggleSwitch';
import SetStatusToggle from '@components/SetStatusToggle';
import globalStyles from '@styles/globalStyles';

const SetStatusAvailable = ({
  onSelectCourts,
  onSelectTimes,
  onSave,
}: SetStatusCallbackProps) => {
  const [currentStep, setCurrentStep] = useState(CourtAndTimeListType.COURTS);
  const [selectedCourts, setSelectedCourts] = useState<Court[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<TimeSlot[]>([]);
  const [saveDisabled, setSaveDisabled] = useState<boolean>(true);
  const [flatListData, setFlatListData] = useState<number[]>([1]);

  useEffect(() => {
    if (currentStep === CourtAndTimeListType.COURTS) {
      setSaveDisabled(selectedCourts.length === 0);
    }
  }, [currentStep, selectedCourts, selectedTimes]);

  const handleSaveCourts = (courts: Court[]) => {
    setSelectedCourts(courts);
    onSelectCourts(courts);
  };

  const handleSaveTimes = (times: TimeSlot[]) => {
    setSelectedTimes(times);
    onSelectTimes(times);
  };

  const onNextPress = () => {
    if (currentStep === CourtAndTimeListType.COURTS) {
      setCurrentStep(CourtAndTimeListType.TIMES);
    } else {
      onSave(selectedCourts, selectedTimes);
    }
  };

  const onBackPress = () => {
    if (currentStep === CourtAndTimeListType.TIMES) {
      setCurrentStep(CourtAndTimeListType.COURTS);
    } else {
      goBack();
    }
  };

  return (
    <>
      <View style={globalStyles.marginTop16} />
      <SetStatusToggle />
      <FlatList
        data={flatListData}
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.bottom80}
        keyExtractor={(item, index) => index.toString()}
        renderItem={() => (
          <>
            <Text
              content={Labels.setStatus.Let_Others_Know}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.setLoc}
              color={Color.lightGrey}
            />
            {/* {currentStep === CourtAndTimeListType.TIMES && ( */}
            <SelectTimeView
              onTimeSelect={handleSaveTimes}
              selectedTimes={selectedTimes}
            />
            <View
              style={{
                marginTop: 24,
                width: '100%',
                height: 1,
                backgroundColor: Color.aquaMarine1,
              }}
            />
            {/* )} */}
            {currentStep === CourtAndTimeListType.COURTS && (
              <AddCourt onSaveCourts={handleSaveCourts} />
            )}
          </>
        )}
      />
      <View style={styles.bottomSpace}>
        <OnboardingFooter
          isNextDisable={saveDisabled}
          nextTitle={
            currentStep === CourtAndTimeListType.COURTS
              ? Buttons.NEXT
              : Buttons.SAVE
          }
          backTitle={
            currentStep === CourtAndTimeListType.COURTS
              ? Buttons.CANCEL
              : Buttons.BACK
          }
          onBackPress={() => onBackPress()}
          onNextPress={() => onNextPress()}
          role={saveDisabled ? ButtonRole.default : ButtonRole.primary}
        />
      </View>
    </>
  );
};

export default SetStatusAvailable;
