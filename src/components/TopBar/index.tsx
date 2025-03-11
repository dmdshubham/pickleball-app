import React, { useCallback } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { DefaultUserImg, MessageIcon, BlackBatIcon } from '@assets/images';
import { styles } from './styles';
import {
  Color,
  Fonts,
  FontSizes,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { isGuestUser } from '@utils/authRoles';
import UserXIcon from '@assets/images/userX';
import Superwall from '@superwall/react-native-superwall';
import { SuperwallTypes } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import ColorPalette from '@styles/theme/Palette';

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
            <DefaultUserImg height={Spacing.large1} width={Spacing.large1} />
          )}
        </TouchableOpacity>
        {availabilityText === 'Labels.setStatus.LookingToPlay' ? (
          <TouchableOpacity
            onPress={_handleSuperwall}
            style={[
              styles.leftIconImg,
              { backgroundColor: Color.americanOrange },
            ]}>
            <BlackBatIcon />
          </TouchableOpacity>
        ) : availabilityText === 'Labels.setStatus.OnTheCourts' ? (
          <TouchableOpacity
            onPress={_handleSuperwall}
            style={styles.leftIconImg}>
            <UserXIcon />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={_handleSuperwall}
            style={[
              styles.leftIconImg,

              {
                backgroundColor: ColorPalette.error400,
              },
            ]}>
            <Text content="||" style={styles.restingTxt} />
          </TouchableOpacity>
        )}
        <View style={styles.centerView}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontSmall2}
            content={title ?? ''}
            color={Color.white}
          />
          <View style={styles.directionRow}>
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall2}
              content={'D: '}
              color={Color.tabUnselected}
            />
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall2}
              content={'4.193'}
              color={Color.tabUnselected}
            />
            <View style={globalStyles.marfinLeft8} />
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall2}
              content={'S: '}
              color={Color.tabUnselected}
            />
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall2}
              content={'3.123'}
              color={Color.tabUnselected}
            />
            <View style={globalStyles.marfinLeft8} />
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall2}
              content={'SS: '}
              color={Color.tabUnselected}
            />
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall2}
              content={'0.563'}
              color={Color.tabUnselected}
            />
          </View>
        </View>
        <MessageIcon color={Color.white} />
        <View style={styles.marginLeft16} />
        <YellowBellIcon color={Color.white} />
      </View>
      <View style={styles.horizontalLine} />
    </View>
  );
};

export default TopBar;
