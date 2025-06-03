import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Text from '../../components/Text';
import { CrossIcon } from '@assets/images';
import { Color, FontSizes, Fonts, HitSlop } from '../../constants/common';
import { styles } from './styles';
import { FilterHeaderProps } from './types';

const FilterHeader = ({ handleClose, clearSelections }: FilterHeaderProps) => {
  return (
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
            <CrossIcon color={Color.greyDark} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default FilterHeader;
