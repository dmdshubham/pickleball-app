import { CloseYellow } from '@assets/images';
import ModalView from '@components/ModalView';
import Slider from '@components/Slider';
import { Labels } from '@constants/labels';
import { FilterType, SkillSelectionMode, SliderValues } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '../../components/Text';
import {
  Color,
  FontSizes,
  Fonts,
  HitSlop,
  TimeInSeconds,
} from '../../constants/common';
import SkillRatingsFilter from './SkillRatingsFilter';
import { createStyles } from './styles';
import { ItemProps, closeButtonProps } from './types';
import { FlatList, ScrollView } from 'react-native-gesture-handler';
import { useTheme } from '@styles/theme/ThemeProvider';

const Filters = ({
  filterData,
  handleClose,
  SkillLevelRangeData,
  setRatingRangeData,
  isMultiSelection,
  sliderValue,
  setSliderValue,
  skillLevel,
  setSkillLevel,
  clearFilter,
}: closeButtonProps) => {
  const [resetRating, setResetRating] = useState(false);
  const [data, setData] = useState(filterData);
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const clearSelections = () => {
    const clearedItems = filterData.map(group => ({
      ...group,
      content: group.content.map(item => ({ ...item, isSelected: false })),
    }));
    setData(clearedItems);
    clearFilter && clearFilter();
    setResetRating(true);
  };
  useEffect(() => {
    setTimeout(() => {
      setResetRating(false);
    }, TimeInSeconds.TIME_1000);
  }, [resetRating]);
  const SectionBlock = ({ slugIndex, title, content }: ItemProps) => (
    <View style={styles.sectionBlock}>
      <View style={styles.sectionBlockTitle}>
        <Text content={title} style={styles.sectionBlockTitleText} />
      </View>
      <View style={styles.sectionBlockContent}>
        {content &&
          content?.map((item: string, itemIndex: number) => (
            <TouchableOpacity
              key={itemIndex}
              onPress={() => {
                const newItems = [...data];
                if (!isMultiSelection) {
                  newItems[slugIndex].content.forEach((item, index) => {
                    newItems[slugIndex].content[index].isSelected = false;
                  });
                  newItems[slugIndex].content[itemIndex].isSelected =
                    !data[slugIndex].content[itemIndex].isSelected;
                } else {
                  newItems[slugIndex].content[itemIndex].isSelected =
                    !newItems[slugIndex].content[itemIndex].isSelected;
                }
                setData(newItems);
              }}
              style={[
                {
                  backgroundColor: item.isSelected ? Color.iris : 'transparent',
                  borderColor: item.isSelected ? Color.iris : Color.white,
                },
                styles.optionWrapper,
              ]}>
              <Text content={item?.title} style={styles.optionText} />
            </TouchableOpacity>
          ))}
      </View>
    </View>
  );

  const renderFilterItem = ({ item, index }) => {
    if (item.slug === FilterType.SKILL_LEVELS) {
      return (
        <SkillRatingsFilter
          selectedSkillRating={setSkillLevel}
          SkillLevelRangeData={SkillLevelRangeData}
          setRatingRangeData={setRatingRangeData}
          resetRating={resetRating}
          selectionMode={SkillSelectionMode.single}
          skillLevel={skillLevel}
        />
      );
    } else {
      return (
        <SectionBlock
          slugIndex={index}
          title={item.title}
          content={item.content}
        />
      );
    }
  };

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
                <TouchableOpacity onPress={() => clearSelections()}>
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
            <View>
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
                  initialValue={SliderValues.DEFAULT}
                />
              </View>
            </View>
            <FlatList
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.paddingBottom50}
              style={[styles.sectionBlockWrapper]}
              data={data}
              renderItem={renderFilterItem}
              keyExtractor={item => item.slug}
            />
          </ScrollView>
        </View>
      </View>
    </ModalView>
  );
};

export default Filters;
