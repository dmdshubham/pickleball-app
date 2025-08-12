import React from 'react';
import { View, Image } from 'react-native';
import { createStyles } from './styles';
import { OverlappingProfileCirclesProps } from './type';
import { CountInt, Dimension } from '@constants/common';
import { ProfileImages } from '../../data/DummyDataList';
import { DefaultUserImg } from '@assets/images';
import { useTheme } from '@styles/theme/ThemeProvider';

const OverlappingProfileCircles = ({
  images = ProfileImages,
  imageDimension = Dimension.xSmall3,
}: OverlappingProfileCirclesProps) => {
  const displayImages = images
    ?.filter(image => image?.length > CountInt.count0)
    ?.slice(CountInt.count0, CountInt.count3);
  const hidePercent = CountInt.count80;
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const calculateViewWidth = () => {
    return (
      imageDimension +
      (imageDimension *
        (displayImages.length * (CountInt.count100 - hidePercent))) /
        CountInt.count100
    );
  };

  return (
    <View style={[styles.container, { width: calculateViewWidth() }]}>
      {displayImages?.map((image, index) => (
        <View
          key={index}
          style={[
            styles.imageWrapper,
            {
              borderRadius: imageDimension,
              marginRight: (-imageDimension * hidePercent) / CountInt.count100,
              zIndex: CountInt.count3 - index,
            },
          ]}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={{
                height: imageDimension,
                width: imageDimension,
                borderRadius: imageDimension / CountInt.count2,
              }}
            />
          ) : (
            <View
              style={[
                styles.imageWrapper,
                styles.defaultImage,
                styles.smallImageWrapper,
                {
                  height: imageDimension,
                  width: imageDimension,
                },
              ]}>
              <DefaultUserImg
                height={imageDimension / CountInt.count2}
                width={imageDimension / CountInt.count2}
              />
            </View>
          )}
        </View>
      ))}
      {displayImages.length === CountInt.count0 ? (
        <View style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg />
        </View>
      ) : null}
    </View>
  );
};

export default OverlappingProfileCircles;
