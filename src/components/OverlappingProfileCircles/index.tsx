import React from 'react';
import { View, Image } from 'react-native';
import { styles } from './styles';
import { OverlappingProfileCirclesProps } from './type';
import { Dimension } from '@constants/common';
import { ProfileImages } from '../../data/DummyDataList';
import { DefaultUserImg } from '@assets/images';
import { getAssetsFullUrl } from '@utils/commonUtils';

const OverlappingProfileCircles = ({
  images = ProfileImages,
  imageDimension = Dimension.xSmall3,
}: OverlappingProfileCirclesProps) => {
  const displayImages = images.slice(0, 3);
  const hidePercent = 80;
  const calculateViewWidth = () => {
    return (
      imageDimension +
      (imageDimension * (displayImages.length * (100 - hidePercent))) / 100
    );
  };

  const showDefaultImage = () => (
    <View style={[styles.imageWrapper, styles.defaultImage]}>
      <DefaultUserImg />
    </View>
  );
  return (
    <View style={[styles.container, { width: calculateViewWidth() }]}>
      {displayImages?.map((image, index) =>
          <View
            key={index}
            style={[
              styles.imageWrapper,
              {
                borderRadius: imageDimension / 2,
                marginRight: (-imageDimension * hidePercent) / 100,
                zIndex: 3 - index,
              },
            ]}>
            <Image
              source={{ uri: getAssetsFullUrl(image) }}
              style={{
                height: imageDimension,
                width: imageDimension,
                borderRadius: imageDimension / 2,
              }}
            />
          </View>
      )}
      {displayImages.length === 0 ? 
        <View style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg  />
        </View> : null
      }
    </View>
  );
};

export default OverlappingProfileCircles;
