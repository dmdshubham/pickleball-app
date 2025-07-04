import React, { useEffect, useState, useCallback, memo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import ModalView from '@components/ModalView';
import Slider from '@components/Slider';
import Text from '../../components/Text';
import { Labels } from '@constants/labels';
import { SliderValues } from '@enums/ENUM';
import { RootState } from '@redux/store';
import { CourtFiltersProps } from '@apis/Types';
import globalStyles from '@styles/globalStyles';
import { Length, TimeInSeconds } from '../../constants/common';
import { createStyles } from './styles';
import { ScrollView } from 'react-native-gesture-handler';
import AccordionSection from '@components/AccordionSection';
import RNCheckBox from '@components/Checkbox';
import {
  courtAccessItems,
  filterClubOrCourtData,
  filterCourtNumber,
} from '../../data/DummyDataList';
import { useAmenities } from '@redux/hooks/useAmenities';
import { useNetlinesAndSurfaces } from '@redux/hooks/useNetlines';
import FilterHeader from './FilterHeader';
import { useCourtsFilters } from '@redux/hooks/useCourtsFilters';
import { useTheme } from '@styles/theme/ThemeProvider';

const CourtFilters = ({ handleClose }: CourtFiltersProps) => {
  const [resetRating, setResetRating] = useState<number | undefined>();
  const [courtFilters, setCourtFilters] = useState(filterCourtNumber);
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const {
    sliderValue,
    updateSliderValue,
    selectedAmenities,
    updateSelectedAmenities,
    selectedSurfaceFeatures,
    updateSelectedSurfaceFeatures,
    selectedNumber,
    updateSelectedNumber,
    selectedCourtOrClub,
    updateSelectedCourtOrClub,
    selectedAccess,
    updateSelectedAccess,
    selectedCourtType,
    updateSelectedCourtType,
    selectedNetlines,
    updateSelectedNetlines,
    clearAllFilters,
  } = useCourtsFilters();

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
    clearAllFilters();
    setCourtFilters(filterCourtNumber);
  };

  const { amenities } = useSelector(
    (state: RootState) => state?.reducer?.amenities,
  );
  const { courtType, courtSurface } = useSelector(
    (state: RootState) => state?.reducer?.netlines,
  );
  const handleSelectedAmenity = useCallback((item: any) => {
    updateSelectedAmenities(item);
  }, []);

  const handleSelectedCourtType = useCallback((item: any) => {
    updateSelectedCourtType(item);
  }, []);

  const handleSelectedSurface = useCallback((item: any) => {
    updateSelectedSurfaceFeatures(item);
  }, []);

  const handleSelectedAccess = useCallback((item: Item) => {
    updateSelectedAccess(item?.toString?.() || '');
  }, []);
  const handleSelectedClubOrCourt = useCallback((item: Item) => {
    updateSelectedCourtOrClub(item);
  }, []);

  const handleToggleItem = (id: number) => {
    updateSelectedNumber(id);
  };

  useEffect(() => {
    if (selectedNumber) {
      setCourtFilters(prevFilters =>
        prevFilters.map(item => ({
          ...item,
          isChecked: item.id === selectedNumber,
        })),
      );
    } else {
      setCourtFilters(prevFilters =>
        prevFilters.map(item => ({
          ...item,
          isChecked: false,
        })),
      );
    }
  }, [selectedNumber]);

  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View
          style={[
            globalStyles.modalView,
            styles.modalHeight,
            styles.popupBakcground,
          ]}>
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
                onValueChange={updateSliderValue}
                step={SliderValues.STEP}
                initialValue={sliderValue}
              />
            </View>
            <View style={styles.inputContainerStyle}>
              <Text
                style={styles.sectionBlockTitleText}
                content={'Labels.addCourt.CourtNumber'}
              />
              <View style={styles.numberContainer}>
                {courtFilters.map((item, index) => {
                  const isStart = index % 3 === 0;
                  const isEnd = (index + 1) % 3 === 0;

                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.item,
                        isStart && styles.itemStart,
                        isEnd && styles.itemEnd,
                      ]}
                      onPress={() =>
                        handleToggleItem(item.isChecked ? null : item.id)
                      }>
                      <Text style={styles.text} content={item.name} />
                      <RNCheckBox value={item.isChecked} />
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
            <View style={styles.inputContainerStyle}>
              <AccordionSection
                title={Labels.addCourt.Show}
                items={filterClubOrCourtData}
                initialCheckedItems={selectedCourtOrClub}
                selectedValues={handleSelectedClubOrCourt}
                isAlwaysExpanded={true}
              />
            </View>
            <View style={styles.inputContainerStyle}>
              <AccordionSection
                title={Labels.addCourt.Access}
                items={courtAccessItems}
                initialCheckedItems={selectedAccess}
                selectedValues={handleSelectedAccess}
                isMultiSelect={true}
                isAlwaysExpanded={true}
              />
            </View>
            <View style={styles.divider} />
            {courtType?.data?.length > Length.length0 && (
              <AccordionSection
                title={Labels.addCourt.Court_Type}
                items={courtType?.data}
                initialCheckedItems={selectedCourtType}
                selectedValues={handleSelectedCourtType}
                isAlwaysExpanded={true}
              />
            )}
            <View style={styles.divider} />
            {amenities?.data?.length > Length.length0 && (
              <AccordionSection
                title={Labels.addCourt.Amenities}
                items={amenities?.data}
                initialCheckedItems={selectedAmenities}
                selectedValues={handleSelectedAmenity}
                isAlwaysExpanded={true}
              />
            )}
            <View style={styles.divider} />
            {courtSurface?.data?.length > Length.length0 && (
              <AccordionSection
                title={Labels.addCourt.Surface}
                items={courtSurface?.data}
                initialCheckedItems={selectedSurfaceFeatures}
                selectedValues={handleSelectedSurface}
                isAlwaysExpanded={true}
              />
            )}
          </ScrollView>
        </View>
      </View>
    </ModalView>
  );
};

export default memo(CourtFilters);
