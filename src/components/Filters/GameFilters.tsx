import React, { useEffect, useState, useMemo, useCallback, memo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import ModalView from '@components/ModalView';
import Slider from '@components/Slider';
import Text from '../../components/Text';
import { CloseYellow } from '@assets/images';
import { Labels } from '@constants/labels';
import { CourtFilterSliderValues } from '@enums/ENUM';
import { GameFiltersProps } from '@apis/Types';
import globalStyles from '@styles/globalStyles';
import {
  FontSizes,
  Fonts,
  HitSlop,
  TimeInSeconds,
} from '../../constants/common';
import { styles } from './styles';
import { ScrollView } from 'react-native-gesture-handler';
import AccordionSection from '@components/AccordionSection';
import { filterGameTypeOptions } from '../../data/DummyDataList';
import { useAmenities } from '@redux/hooks/useAmenities';
import { useNetlinesAndSurfaces } from '@redux/hooks/useNetlines';
import MultiSliderComponent from '@components/MultiSlider';
import ToggleOptions from '@screens/BracketBuilder/components/ToggleOption';
const GameFilters = ({
  handleClose,
  sliderValue,
  setSliderValue,
  selectedGameTypes,
  setSelectedGameTypes,
  setAgeRange,
  setRatingRange,
}: GameFiltersProps) => {
  const [resetRating, setResetRating] = useState<number | undefined>();
  const [isDuprCountMatches, setIsDuprCountMatches] = useState(false);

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
  };

  const handleSelectedGameTypes = useCallback(item => {
    setSelectedGameTypes(item);
  }, []);

  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={[globalStyles.modalView, globalStyles.fullHeightModal]}>
          <View style={styles.topHeadingView}>
            <View style={styles.headingTitleView}>
              <Text
                content={'Labels.exploreCourtScreen.Filters'}
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium5}
              />
              <View style={styles.clearFiltersWrapper}>
                <TouchableOpacity onPress={clearSelections}>
                  <Text
                    content={'Labels.exploreCourtScreen.ClearFilters'}
                    fontFamily={Fonts.sfProSemibold}
                    fontSize={FontSizes.fontSmall4}
                    style={styles.countStyle}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleClose}
                  hitSlop={{
                    top: HitSlop.hitSlop30,
                    bottom: HitSlop.hitSlop30,
                    left: HitSlop.hitSlop50,
                    right: HitSlop.hitSlop50,
                  }}
                  style={styles.closeImgStyle}>
                  <CloseYellow />
                </TouchableOpacity>
              </View>
            </View>
          </View>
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
                initialValue={CourtFilterSliderValues.MIN}
              />
            </View>
            <MultiSliderComponent
              multisliderTitle={'Labels.onboarding.Age'}
              min={minimumAge}
              max={maximumAge}
              onValueChange={setAgeRange}
            />
            <MultiSliderComponent
              multisliderTitle={'Labels.setStatus.RatingLevel'}
              min={minimumRating}
              max={maximumRating}
              stepValue={rangeStep}
              onValueChange={setRatingRange}
              showDecimal={true}
            />
            <View style={styles.inputContainerStyle}>
              <AccordionSection
                title={Labels.setStatus.Game_Format}
                items={filterGameTypeOptions}
                initialCheckedItems={selectedGameTypes}
                selectedValues={handleSelectedGameTypes}
                isAlwaysExpanded={true}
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
