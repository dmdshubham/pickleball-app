import React, { useEffect, useState, useCallback, memo } from 'react';
import { View } from 'react-native';
import ModalView from '@components/ModalView';
import Slider from '@components/Slider';
import Text from '../../components/Text';
import { Labels } from '@constants/labels';
import { CourtFilterSliderValues, SliderValues } from '@enums/ENUM';
import { GameFiltersProps } from '@apis/Types';
import globalStyles from '@styles/globalStyles';
import { TimeInSeconds } from '../../constants/common';
import { styles } from './styles';
import { ScrollView } from 'react-native-gesture-handler';
import AccordionSection from '@components/AccordionSection';
import { filterGameTypeOptions } from '../../data/DummyDataList';
import { useAmenities } from '@redux/hooks/useAmenities';
import { useNetlinesAndSurfaces } from '@redux/hooks/useNetlines';
import MultiSliderComponent from '@components/MultiSlider';
import ToggleOptions from '@screens/BracketBuilder/components/ToggleOption';
import FilterHeader from './FilterHeader';
const GameFilters = ({
  handleClose,
  sliderValue,
  setSliderValue,
  selectedGameTypes,
  setSelectedGameTypes,
  selectedAgeRange,
  setAgeRange,
  selectedRatingRange,
  setRatingRange,
  isDuprCountMatches,
  setIsDuprCountMatches,
}: GameFiltersProps) => {
  const [resetRating, setResetRating] = useState<number | undefined>();

  const { getAmenitiesData } = useAmenities();
  const { getCourtType, getCourtSurface } = useNetlinesAndSurfaces();
  const minimumRating = 1;
  const maximumRating = 8;
  const minimumAge = 10;
  const maximumAge = 80;
  const rangeStep = 0.5;
  useEffect(() => {
    getAmenitiesData();
    getCourtType(), getCourtSurface();
  }, []);

  useEffect(() => {
    const timer = setTimeout(
      () => setResetRating(undefined),
      TimeInSeconds.TIME_1000,
    );
    return () => clearTimeout(timer);
  }, [resetRating]);

  const clearSelections = () => {
    setSelectedGameTypes([]);
    setIsDuprCountMatches(false);
    setAgeRange([]);
    setRatingRange([]);
    setSliderValue(SliderValues.DEFAULT);
  };

  const handleSelectedGameTypes = useCallback(gameId => {
    setSelectedGameTypes(gameId);
  }, []);

  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={[globalStyles.modalView, globalStyles.fullHeightModal]}>
          <FilterHeader
            handleClose={handleClose}
            clearSelections={clearSelections}
          />
          <ScrollView style={styles.container}>
            <View style={styles.bottomTexts}>
              <Text
                content={'Labels.onboarding.Step_Six_Set_Radius'}
                style={styles.sectionBlockTitleText}
              />
              <Text
                content={`${Math.round(sliderValue)} ${Labels.onboarding.Miles}`}
                style={styles.sectionBlockTitleText}
              />
            </View>
            <View style={styles.sliderContainer}>
              <Slider
                min={CourtFilterSliderValues.MIN}
                max={CourtFilterSliderValues.MAX}
                sliderValue={sliderValue}
                onValueChange={setSliderValue}
                initialValue={CourtFilterSliderValues.DEFAULT}
              />
            </View>
            <MultiSliderComponent
              multisliderTitle={'Labels.onboarding.Age'}
              min={minimumAge}
              max={maximumAge}
              onValueChange={setAgeRange}
              defaultValue={
                selectedAgeRange?.length
                  ? selectedAgeRange
                  : [minimumAge, maximumAge]
              }
            />
            <MultiSliderComponent
              multisliderTitle={'Labels.setStatus.RatingLevel'}
              min={minimumRating}
              max={maximumRating}
              stepValue={rangeStep}
              onValueChange={setRatingRange}
              showDecimal={true}
              defaultValue={
                selectedRatingRange?.length
                  ? selectedRatingRange
                  : [minimumRating, maximumRating]
              }
            />
            <View style={styles.inputContainerStyle}>
              <AccordionSection
                title={Labels.setStatus.Game_Format}
                items={filterGameTypeOptions}
                initialCheckedItems={selectedGameTypes}
                selectedValues={handleSelectedGameTypes}
                isAlwaysExpanded={true}
                isMultiSelect={true}
              />
            </View>
            <ToggleOptions
              title="Labels.scramble.duprCountMatch"
              isToggled={isDuprCountMatches}
              onChangeToggle={setIsDuprCountMatches}
            />
          </ScrollView>
        </View>
      </View>
    </ModalView>
  );
};

export default memo(GameFilters);
