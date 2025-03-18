import React, { useCallback, useState } from 'react';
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
import { navigate } from '@utils/navUtils';
import { MESSAGE_FEED } from '@constants/screens';
import ComingSoonModal from '@components/ComingSoonModal';
import { getUserStatusColor } from '@utils/commonUtils';
import { useSelector } from 'react-redux';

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

  const [isComingSoonVisible, setIsComingSoonVisible] = useState(false); // State to manage modal visibility

  const { userRatings } = useSelector(state => state?.reducer?.getUserRatingsApi);
  const doubles = !userRatings?.doubles ? 'NR' : String(userRatings?.doubles);
  const singles = !userRatings?.singles ? 'NR': String(userRatings?.singles);
  const skinnySingles = !userRatings?.skinnySingles ? 'NR': String(userRatings?.skinnySingles);

  return (
    <View>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={navigateToMyAccount}
          style={[styles.userImgView, {borderColor: getUserStatusColor(availabilityText)}]}>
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
            onPress={navigateToMyAccount}
            style={[
              styles.leftIconImg,
              { backgroundColor: Color.americanOrange },
            ]}>
            <BlackBatIcon />
          </TouchableOpacity>
        ) : availabilityText === 'Labels.setStatus.OnTheCourts' ? (
          <TouchableOpacity onPress={navigateToMyAccount} style={styles.leftIconImg}>
            <UserXIcon />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={navigateToMyAccount}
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
          <TouchableOpacity onPress={statusPress}>
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall2}
              content={title ?? ''}
              color={Color.white}
            />
          </TouchableOpacity>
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
              content={doubles}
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
              content={singles}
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
              content={skinnySingles}
              color={Color.tabUnselected}
            />
          </View>
        </View>
        <TouchableOpacity
          onPress={() => {
            navigate(MESSAGE_FEED);
          }}>
          <MessageIcon color={Color.white} />
        </TouchableOpacity>
        <View style={styles.marginLeft16} />
        <TouchableOpacity
          onPress={() => {
            setIsComingSoonVisible(true);
          }}>
          <YellowBellIcon color={Color.white} />
        </TouchableOpacity>
      </View>
      <View style={styles.horizontalLine} />
      {/* Coming Soon Modal */}
      <ComingSoonModal
        visible={isComingSoonVisible}
        onRequestClose={() => setIsComingSoonVisible(false)}
      />
    </View>
  );
};

export default TopBar;
