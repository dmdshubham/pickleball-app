import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { styles } from './styles';
import { ProfileCircleHeaderProps } from './type';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { CloseYellow, RightArrow } from '@assets/images';
import { FontSizes, HitSlop } from '@constants/common';

const ProfileCircleHeader = ({
  profileImages,
  title,
  subTitle,
  isPopupHeader,
  onClosePress,
  onPressHeader,
  countToShow,
}: ProfileCircleHeaderProps) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        isPopupHeader ? styles.profileCardAsHeader : styles.profileCard,
      ]}
      onPress={onPressHeader}>
      <OverlappingProfileCircles images={profileImages} />
      <View style={styles.titleContainerStyle}>
        <Text
          style={[
            styles.titleStyle,
            isPopupHeader ? { fontSize: FontSizes.fontMedium5 } : null,
          ]}>
          {`${countToShow ? countToShow : profileImages?.length} ${title} `}
          <Text
            style={[
              styles.titleStyle,
              styles.subTitleStyle,
              isPopupHeader ? { fontSize: FontSizes.fontMedium5 } : null,
            ]}>
            {subTitle}
          </Text>
        </Text>
      </View>
      {isPopupHeader ? (
        <TouchableOpacity
          onPress={onClosePress}
          hitSlop={{
            top: HitSlop.hitSlop30,
            bottom: HitSlop.hitSlop30,
            left: HitSlop.hitSlop50,
            right: HitSlop.hitSlop50,
          }}>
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
