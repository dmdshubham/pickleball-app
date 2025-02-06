import React, { useEffect, useState, useMemo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import ModalView from '@components/ModalView';
import Slider from '@components/Slider';
import Text from '../../components/Text';
import { CloseYellow } from '@assets/images';
import { Labels } from '@constants/labels';
import { CourtFeaturesTypes, CourtFilterSliderValues } from '@enums/ENUM';
import { RootState } from '@redux/store';
import { CourtFiltersProps } from '@apis/Types';
import globalStyles from '@styles/globalStyles';
import {
  Color,
  FontSizes,
  Fonts,
  HitSlop,
  Spacing,
  TimeInSeconds,
} from '../../constants/common';
import { styles } from './styles';
import { ScrollView } from 'react-native-gesture-handler';

const CourtFilters = ({
  handleClose,
  sliderValue,
  setSliderValue,
  selectedAmenities,
  selectedNetlines,
  selectedSurfaceFeatures,
  setSelectedAmenities,
  setSelectedNetlines,
  setSelectedSurfaceFeatures,
}: CourtFiltersProps) => {
  const [resetRating, setResetRating] = useState<number | undefined>();

  const { amenities } = useSelector(
    (state: RootState) => state?.reducer?.amenities,
  );
  const { netlines } = useSelector(
    (state: RootState) => state?.reducer?.netlines,
  );

  useEffect(() => {
    const timer = setTimeout(
      () => setResetRating(undefined),
      TimeInSeconds.TIME_1000,
    );
    return () => clearTimeout(timer);
  }, [resetRating]);

  const clearSelections = () => {
    setSliderValue(CourtFilterSliderValues.MIN);
    setSelectedAmenities([]);
    setSelectedNetlines([]);
    setSelectedSurfaceFeatures([]);
  };

  const toggleSelection = (id: string, type: CourtFeaturesTypes) => {
    const toggleFn = {
      [CourtFeaturesTypes.AMENITY]: setSelectedAmenities,
      [CourtFeaturesTypes.NETLINE]: setSelectedNetlines,
      [CourtFeaturesTypes.SURFACE]: setSelectedSurfaceFeatures,
    }[type];

    toggleFn?.(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  };

  const renderOptions = (
    data: object[],
    selectedItems: string[],
    type: CourtFeaturesTypes,
  ) => {
    return data?.map(item => {
      const isSelected = selectedItems.includes(item?.id);
      return (
        <TouchableOpacity
          key={item?.id}
          onPress={() => toggleSelection(item?.id, type)}
          style={[
            isSelected ? styles.selectedOption : styles.unselectedOption,
            styles.optionWrapper,
          ]}>
          <Text
            content={item?.name || item?.court_type}
            style={styles.optionText}
          />
        </TouchableOpacity>
      );
    });
  };

  const amenitiesOptions = useMemo(
    () =>
      renderOptions(
        amenities?.data || [],
        selectedAmenities,
        CourtFeaturesTypes.AMENITY,
      ),
    [amenities, selectedAmenities],
  );

  const netlinesOptions = useMemo(
    () =>
      renderOptions(
        netlines?.data?.netlines || [],
        selectedNetlines,
        CourtFeaturesTypes.NETLINE,
      ),
    [netlines, selectedNetlines],
  );

  const surfaceOptions = useMemo(
    () =>
      renderOptions(
        netlines?.data?.surface_features || [],
        selectedSurfaceFeatures,
        CourtFeaturesTypes.SURFACE,
      ),
    [netlines, selectedSurfaceFeatures],
  );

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
          <ScrollView>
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
            <View style={[styles.sectionBlockWrapper, styles.marginTop10]}>
              <Text
                content={'Labels.exploreCourtScreen.Amenities'}
                style={styles.sectionBlockTitleText}
              />
              <View style={styles.sectionBlockContent}>{amenitiesOptions}</View>
            </View>
            <View style={styles.sectionBlockWrapper}>
              <Text
                content={'Labels.exploreCourtScreen.Netlines'}
                style={styles.sectionBlockTitleText}
              />
              <View style={styles.sectionBlockContent}>{netlinesOptions}</View>
            </View>
            <View style={styles.sectionBlockWrapper}>
              <Text
                content={'Labels.exploreCourtScreen.Surface_Features'}
                style={styles.sectionBlockTitleText}
              />
              <View style={styles.sectionBlockContent}>{surfaceOptions}</View>
            </View>
          </ScrollView>
        </View>
      </View>
    </ModalView>
  );
};

export default CourtFilters;
