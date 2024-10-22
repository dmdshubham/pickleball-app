import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { ProfileCircleHeaderProps } from './type';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { CloseYellow, RightArrow } from '@assets/images';
import Text from '@components/Text';

const ProfileCircleHeader = ({
  ProfileImages,
  title,
  subTitle,
  isPopupHeader,
  onClosePress,
  onPressHeader,
}: ProfileCircleHeaderProps) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        isPopupHeader ? styles.profileCardAsHeader : styles.profileCard,
      ]}
      onPress={onPressHeader}>
      <OverlappingProfileCircles images={ProfileImages} />
      <View style={styles.titleContainerStyle}>
        <Text
          content={`${ProfileImages.length} ${title} `}
          style={styles.titleStyle}
        />
        <Text style={styles.subTitleStyle} content={subTitle} />
      </View>
      {isPopupHeader ? (
        <TouchableOpacity onPress={onClosePress}>
          <CloseYellow />
        </TouchableOpacity>
      ) : (
        <View style={styles.closeImgStyle}>
          <RightArrow />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default ProfileCircleHeader;
