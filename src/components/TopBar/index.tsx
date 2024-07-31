import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import {
  Bell_icon,
  Bat_ball,
  Cross_black_bg,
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
}

const TopBar = ({ title, statusPress, bellIconPress, availabilityText }: props) => {
  return (
    <View>
      <View style={styles.container}>
        <View style={styles.leftIconImg}>
          <Bat_ball />
        </View>
        <View style={styles.centerView}>
          <Text
            fontFamily={Fonts.workSansRegular}
            fontSize={FontSizes.fontMedium1}
            content={title}
          />
          <TouchableOpacity onPress={statusPress} style={styles.availabilityView}>
            <Cross_black_bg />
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
          <Bell_icon />
        </TouchableOpacity>
        <View style={styles.userImgView}>
          <DefaultUserImg />
        </View>
      </View>
      <View style={styles.horizontalLine} />
    </View>
  );
};

export default TopBar;
