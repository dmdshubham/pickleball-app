import React, { useEffect, useState, useCallback, memo } from 'react';
import { View } from 'react-native';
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
import { styles } from './styles';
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

const CourtFilters = ({
  handleClose,
  sliderValue,
  setSliderValue,
  selectedAmenities,
  selectedSurfaceFeatures,
  setSelectedAmenities,
  setSelectedSurfaceFeatures,
  selectedNumber,
  setSelectedNumber,
  selectedCourtOrClub,
  setSelectedCourtOrClub,
  selectedAccess,
  setSelectedAccess,
  selectedCourtType,
  setSelectedCourtType,
}: CourtFiltersProps) => {
  const [resetRating, setResetRating] = useState<number | undefined>();
  const [courtFilters, setCourtFilters] = useState(filterCourtNumber);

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
    setSliderValue(SliderValues.DEFAULT);
    setSelectedAmenities([]);
    setSelectedCourtType([]);
    setSelectedSurfaceFeatures([]);
    setSelectedAccess('');
    setCourtFilters(filterCourtNumber);
    setSelectedNumber('');
    setSelectedCourtOrClub([]);
  };

  const { amenities } = useSelector(
    (state: RootState) => state?.reducer?.amenities,
  );
  const { courtType, courtSurface } = useSelector(
    (state: RootState) => state?.reducer?.netlines,
  );
  const handleSelectedAmenity = useCallback((item: any) => {
    setSelectedAmenities(item);
  }, []);

  const handleSelectedCourtType = useCallback((item: any) => {
    setSelectedCourtType(item);
  }, []);

  const handleSelectedSurface = useCallback((item: any) => {
    setSelectedSurfaceFeatures(item);
  }, []);

  const handleSelectedAccess = useCallback((item: Item) => {
    setSelectedAccess(item?.toString?.() || '');
  }, []);
  const handleSelectedClubOrCourt = useCallback((item: Item) => {
    setSelectedCourtOrClub(item);
  }, []);

  const handleToggleItem = (id: number) => {
    setSelectedNumber(id);
    setCourtFilters(prevFilters =>
      prevFilters.map(item => ({
        ...item,
        isChecked: item.id === id,
      })),
    );
  };

  useEffect(() => {
    if (selectedNumber) {
      setCourtFilters(prevFilters =>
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
        <View style={[globalStyles.modalView, styles.modalHeight]}>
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
                onValueChange={setSliderValue}
                step={SliderValues.STEP}
                initialValue={SliderValues.DEFAULT}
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
                    <View
                      key={item.id}
                      style={[
                        styles.item,
                        isStart && styles.itemStart,
                        isEnd && styles.itemEnd,
                      ]}>
                      <Text style={styles.text} content={item.name} />
                      <RNCheckBox
                        callBack={() =>
                          handleToggleItem(item.isChecked ? null : item.id)
                        }
                        value={item.isChecked}
                      />
                    </View>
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
