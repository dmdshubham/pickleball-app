import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import {
  BellIcon,
  BatBall,
  CrossBlackBg,
  RightAngleIcon,
  DefaultUserImg,
} from '@assets/images';
import { styles } from './styles';
import { Fonts, FontSizes, ResizeMode } from '@constants/common';

interface props {
  title: string;
  availabilityText: string;
  statusPress?: () => void;
  bellIconPress?: () => void;
  navigateToMyAccount: () => void;
  imageUrl?: string;
  disabled? : boolean;
}

const TopBar = ({
  title,
  statusPress,
  bellIconPress,
  availabilityText,
  navigateToMyAccount,
  imageUrl,
  disabled
}: props) => {
  return (
    <View>
      <View style={styles.container}>
        <View style={styles.leftIconImg}>
          <BatBall />
        </View>
        <View style={styles.centerView}>
          <Text
            fontFamily={Fonts.workSansRegular}
            fontSize={FontSizes.fontMedium1}
            content={title}
          />
          <TouchableOpacity
            onPress={statusPress}
            disabled={disabled}
            style={styles.availabilityView}>
            <CrossBlackBg />
            <Text
              content={availabilityText}
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontSmall2}
              style={styles.availabilityTxt}
            />
            <RightAngleIcon />
          </TouchableOpacity>
        </View>
        {/* <TouchableOpacity style={styles.bellIconView} onPress={bellIconPress}>
          <BellIcon />
        </TouchableOpacity> */}
        <TouchableOpacity
          onPress={() => navigateToMyAccount()}
          style={styles.userImgView}>
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              resizeMode={ResizeMode.cover}
              style={styles.userImageUrl}
            />
          ) : (
            <DefaultUserImg />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.horizontalLine} />
    </View>
  );
};

export default TopBar;
