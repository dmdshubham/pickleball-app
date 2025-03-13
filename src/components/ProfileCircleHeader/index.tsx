import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { ProfileCircleHeaderProps } from './type';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { CloseYellow, RightArrow } from '@assets/images';
import { FontSizes, HitSlop } from '@constants/common';
import Text from '@components/Text';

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
          content={`${countToShow ? countToShow : profileImages?.length} ${title} `}
          style={[
            styles.titleStyle,
            isPopupHeader ? { fontSize: FontSizes.fontMedium5 } : null,
          ]}>
          <Text
            content={subTitle}
            style={[
              styles.titleStyle,
              styles.subTitleStyle,
              isPopupHeader ? { fontSize: FontSizes.fontMedium5 } : null,
            ]}
          />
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
