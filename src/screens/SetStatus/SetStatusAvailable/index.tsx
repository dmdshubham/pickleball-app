import React, { useState } from 'react';
import { FlatList, View, KeyboardAvoidingView, Platform } from 'react-native';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import { createStyles, styles } from './styles';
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
import { isiOS } from '@constants/platform';
import { useTheme } from '@styles/theme/ThemeProvider';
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
  const [flatListData, setFlatListData] = useState<number[]>([1]);
  const { theme } = useTheme();
  const styles = createStyles(theme);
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
    <>
      <View style={globalStyles.marginTop16} />
      <View
        style={{
          backgroundColor: Color.whiteSmoke,
          padding: Spacing.medium2,
          borderRadius: Spacing.medium2,
        }}>
        <SetStatusToggle
          setVisibility={setVisibility}
          visibility={visibility}
        />
      </View>
      <KeyboardAvoidingView
        style={globalStyles.flex1}
        behavior={isiOS ? 'padding' : 'height'}
        keyboardVerticalOffset={isiOS ? Height.height100 : Height.height0}>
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
                fontFamily={Fonts.interRegular}
                fontSize={FontSizes.fontSmall4}
                style={styles.setLoc}
                color={theme.dark ? Color.lightGrey : Color.greyDim}
              />
              <SelectTimeView
                onTimeSelect={handleSaveTimes}
                selectedTimes={selectedTimes}
              />
              {currentStep === CourtAndTimeListType.COURTS && (
                <AddCourt
                  onSaveCourts={handleSaveCourts}
                  searchPlaceholder={'Placeholders.SEARCH_PLACEHOLDER'}
                />
              )}
            </>
          )}
        />
      </KeyboardAvoidingView>
      <View style={styles.bottomSpace}>
        <OnboardingFooter
          nextTitle={Buttons.SAVE}
          backTitle={
            currentStep === CourtAndTimeListType.COURTS
              ? Buttons.CANCEL
              : Buttons.BACK
          }
          onBackPress={() => onBackPress()}
          onNextPress={() => onNextPress()}
          role={ButtonRole.primary}
        />
      </View>
    </>
  );
};

export default SetStatusAvailable;
