import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Flex,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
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
import SetStatusToggle from '@components/SetStatusToggle';
import globalStyles from '@styles/globalStyles';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';

const SetStatusAvailable = ({
  onSelectCourts,
  onSelectTimes,
  onSave,
  setVisibility,
  visibility,
}: SetStatusCallbackProps) => {
  const [currentStep, setCurrentStep] = useState(CourtAndTimeListType.COURTS);
  const [selectedCourts, setSelectedCourts] = useState<Court[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<TimeSlot[]>([]);
  const [saveDisabled, setSaveDisabled] = useState<boolean>(false);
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
    onSave(selectedCourts, selectedTimes);
  };

  const onBackPress = () => {
    if (currentStep === CourtAndTimeListType.TIMES) {
      setCurrentStep(CourtAndTimeListType.COURTS);
    } else {
      goBack();
    }
  };

  return (
    <KeyboardAvoidView
      styles={globalStyles.flex1}
      iosSpacing={Spacing.spacing100}>
      <>
        <View style={globalStyles.marginTop16} />
        <SetStatusToggle
          setVisibility={setVisibility}
          visibility={visibility}
        />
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
              <View style={styles.viewContainer} />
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
            nextTitle={Buttons.SAVE}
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
    </KeyboardAvoidView>
  );
};

export default SetStatusAvailable;
