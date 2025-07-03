import React, { useCallback, memo } from 'react';
import { View } from 'react-native';
import ModalView from '@components/ModalView';
import Slider from '@components/Slider';
import Text from '../../components/Text';
import { Labels } from '@constants/labels';
import { AgeFilterValue, RatingsFilterValue, SliderValues } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import { createStyles } from './styles';
import { ScrollView } from 'react-native-gesture-handler';
import AccordionSection from '@components/AccordionSection';
import { GenderOptions } from '../../data/DummyDataList';
import MultiSliderComponent from '@components/MultiSlider';
import { FriendsFiltersProps } from './types';
import FilterHeader from './FilterHeader';
import { usePaywall } from '@hooks/usePaywall';
import { PAYWALL_OFFERINGS } from '@constants/common';
import { useFriendsFilters } from '@redux/hooks/useFriendsFilters';
import { useFindFriendsFilters } from '@redux/hooks/useFindFriendsFilters';
import { useFriendsLookingFilters } from '@redux/hooks/useFriendsLookingFilters';
import { useTheme } from '@styles/theme/ThemeProvider';

const FriendsFilters = ({
  handleClose,
  type = 'friends',
}: FriendsFiltersProps) => {
  const { triggerPaywall } = usePaywall();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const {
    sliderValue: friendsSliderValue,
    updateSliderValue: friendsUpdateSliderValue,
    selectedGender: friendsSelectedGender,
    updateSelectedGender: friendsUpdateSelectedGender,
    ageRange: friendsAgeRange,
    updateAgeRange: friendsUpdateAgeRange,
    ratingRange: friendsRatingRange,
    updateRatingRange: friendsUpdateRatingRange,
    clearAllFilters: friendsClearAllFilters,
  } = useFriendsFilters();

  const {
    sliderValue: findFriendsSliderValue,
    updateSliderValue: findFriendsUpdateSliderValue,
    selectedGender: findFriendsSelectedGender,
    updateSelectedGender: findFriendsUpdateSelectedGender,
    ageRange: findFriendsAgeRange,
    updateAgeRange: findFriendsUpdateAgeRange,
    ratingRange: findFriendsRatingRange,
    updateRatingRange: findFriendsUpdateRatingRange,
    clearAllFilters: findFriendsClearAllFilters,
  } = useFindFriendsFilters();

  const {
    sliderValue: lookingFriendsSliderValue,
    updateSliderValue: lookingFriendsUpdateSliderValue,
    selectedGender: lookingFriendsSelectedGender,
    updateSelectedGender: lookingFriendsUpdateSelectedGender,
    ageRange: lookingFriendsAgeRange,
    updateAgeRange: lookingFriendsUpdateAgeRange,
    ratingRange: lookingFriendsRatingRange,
    updateRatingRange: lookingFriendsUpdateRatingRange,
    clearAllFilters: lookingFriendsClearAllFilters,
  } = useFriendsLookingFilters();

  const sliderValue =
    type === 'lookingToPlay'
      ? lookingFriendsSliderValue
      : type === 'findFriends'
        ? findFriendsSliderValue
        : friendsSliderValue;

  const selectedGender =
    type === 'lookingToPlay'
      ? lookingFriendsSelectedGender
      : type === 'findFriends'
        ? findFriendsSelectedGender
        : friendsSelectedGender;

  const ageRange =
    type === 'lookingToPlay'
      ? lookingFriendsAgeRange
      : type === 'findFriends'
        ? findFriendsAgeRange
        : friendsAgeRange;

  const ratingRange =
    type === 'lookingToPlay'
      ? lookingFriendsRatingRange
      : type === 'findFriends'
        ? findFriendsRatingRange
        : friendsRatingRange;

  const clearSelections = () => {
    if (type === 'friends') {
      friendsClearAllFilters();
    } else if (type === 'findFriends') {
      findFriendsClearAllFilters();
    } else if (type === 'lookingToPlay') {
      lookingFriendsClearAllFilters();
    }
  };

  const handleSelectedGender = useCallback((item: string[]) => {
    if (type === 'friends') {
      friendsUpdateSelectedGender(item);
    } else if (type === 'findFriends') {
      findFriendsUpdateSelectedGender(item);
    } else if (type === 'lookingToPlay') {
      lookingFriendsUpdateSelectedGender(item);
    }
  }, []);

  const handleSliderValue = value => {
    if (type === 'friends') {
      friendsUpdateSliderValue(value);
    } else if (type === 'findFriends') {
      findFriendsUpdateSliderValue(value);
    } else if (type === 'lookingToPlay') {
      lookingFriendsUpdateSliderValue(value);
    }
  };

  const handleAgeRange = value => {
    if (type === 'friends') {
      friendsUpdateAgeRange(value);
    } else if (type === 'findFriends') {
      findFriendsUpdateAgeRange(value);
    } else if (type === 'lookingToPlay') {
      lookingFriendsUpdateAgeRange(value);
    }
  };

  const handleRatingRange = value => {
    if (type === 'friends') {
      friendsUpdateRatingRange(value);
    } else if (type === 'findFriends') {
      findFriendsUpdateRatingRange(value);
    } else if (type === 'lookingToPlay') {
      lookingFriendsUpdateRatingRange(value);
    }
  };

  const handleSliderChange = async (value: number) => {
    if (value > SliderValues.PAYWALL_VALUE) {
      triggerPaywall({
        offeringKey: PAYWALL_OFFERINGS.SEARCH_DISTANCE,
        onAlreadySubscribed: () => {
          handleSliderValue(value);
        },
      });
    } else {
      handleSliderValue(value);
    }
  };

  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View
          style={[
            globalStyles.modalView,
            globalStyles.fullHeightModal,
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
              onValueChange={handleAgeRange}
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
              onValueChange={handleRatingRange}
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

export default memo(FriendsFilters);
