import React, { useState, useRef } from 'react';
import { View, FlatList, Image, TouchableWithoutFeedback } from 'react-native';
import { styles } from './styles';
import { ImageSliderProps } from './types';
import { Fonts, FontSizes, Spacing, windowWidth } from '@constants/common';
import Text from '@components/Text';
import { getAssetsFullUrl } from '@utils/commonUtils';

const ImageSlider: React.FC<ImageSliderProps> = ({ images, onCardPress }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const onScroll = (event: any) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / (windowWidth - Spacing.xLarge3),
    );
    setCurrentIndex(index);
  };

  return (
    <>
      <FlatList
        ref={flatListRef}
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableWithoutFeedback onPress={onCardPress}>
            <Image
              source={{ uri: getAssetsFullUrl(item) }}
              style={styles.image}
            />
          </TouchableWithoutFeedback>
        )}
        onScroll={onScroll}
      />
      <View style={styles.yellowBoxView}>
        <Text
          content={`${currentIndex + 1} / ${images.length}`}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontSmall2}
          style={styles.discountText}
        />
      </View>
    </>
  );
};

export default ImageSlider;
