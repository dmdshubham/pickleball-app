import React, { useState, useRef } from 'react';
import { View, FlatList, Image } from 'react-native';
import { styles } from './styles';
import { ImageSliderProps } from './types';
import { Fonts, FontSizes, windowWidth } from '@constants/common';
import Text from '@components/Text';
import { getAssetsFullUrl } from '@utils/commonUtils';

const ImageSlider: React.FC<ImageSliderProps> = ({ images, imageWidth }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const onScroll = (event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / windowWidth);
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
          <Image 
            source={{ uri: getAssetsFullUrl(item) }} 
            style={[styles.image, {width: imageWidth}]} 
          />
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
