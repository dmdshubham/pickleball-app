import React, { useEffect, useState, useMemo, useCallback, memo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import ModalView from '@components/ModalView';
import Slider from '@components/Slider';
import Text from '../../components/Text';
import { CloseYellow } from '@assets/images';
import { Labels } from '@constants/labels';
import { CourtFilterSliderValues } from '@enums/ENUM';
import { RootState } from '@redux/store';
import { GameFiltersProps } from '@apis/Types';
import globalStyles from '@styles/globalStyles';
import {
  FontSizes,
  Fonts,
  HitSlop,
  Length,
  TimeInSeconds,
} from '../../constants/common';
import { styles } from './styles';
import { ScrollView } from 'react-native-gesture-handler';
import AccordionSection from '@components/AccordionSection';
import RNCheckBox from '@components/Checkbox';
import {
  courtAccessItems,
  filterClubOrCourtData,
  filterCourtNumber,
  filterGameTypeOptions,
} from '../../data/DummyDataList';
import { useAmenities } from '@redux/hooks/useAmenities';
import { useNetlinesAndSurfaces } from '@redux/hooks/useNetlines';
import MultiSliderComponent from '@components/MultiSlider';
const GameFilters = ({
  handleClose,
  sliderValue,
  setSliderValue,
  setSelectedAmenities,
  setSelectedSurfaceFeatures,
  selectedNumber,
  setSelectedNumber,
  selectedGameTypes,
  setSelectedGameTypes,
  setAgeRange,
  setRatingRange,
  setSelectedAccess,
  setSelectedCourtType,
}: GameFiltersProps) => {
  const [resetRating, setResetRating] = useState<number | undefined>();
  const [courtFilters, setGameFilters] = useState(filterCourtNumber);

  const { getAmenitiesData } = useAmenities();
  const { getCourtType, getCourtSurface } = useNetlinesAndSurfaces();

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
    // setSliderValue(CourtFilterSliderValues.MIN);
    // setSelectedAmenities([]);
    // setSelectedCourtType([]);
    // setSelectedSurfaceFeatures([]);
    // setSelectedAccess('');
    // setGameFilters(filterCourtNumber);
    setSelectedGameTypes([]);
  };

  const { amenities } = useSelector(
    (state: RootState) => state?.reducer?.amenities,
  );
  const { courtType, courtSurface } = useSelector(
    (state: RootState) => state?.reducer?.netlines,
  );

  const handleSelectedGameTypes = useCallback((item: Item) => {
    console.log('>>>item', item);
    setSelectedGameTypes(item);
  }, []);

  const handleToggleItem = (id: number) => {
    setSelectedNumber(id);
    setGameFilters(prevFilters =>
      prevFilters.map(item => ({
        ...item,
        isChecked: item.id === id,
      })),
    );
  };

  useEffect(() => {
    if (selectedNumber) {
      setGameFilters(prevFilters =>
        prevFilters.map(item => ({
          ...item,
          isChecked: item.id === selectedNumber,
        })),
      );
    }
  }, [selectedNumber]);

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
              multisliderTitle={'Age'}
              min={10}
              max={80}
              onValueChange={setAgeRange}
            />
            <MultiSliderComponent
              multisliderTitle={'Rating level'}
              min={1}
              max={8}
              stepValue={0.5}
              onValueChange={setRatingRange}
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
          </ScrollView>
        </View>
      </View>
    </ModalView>
  );
};

export default memo(GameFilters);
