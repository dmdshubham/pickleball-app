import React, { useEffect, useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC, MessageIcon } from '@assets/images';
import { styles } from './styles';
import {
  Color,
  Fonts,
  FontSizes,
  PAYWALL_OFFERINGS,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { isGuestUser } from '@utils/authRoles';
import Superwall from '@superwall/react-native-superwall';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import ComingSoonModal from '@components/ComingSoonModal';
import { fixUserDuprRating, getUserStatusColor } from '@utils/commonUtils';
import { useSelector } from 'react-redux';
import Resting from '@components/Resting';
import LookingToPlay from '@components/LookingToPlay';
import OnTheCourt from '@components/OnTheCourt';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import { usePaywall } from '@hooks/usePaywall';

interface props {
  title: string | undefined;
  availabilityText: string;
  bellIconPress: () => void;
  navigateToMyAccount: () => void;
  imageUrl?: string;
  handleChatPress: () => void;
}

const TopBar = ({
  title,
  bellIconPress,
  availabilityText,
  navigateToMyAccount,
  imageUrl,
  handleChatPress,
}: props) => {
  const isGuestLogin = isGuestUser();
  const [duprSingles, setDuprSingles] = useState<number | null>(null);
  const [duprDoubles, setDuprDoubles] = useState<number | null>(null);
  const [duprSkinnySinglesRating, setDuprSkinnySinglesRating] = useState<
    number | null
  >(null);

  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );

  const [isComingSoonVisible, setIsComingSoonVisible] =
    useState<boolean>(false);
  const { triggerPaywall } = usePaywall();

  useEffect(() => {
    setDuprSingles(
      fixUserDuprRating(
        userData?.dupr_id
          ? userData?.dupr_singles
          : userData?.self_skill_singles?.title,
      ),
    );
    setDuprDoubles(
      fixUserDuprRating(
        userData?.dupr_id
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
  const { currentOffering } = useRevenueCatHook();
  return (
    <View>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={navigateToMyAccount}
          style={styles.subContainer}>
          <View
            style={[
              styles.userImgView,
              !isGuestLogin
                ? { borderColor: getUserStatusColor(availabilityText) }
                : null,
            ]}>
            <Image
              source={imageUrl ? { uri: imageUrl } : CHAT_USER_DEFAULT_PIC}
              resizeMode={ResizeMode.cover}
              style={styles.userImageUrl}
            />
          </View>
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
                color={Color.white}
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
              color={Color.tabUnselected}
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.topBarIcons}
          onPress={async () => {
            // triggerPaywall({
            //   offeringKey: PAYWALL_OFFERINGS.CHAT,
            //   onAlreadySubscribed: () => {
            //     handleChatPress();
            //   },
            // });
            handleChatPress();
          }}>
          <MessageIcon color={Color.white} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.topBarIcons}
          onPress={() => {
            // bellIconPress(); TODO: UNCOMMENT AFTER THE API IS PROVIDED BY THE BE TEAM
            setIsComingSoonVisible(true);
          }}>
          <YellowBellIcon color={Color.white} />
        </TouchableOpacity>
      </View>
      <View style={styles.horizontalLine} />
      <ComingSoonModal
        visible={isComingSoonVisible}
        onRequestClose={() => setIsComingSoonVisible(false)}
      />
    </View>
  );
};

export default TopBar;
