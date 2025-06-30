import React, { useEffect, useState, useCallback, memo } from 'react';
import { InteractionManager, View } from 'react-native';
import ModalView from '@components/ModalView';
import Slider from '@components/Slider';
import Text from '../../components/Text';
import { Labels } from '@constants/labels';
import { AgeFilterValue, RatingsFilterValue, SliderValues } from '@enums/ENUM';
import { GameFiltersProps } from '@apis/Types';
import globalStyles from '@styles/globalStyles';
import { TimeInSeconds } from '../../constants/common';
import { styles } from './styles';
import { ScrollView } from 'react-native-gesture-handler';
import AccordionSection from '@components/AccordionSection';
import {
  filterGameDuprOptions,
  filterGameTypeOptions,
} from '../../data/DummyDataList';
import MultiSliderComponent from '@components/MultiSlider';
import FilterHeader from './FilterHeader';
import { usePaywall } from '@hooks/usePaywall';
import { PAYWALL_OFFERINGS } from '@constants/common';
import { useGameFilters } from '@redux/hooks/useGameFilters';
import DynamicRadioButton from '@components/RadioButton';

const GameFilters = ({ handleClose }: GameFiltersProps) => {
  const [resetRating, setResetRating] = useState<number | undefined>();
  const { triggerPaywall } = usePaywall();

  const {
    selectedGameTypes,
    updateSelectedGameTypes,
    ageRange,
    updateAgeRange,
    ratingRange,
    updateRatingRange,
    duprCountMatchesValue,
    updateDuprCountMatchesValue,
    sliderValue,
    updateSliderValue,
    clearAllFilters,
  } = useGameFilters();

  useEffect(() => {
    const timer = setTimeout(
      () => setResetRating(undefined),
      TimeInSeconds.TIME_1000,
    );
    return () => clearTimeout(timer);
  }, [resetRating]);

  const clearSelections = () => {
    clearAllFilters();
  };

  const handleSelectedGameTypes = useCallback(gameId => {
    updateSelectedGameTypes(gameId);
  }, []);

  const handleSliderChange = async (value: number) => {
    if (value > SliderValues.PAYWALL_VALUE) {
      InteractionManager.runAfterInteractions(() => {
        triggerPaywall({
          offeringKey: PAYWALL_OFFERINGS.SEARCH_DISTANCE,
          onAlreadySubscribed: () => {
            updateSliderValue(value);
          },
        });
      });
    } else {
      updateSliderValue(value);
    }
  };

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
                min={SliderValues.MIN}
                max={SliderValues.MAX}
                sliderValue={sliderValue}
                onValueChange={handleSliderChange}
                initialValue={sliderValue}
                step={SliderValues.STEP}
              />
            </View>
            <MultiSliderComponent
              multisliderTitle={'Labels.onboarding.Age'}
              min={AgeFilterValue.MIN}
              max={AgeFilterValue.MAX}
              onValueChange={updateAgeRange}
              defaultValue={
                ageRange?.length
                  ? ageRange
                  : [AgeFilterValue.MIN, AgeFilterValue.MAX]
              }
            />
            <MultiSliderComponent
              multisliderTitle={'Labels.setStatus.RatingLevel'}
              min={RatingsFilterValue.MIN}
              max={RatingsFilterValue.MAX}
              stepValue={RatingsFilterValue.STEP}
              onValueChange={updateRatingRange}
              showDecimal={true}
              defaultValue={
                ratingRange?.length
                  ? ratingRange
                  : [RatingsFilterValue.MIN, RatingsFilterValue.MAX]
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
            <View style={styles.inputContainerStyle}>
              <Text
                content={'Labels.scramble.duprCountMatch'}
                style={styles.sectionBlockTitleText}
              />
              <DynamicRadioButton
                isRow={true}
                data={filterGameDuprOptions}
                selected={{ type: duprCountMatchesValue }}
                onSelectionChange={item => updateDuprCountMatchesValue(item.id)}
                style={styles.skillContainer}
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </ModalView>
  );
};

export default memo(GameFilters);
