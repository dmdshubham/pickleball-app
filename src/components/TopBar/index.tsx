import React, { useCallback, useEffect, useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { DefaultUserImg, MessageIcon, BlackBatIcon } from '@assets/images';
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
import { SuperwallTypes } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import { navigate } from '@utils/navUtils';
import { MESSAGE_FEED } from '@constants/screens';
import ComingSoonModal from '@components/ComingSoonModal';
import { fixUserDuprRating, getUserStatusColor } from '@utils/commonUtils';
import { useSelector } from 'react-redux';
import Resting from '@components/Resting';
import LookingToPlay from '@components/LookingToPlay';
import OnTheCourt from '@components/OnTheCourt';
import useGetUserProfile from '@redux/hooks/useGetUserProfile';
import { presentPaywall } from '@utils/presentPaywall';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import { useGetUserRatings } from '@redux/hooks/useGetRatings';
import { useFocusEffect } from '@react-navigation/native';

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
  const [duprSingles, setDuprSingles] = useState<number | null>(null);
  const [duprDoubles, setDuprDoubles] = useState<number | null>(null);
  const [duprSkinnySinglesRating, setDuprSkinnySinglesRating] = useState<
    number | null
  >(null);

  const _handleSuperwall = useCallback(() => {
    Superwall.shared.register(SuperwallTypes.CAMPAIGN_TRIGGER);
  }, []);
  const { userData, loading, error } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );

  const [isComingSoonVisible, setIsComingSoonVisible] = useState(false); // State to manage modal visibility
  const { userRatings, getUserRatings } = useGetUserRatings();

  useEffect(() => {
    if (userData?.ratings?.dupr_id) {
      getUserRatings();
    }
  }, [userData?.ratings?.dupr_id]);

  useEffect(() => {
    if (userRatings) {
      setDuprSingles(
        fixUserDuprRating(userRatings?.singles ?? userData?.ratings?.singles),
      );
      setDuprDoubles(
        fixUserDuprRating(userRatings?.doubles ?? userData?.ratings?.doubles),
      );
      setDuprSkinnySinglesRating(
        fixUserDuprRating(userData?.skinny_singles_rating),
      );
    }
  }, [userData, userRatings]);
  const { currentOffering } = useRevenueCatHook();

  return (
    <View>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={navigateToMyAccount}
          style={[
            styles.userImgView,
            { borderColor: getUserStatusColor(availabilityText) },
          ]}>
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              resizeMode={ResizeMode.cover}
              style={styles.userImageUrl}
            />
          ) : (
            <DefaultUserImg height={Spacing.large3} width={Spacing.large3} />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={navigateToMyAccount}
          style={styles.centerView}>
          <View style={styles.directionRow}>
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
            content={`D: ${duprDoubles}  S: ${duprSingles}  SS: ${duprSkinnySinglesRating}`}
            color={Color.tabUnselected}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={async () => {
            // TODO: just for the testing purpose trigger the paywall
            // time being commenting out and actual functionality will add lateron
            // const paywallSuccess = await presentPaywall(currentOffering, PAYWALL_OFFERINGS.CHAT);
            // if (paywallSuccess) {
            // navigate(MESSAGE_FEED);
            setIsComingSoonVisible(true);
            //}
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
