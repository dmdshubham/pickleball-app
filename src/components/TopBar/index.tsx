import React, { useEffect, useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC, MessageIcon } from '@assets/images';
import { createStyles } from './styles';
import {
  Color,
  Fonts,
  FontSizes,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { isGuestUser } from '@utils/authRoles';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import { fixUserDuprRating, getUserStatusColor } from '@utils/commonUtils';
import { useSelector } from 'react-redux';
import Resting from '@components/Resting';
import LookingToPlay from '@components/LookingToPlay';
import OnTheCourt from '@components/OnTheCourt';
import { useTheme } from '@styles/theme/ThemeProvider';
import { RootState } from '@redux/store';

interface props {
  title: string | undefined;
  availabilityText: string;
  bellIconPress: () => void;
  navigateToMyAccount: () => void;
  imageUrl?: string;
  handleChatPress: () => void;
  unReadNotification?: number;
}

const TopBar = ({
  title,
  bellIconPress,
  availabilityText,
  navigateToMyAccount,
  imageUrl,
  handleChatPress,
  unReadNotification,
}: props) => {
  const isGuestLogin = isGuestUser();
  const [duprSingles, setDuprSingles] = useState<number | null>(null);
  const [duprDoubles, setDuprDoubles] = useState<number | null>(null);
  const [duprSkinnySinglesRating, setDuprSkinnySinglesRating] = useState<
    number | null
  >(null);
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );

  useEffect(() => {
    setDuprSingles(
      fixUserDuprRating(
        userData?.dupr_singles
          ? userData?.dupr_singles
          : userData?.self_skill_singles?.title,
      ),
    );
    setDuprDoubles(
      fixUserDuprRating(
        userData?.dupr_doubles
          ? userData?.dupr_doubles
          : userData?.self_skill_doubles?.title,
      ),
    );
    setDuprSkinnySinglesRating(
      fixUserDuprRating(
        userData?.skinny_singles_rating
          ? userData.skinny_singles_rating
          : userData?.self_skill_skinny_singles?.title,
      ),
    );
  }, [userData]);

  return (
    <View>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={navigateToMyAccount}
          style={styles.subContainer}>
          {!isGuestLogin ? (
            <View
              style={[
                styles.userImgView,
                { borderColor: getUserStatusColor(availabilityText, theme) },
              ]}>
              <Image
                source={imageUrl ? { uri: imageUrl } : CHAT_USER_DEFAULT_PIC}
                resizeMode={ResizeMode.cover}
                style={styles.userImageUrl}
              />
            </View>
          ) : null}
          <View style={styles.centerView}>
            <View style={styles.directionRow}>
              {!isGuestLogin ? (
                <View
                  style={[
                    styles.extraStyle,
                    {
                      bottom:
                        availabilityText === 'Labels.setStatus.Resting'
                          ? Spacing.xxSmall
                          : Spacing.small3,
                    },
                  ]}>
                  {availabilityText === 'Labels.setStatus.LookingToPlay' ? (
                    <LookingToPlay />
                  ) : availabilityText === 'Labels.setStatus.OnTheCourts' ? (
                    <OnTheCourt />
                  ) : (
                    <Resting />
                  )}
                </View>
              ) : null}
              <Text
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontSmall4}
                content={title ?? ''}
                color={theme.colors.text}
                lineHeight={Spacing.medium4}
              />
            </View>
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontSmall4}
              content={
                !isGuestLogin
                  ? `D: ${duprDoubles}  S: ${duprSingles}  SS: ${duprSkinnySinglesRating}`
                  : 'Labels.homeFeed.Login_Discover'
              }
              color={theme.colors.subHeading}
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.topBarIcons}
          onPress={async () => {
            handleChatPress();
          }}>
          <MessageIcon color={theme.colors.iconColor} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.topBarIcons}
          onPress={() => {
            bellIconPress();
          }}>
          {unReadNotification > 0 ? (
            <View
              style={[
                styles.badges,
                unReadNotification > 99
                  ? { minWidth: Spacing.large4, right: -5 }
                  : null,
              ]}>
              <Text
                content={unReadNotification > 99 ? '99+' : unReadNotification}
                color={theme.colors.textInActive}
                fontSize={FontSizes.fontSize10}
              />
            </View>
          ) : null}
          <YellowBellIcon color={theme.colors.iconColor} />
        </TouchableOpacity>
      </View>
      <View style={styles.horizontalLine} />
    </View>
  );
};

export default TopBar;
