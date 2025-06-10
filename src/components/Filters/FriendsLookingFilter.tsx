import React, { useCallback, memo } from 'react';
import { View } from 'react-native';
import ModalView from '@components/ModalView';
import Slider from '@components/Slider';
import Text from '../../components/Text';
import { Labels } from '@constants/labels';
import { AgeFilterValue, RatingsFilterValue, SliderValues } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import { ScrollView } from 'react-native-gesture-handler';
import AccordionSection from '@components/AccordionSection';
import { GenderOptions } from '../../data/DummyDataList';
import MultiSliderComponent from '@components/MultiSlider';
import { FriendsFiltersProps } from './types';
import FilterHeader from './FilterHeader';
import { usePaywall } from '@hooks/usePaywall';
import { PAYWALL_OFFERINGS } from '@constants/common';
import { useFriendsLookingFilters } from '@redux/hooks/useFriendsLookingFilters';

const FriendsLookingFilter = ({ handleClose }: FriendsFiltersProps) => {
  const { triggerPaywall } = usePaywall();
  const {
    sliderValue,
    updateSliderValue,
    selectedGender,
    updateSelectedGender,
    ageRange,
    updateAgeRange,
    ratingRange,
    updateRatingRange,
    clearAllFilters,
  } = useFriendsLookingFilters();

  const clearSelections = () => {
    clearAllFilters();
  };

  const handleSelectedGender = useCallback(item => {
    updateSelectedGender(item);
  }, []);

  const handleSliderChange = async (value: number) => {
    if (value > SliderValues.PAYWALL_VALUE) {
      triggerPaywall({
        offeringKey: PAYWALL_OFFERINGS.SEARCH_DISTANCE,
        onAlreadySubscribed: () => {
          updateSliderValue(value);
        },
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
                initialValue={SliderValues.DEFAULT}
                step={SliderValues.STEP}
              />
            </View>
            <View style={styles.inputContainerStyle}>
              <AccordionSection
                title={Labels.myAccount.gender}
                items={GenderOptions}
                initialCheckedItems={selectedGender}
                selectedValues={handleSelectedGender}
                isAlwaysExpanded={true}
                isMultiSelect={false}
              />
            </View>
            <MultiSliderComponent
              multisliderTitle={'Labels.onboarding.Age'}
              min={AgeFilterValue.MIN}
              max={AgeFilterValue.MAX}
              stepValue={AgeFilterValue.STEP}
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
          </ScrollView>
        </View>
      </View>
    </ModalView>
  );
};

export default memo(FriendsLookingFilter);
