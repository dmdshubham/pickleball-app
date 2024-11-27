import Text from '@components/Text';
import { ButtonRole, Fonts, FontSizes } from '@constants/common';
import { FlatList, ScrollView, View } from 'react-native';
import { Buttons, Labels } from '@constants/labels';
import { styles } from './styles';
import SelectCourtsView from '../SelectCourtsView';
import SelectTimeView from '../SelectTimeView';
import { SetStatusCallbackProps } from '../SelectCourtsTimeView/Types/types';
import AddCourt from '../AddCourt';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack } from '@utils/navUtils';
import { useEffect, useState } from 'react';

const SetStatusAvailable = ({
  onSelectCourts,
  onTimeSelect,
  onSaveCourts,
  addedCourts,
  onSelectTimes,
  onSave,
}: SetStatusCallbackProps) => {
  const [currentStep, setCurrentStep] = useState('courts');
  const [selectedCourts, setSelectedCourts] = useState([]);
  const [selectedTimes, setSelectedTimes] = useState([]);
  const [saveDisabled, setSaveDisabled] = useState(false);

  const handleOnSaveCourts = courts => {
    setSelectedCourts(courts);
  };

  const handleTimeSelection = times => {
    setSelectedTimes(times);
  };

  useEffect(() => {
    currentStep === 'courts' && selectedCourts?.length === 0
      ? setSaveDisabled(true)
      : setSaveDisabled(false);
  }, [selectedCourts]);

  useEffect(() => {
    currentStep === 'times' && selectedTimes?.length === 0
      ? setSaveDisabled(true)
      : setSaveDisabled(false);
  }, [selectedTimes]);

  return (
    <>
      <FlatList
        data={[1]}
        style={styles.container}
        contentContainerStyle={styles.bottom80}
        renderItem={() => {
          return (
            <>
              <Text
                content={Labels.setStatus.Let_Others_Know}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium1}
                style={styles.setLoc}
              />
              {/* <SelectCourtsView
        onSelectCourts={onSelectCourts}
        onSaveCourts={onSaveCourts}
        addedCourts={addedCourts}
      /> */}
              {currentStep === 'courts' && (
                <AddCourt
                  onSaveCourts={onSelectCourts}
                  selectedCourts={selectedCourts}
                />
              )}
              {currentStep === 'times' && (
                <SelectTimeView
                  onTimeSelect={onSelectTimes}
                  selectedTimes={selectedTimes}
                />
              )}
            </>
          );
        }}
      />
      <View style={styles.bottomSpace}>
        <OnboardingFooter
          isNextDisable={saveDisabled}
          nextTitle={currentStep === 'courts' ? Buttons.NEXT : Buttons.SAVE}
          onBackPress={() => {
            if (currentStep === 'times') {
              setCurrentStep('courts');
            } else {
              goBack();
            }
          }}
          onNextPress={() => {
            if (currentStep === 'courts') {
              setCurrentStep('times');
            } else {
              onSave(selectedCourts, selectedTimes);
            }
          }}
          role={saveDisabled ? ButtonRole.default : ButtonRole.primary}
        />
      </View>
    </>
  );
};

export default SetStatusAvailable;
