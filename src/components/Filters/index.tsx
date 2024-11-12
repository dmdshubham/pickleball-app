import { View, TouchableOpacity, FlatList } from 'react-native';
import React, { useState } from 'react';
import { Labels } from '../../constants/labels';
import globalStyles from '@styles/globalStyles';
import Text from '../../components/Text';
import {
  FontSizes,
  Fonts,
  Color,
  SkillLevelRange,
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
}: closeButtonProps) => {
  const [skillRatingSelection, setSkillRatingSelection] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );
  const [data, setData] = useState(filterData);

  const SectionBlock = ({ slugIndex, title, content }: ItemProps) => (
    <View style={styles.sectionBlock}>
      <View style={styles.sectionBlockTitle}>
        <Text content={title} style={styles.sectionBlockTitleText} />
      </View>
      <View style={styles.sectionBlockContent}>
        {content ? (
          <FlatList
            style={styles.sectionBlockContent}
            scrollEnabled={false}
            data={content}
            renderItem={item => renderFilterContent(item, slugIndex)}
            keyExtractor={(item, index) => index.toString()}
          />
        ) : null}
      </View>
    </View>
  );

  const renderFilterContent = ({ item, index }, slugIndex) => {
    return (
      <TouchableOpacity
        onPress={() => {
          const newItems = [...data];
          newItems[slugIndex].content.forEach((item, index) => {
            newItems[slugIndex].content[index].isSelected = false;
          });
          newItems[slugIndex].content[index].isSelected =
            !data[slugIndex].content[index].isSelected;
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
    );
  };
  console.log(SkillLevelRangeData, '--SkillLevelRangeData--');

  const renderFilterItem = ({ item, index }) => {
    if (item.slug === FilterType.SKILL_LEVELS) {
      return (
        <SkillRatingsFilter
          SkillLevelRangeData={SkillLevelRangeData}
          setRatingRangeData={setRatingRangeData}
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
                <TouchableOpacity onPress={() => {}}>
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
            style={styles.sectionBlockWrapper}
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
