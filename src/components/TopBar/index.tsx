import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import {
  BellIcon,
  BatBall,
  CrossBlackBg,
  RightAngleIcon,
  DefaultUserImg,
  CrossIcon,
  Search,
  CalendarCircleIcon,
  PlayingStatus,
} from '@assets/images';
import { styles } from './styles';
import { Color, Fonts, FontSizes, ResizeMode } from '@constants/common';
import { Labels } from '@constants/labels';
import { isGuestUser } from '@utils/authRoles';
import UserXIcon from '@assets/images/userX';

interface props {
  title: string | undefined;
  availabilityText: string;
  statusPress?: () => void;
  bellIconPress?: () => void;
  navigateToMyAccount: () => void;
  imageUrl?: string;
  disabled?: boolean;
}

const TopBar = ({
  title,
  statusPress,
  bellIconPress,
  availabilityText,
  navigateToMyAccount,
  imageUrl,
  disabled,
}: props) => {
  const isGuestLogin = isGuestUser();

  return (
    <View>
      <View style={styles.container}>
        <View style={styles.leftIconImg}>
          <UserXIcon/>
        </View>
        <View style={styles.centerView}>
          <Text
            fontFamily={Fonts.workSansRegular}
            fontSize={FontSizes.fontMedium1}
            content={title ?? ''}
          />
          {!isGuestLogin ? 
            <>
              <TouchableOpacity
                onPress={statusPress}
                disabled={disabled}
                style={styles.availabilityView}>
                {
                  availabilityText === Labels.setStatus.Want_To_Play ? (
                    <Search color={Color.black} />
                  ) : availabilityText === Labels.setStatus.playing ? (
                    <PlayingStatus />
                  ) : (
                    <CrossBlackBg />
                  )
                }
                <Text
                  content={availabilityText}
                  fontFamily={Fonts.sfProRegular}
                  fontSize={FontSizes.fontSmall2}
                  style={styles.availabilityTxt}
                />
                <RightAngleIcon />
              </TouchableOpacity>
            </> : null}
        </View>
        <TouchableOpacity style={styles.bellIconView} onPress={bellIconPress}>
          <CalendarCircleIcon />
        </TouchableOpacity>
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
