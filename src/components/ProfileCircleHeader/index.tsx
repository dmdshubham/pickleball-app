import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';
import { ProfileCircleHeaderProps } from './type';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { RightArrow } from '@assets/images';

const ProfileCircleHeader: React.FC<ProfileCircleHeaderProps> = ({ ProfileImages, title, subTitle }) => {
  return (
    <View style={styles.container}>
      <OverlappingProfileCircles
        images={ProfileImages}
      />
      <View style={styles.titleContainerStyle}>
        <Text style={styles.titleStyle}>
          {`${ProfileImages.length} ${title}`}
          <Text  style={styles.subTitleStyle}>{subTitle}</Text>
        </Text>
      </View>
      <View style={styles.closeImgStyle}>
        <RightArrow />
      </View>
    </View>
  );
};



export default ProfileCircleHeader;
