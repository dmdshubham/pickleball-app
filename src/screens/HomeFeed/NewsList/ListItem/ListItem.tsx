import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes, ResizeMode } from '@constants/common';
import { ListItemProps } from '../Types/types';
import globalStyles from '@styles/globalStyles';
import { Labels } from '@constants/labels';
import { formatDate, getAssetsFullUrl } from '@utils/commonUtils';
import { ClockTime } from '@assets/images';

const ListItem = ({ item, onNewsPress }: ListItemProps) => {
  return (
    <TouchableOpacity 
      onPress={onNewsPress} 
      style={styles.listMainView}
    >
      <View style={styles.listImgView}>
        <Image
          style={styles.listImgView}
          source={{ uri: getAssetsFullUrl(item.image) }}
          resizeMode={ResizeMode.cover}
        />
      </View>
      <View style={styles.listTextView}>
        <Text
          content={item.title} 
          numberOfLines={1}
          style={styles.newsTitle}
        />
        <Text
          content={item.desc ?? ""} 
          style={styles.newsDesc}
          numberOfLines={2}
        />
        <View style={styles.dateTimeContainer}>
          <ClockTime />
          <Text
            content={formatDate(item.date)}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
            style={styles.dateTime}
          />
          <View style={globalStyles.dotSeperator} />
          <Text
            content={`${Labels.common.Pickleball_Url}`}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
            numberOfLines={1}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ListItem;
