import React from 'react';
import { View, Image } from 'react-native';
import { createStyles, styles } from './styles';
import { OverlappingProfileCirclesProps } from './type';
import { Dimension } from '@constants/common';
import { ProfileImages } from '../../data/DummyDataList';
import { DefaultUserImg, ProfilePic } from '@assets/images';
import { useTheme } from '@styles/theme/ThemeProvider';

const OverlappingProfileCircles = ({
  images = ProfileImages,
  imageDimension = Dimension.xSmall3,
}: OverlappingProfileCirclesProps) => {
  const displayImages = images.slice(0, 3);
  const hidePercent = 80;
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const calculateViewWidth = () => {
    return (
      imageDimension +
      (imageDimension * (displayImages.length * (100 - hidePercent))) / 100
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
              marginRight: (-imageDimension * hidePercent) / 100,
              zIndex: 3 - index,
            },
          ]}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={{
                height: imageDimension,
                width: imageDimension,
                borderRadius: imageDimension / 2,
              }}
            />
          ) : (
            <ProfilePic height={imageDimension} width={imageDimension} />
          )}
        </View>
      ))}
      {displayImages.length === 0 ? (
        <View style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg />
        </View>
      ) : null}
    </View>
  );
};

export default OverlappingProfileCircles;
