import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import {
  BellIcon,
  BatBall,
  CrossBlackBg,
  RightAngleIcon,
  DefaultUserImg,
} from '@assets/images';
import { styles } from './styles';
import { Fonts, FontSizes } from '@constants/common';

interface props {
  title: string;
  availabilityText: string;
  statusPress?: () => void;
  bellIconPress?: () => void;
  navigateToMyAccount: () => void;
}

const TopBar = ({
  title,
  statusPress,
  bellIconPress,
  availabilityText,
  navigateToMyAccount,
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
        <TouchableOpacity style={styles.bellIconView} onPress={bellIconPress}>
          <BellIcon />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigateToMyAccount()}
          style={styles.userImgView}>
          <DefaultUserImg />
        </TouchableOpacity>
      </View>
      <View style={styles.horizontalLine} />
    </View>
  );
};

export default TopBar;
