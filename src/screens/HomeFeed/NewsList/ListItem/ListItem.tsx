import React from 'react';
import { View, Image } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import { CountInt, ResizeMode } from '@constants/common';
import { ListItemProps } from '../Types/types';
import { commonStyles } from '@styles/globalStyles';
import { timeAgo, getAssetsFullUrl } from '@utils/commonUtils';
import { ClockTime } from '@assets/images';
import TouchableOpacity from '@components/Touchable';
import { useTheme } from '@styles/theme/ThemeProvider';

const ListItem = ({ item, onNewsPress, isLargeView }: ListItemProps) => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);

  const styles = createStyles(theme);
  return (
    <TouchableOpacity
      onPress={onNewsPress}
      style={[
        globalStyles.cardBorder,
        isLargeView ? styles.largMainView : styles.listMainView,
      ]}>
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
          <ClockTime color={styles.timeIcon.color} />
          <Text
            content={timeAgo(item.date)}
            style={[styles.dateTime, styles.statusText]}
          />
          <View style={globalStyles.dotSeperator} />
          <Text
            content={item.author ?? ''}
            style={[styles.statusText, globalStyles.flex1]}
            numberOfLines={1}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ListItem;
