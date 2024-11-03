import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { FontSizes, Fonts } from '@constants/common';
import Text from '@components/Text';

const NewsTextView = ({item}) => {
  return (
    <View style={styles.container}>
      
      <View style={styles.textView}>
        <Text
          content={item.title}
          fontFamily={Fonts.workSansRegular}
          fontSize={FontSizes.fontMedium3}
        />
      </View>
      <View style={styles.descriptionView}>
      <Text
          content={item.title}
          fontFamily={Fonts.workSansRegular}
          fontSize={FontSizes.fontMedium5}
          numberOfLines={2}
        />
         <Text
          content={item.title}
          fontFamily={Fonts.workSansRegular}
          fontSize={FontSizes.fontSmall2}
          style={styles.description}
          numberOfLines={2}
        />
      </View>
    </View>
  );
};
export default NewsTextView;
