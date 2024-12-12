import React, { useCallback } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import {
  BellIcon,
  CrossBlackBg,
  RightAngleIcon,
  DefaultUserImg,
  Search,
  CalendarCircleIcon,
  PlayingStatus,
} from '@assets/images';
import { styles } from './styles';
import { Color, Fonts, FontSizes, ResizeMode } from '@constants/common';
import { Labels } from '@constants/labels';
import { isGuestUser } from '@utils/authRoles';
import UserXIcon from '@assets/images/userX';
import Superwall from '@superwall/react-native-superwall';
import { SuperwallTypes } from '@enums/ENUM';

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

  const _handleSuperwall = useCallback(() => {
    Superwall.shared.register(SuperwallTypes.CAMPAIGN_TRIGGER);
  }, []);

  return (
    <View>
      <View style={styles.container}>
        <TouchableOpacity onPress={_handleSuperwall} style={styles.leftIconImg}>
          <UserXIcon/>
        </TouchableOpacity>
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
