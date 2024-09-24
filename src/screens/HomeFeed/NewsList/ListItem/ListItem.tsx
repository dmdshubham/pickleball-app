import React from 'react';
import { View, Image } from 'react-native';
import { Text as RNText } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';
import globalStyles from '@styles/globalStyles';
import { Labels } from '@constants/labels';
import { formatDate, getAssetsFullUrl } from '@utils/commonUtils';

const ListItem = ({ item }: ListItemProps) => {
  return (
    <View style={styles.listMainView}>
      <View style={styles.listImgView}>
        <Image
          style={styles.listImgView}
          source={{ uri: getAssetsFullUrl(item.image) }}
          resizeMode="center"
        />
      </View>
      <View style={styles.listTextView}>
        <RNText numberOfLines={3} ellipsizeMode="tail" style={styles.newsTitle}>
          {item.title}
        </RNText>
        <View style={styles.dateTimeContainer}>
          <Text
            content={formatDate(item.date)}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
          />
          <View style={globalStyles.dotSeperator} />
          <Text
            content={`${item.time}${Labels.homeFeed.MinutesRead}`}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
          />
        </View>
      </View>
    </View>
  );
};

export default ListItem;
