import React from 'react';
import { View, Image } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { CountInt, Fonts, FontSizes, ResizeMode } from '@constants/common';
import { ListItemProps } from '../Types/types';
import globalStyles from '@styles/globalStyles';
import { timeAgo, getAssetsFullUrl } from '@utils/commonUtils';
import { ClockTime } from '@assets/images';
import TouchableOpacity from '@components/Touchable';

const ListItem = ({ item, onNewsPress, isLargeView }: ListItemProps) => {
  return (
    <TouchableOpacity
      onPress={onNewsPress}
      style={[
        globalStyles.cardBorder,
        isLargeView ? styles.largMainView : styles.listMainView]}>
      <View style={isLargeView ? styles.largeImgView : styles.listImgView}>
        <Image
          style={isLargeView ? styles.largeImgView : styles.listImgView}
          source={{ uri: getAssetsFullUrl(item.image) }}
          resizeMode={ResizeMode.cover}
        />
      </View>
      <View
        style={[
          styles.listTextView,
          isLargeView ? styles.largeTextView : styles.smallTextView,
        ]}>
        <Text
          content={item.title}
          numberOfLines={isLargeView ? CountInt.count3 : CountInt.count1}
          style={styles.newsTitle}
        />
        {item.desc ? (
          <Text
            content={item.desc ?? ''}
            style={styles.newsDesc}
            numberOfLines={2}
          />
        ) : null}
        <View style={styles.dateTimeContainer}>
          <ClockTime />
          <Text
            content={timeAgo(item.date)}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
            style={styles.dateTime}
          />
          <View style={globalStyles.dotSeperator} />
          <Text
            content={item.author ?? ''}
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
