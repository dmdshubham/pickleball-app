import { View, TouchableOpacity, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Labels } from '../../constants/labels';
import globalStyles from '@styles/globalStyles';
import Text from '../../components/Text';
import {
  FontSizes,
  Fonts,
  Color,
  SkillLevelRange,
  TimeInSeconds,
} from '../../constants/common';
import { styles } from './styles';

import ModalView from '@components/ModalView';
import { ItemProps, closeButtonProps } from './types';
import { CloseYellow } from '@assets/images';
import SkillRatingsFilter from './SkillRatingsFilter';
import { FilterType } from '@enums/ENUM';

const Filters = ({
  filterData,
  handleClose,
  SkillLevelRangeData,
  setRatingRangeData,
  isMultiSelection,
}: closeButtonProps) => {
  const [skillRatingSelection, setSkillRatingSelection] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );
  const [resetRating, setResetRating] = useState(undefined);
  const [data, setData] = useState(filterData);

  const clearSelections = () => {
    const clearedItems = data.map(group => ({
      ...group,
      content: group.content.map(item => ({ ...item, isSelected: false })),
    }));
    setData(clearedItems);
    setResetRating(true);
  };
  useEffect(() => {
    setTimeout(() => {
      setResetRating(undefined);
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
              <Text content={item.title} style={styles.optionText} />
            </TouchableOpacity>
          ))}
      </View>
    </View>
  );

  const renderFilterItem = ({ item, index }) => {
    if (item.slug === FilterType.SKILL_LEVELS) {
      return (
        <SkillRatingsFilter
          SkillLevelRangeData={SkillLevelRangeData}
          setRatingRangeData={setRatingRangeData}
          resetRating={resetRating}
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
    <ModalView>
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
              </View>
              <TouchableOpacity
                onPress={handleClose}
                style={styles.closeImgStyle}>
                <CloseYellow />
              </TouchableOpacity>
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
        </View>
      </View>
    </ModalView>
  );
};

export default Filters;
