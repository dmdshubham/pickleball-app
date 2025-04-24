import React, { useCallback, useEffect, useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { DefaultBoyImg, DefaultGirlImg, MessageIcon } from '@assets/images';
import { styles } from './styles';
import {
  Color,
  Fonts,
  FontSizes,
  GenderPrefix,
  PAYWALL_OFFERINGS,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { isGuestUser } from '@utils/authRoles';
import Superwall from '@superwall/react-native-superwall';
import { SuperwallTypes } from '@enums/ENUM';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import { navigate } from '@utils/navUtils';
import { MESSAGE_FEED } from '@constants/screens';
import ComingSoonModal from '@components/ComingSoonModal';
import { fixUserDuprRating, getUserStatusColor } from '@utils/commonUtils';
import { useSelector } from 'react-redux';
import Resting from '@components/Resting';
import LookingToPlay from '@components/LookingToPlay';
import OnTheCourt from '@components/OnTheCourt';
import { presentPaywall } from '@utils/presentPaywall';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import { useGetUserRatings } from '@redux/hooks/useGetRatings';
import { useLookupRatings } from '@screens/HomeFeed/YourProfile/hooks/useLookupRatings';

interface props {
  title: string | undefined;
  availabilityText: string;
  statusPress?: () => void;
  bellIconPress?: () => void;
  navigateToMyAccount: () => void;
  imageUrl?: string;
  disabled?: boolean;
  gender?: string;
}

const TopBar = ({
  title,
  statusPress,
  bellIconPress,
  availabilityText,
  navigateToMyAccount,
  imageUrl,
  disabled,
  gender
}: props) => {
  const isGuestLogin = isGuestUser();
  const [duprSingles, setDuprSingles] = useState<number | null>(null);
  const [duprDoubles, setDuprDoubles] = useState<number | null>(null);
  const [duprSkinnySinglesRating, setDuprSkinnySinglesRating] = useState<
    number | null
  >(null);
  const [selfSingles, setSelfSingles] = useState<number | null>(null);
  const [selfDoubles, setSelfDoubles] = useState<number | null>(null);
  const [selfSkinnySinglesRating, setSelfSkinnySinglesRating] = useState<
    number | null
  >(null);
  const { lookUpRatings, getRatings } = useLookupRatings();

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
    } else {
      getRatings()
    }
  }, [userData?.ratings?.dupr_id]);
  useEffect(() =>{
    lookUpRatings?.map(item => {
      // console.log('111111111',item?.id,userData?.self_skill_doubles_id );
      // console.log('222222222',item?.id,userData?.self_skill_singles_id );
      // console.log('33333333333',item?.id,userData?.self_skill_skinny_singles_id );
      // console.log('itemmmmmmmm',lookUpRatings );
      switch(true) {
        
        case item?.id == userData?.self_skill_doubles_id :
          setSelfDoubles(item?.title);
          
          case item?.id == userData?.self_skill_singles_id:
            setSelfSingles(item?.title);
            case item?.id == userData?.self_skill_skinny_singles_id:

            setSelfSkinnySinglesRating(item?.title)
        }
      
    });
  },[lookUpRatings])
  
  useEffect(() => {
    if (userRatings ||lookUpRatings) {
      setDuprSingles(
        fixUserDuprRating(userRatings?.singles ?? selfSingles),
      );
      setDuprDoubles(
        fixUserDuprRating(userRatings?.doubles ?? selfDoubles),
      );
      setDuprSkinnySinglesRating(
        fixUserDuprRating(userData?.skinny_singles_rating ?? selfSkinnySinglesRating ),
      );
    }
  }, [userData, userRatings,lookUpRatings, selfSingles]);
  const { currentOffering } = useRevenueCatHook();
  return (
    <View>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={navigateToMyAccount}
          style={[
            styles.userImgView,
            !isGuestLogin ? { borderColor: getUserStatusColor(availabilityText) } : null,
          ]}>
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              resizeMode={ResizeMode.cover}
              style={styles.userImageUrl}
            />
          ) :
          gender === GenderPrefix.Female ? (
            <DefaultGirlImg height={Spacing.xLarge1} width={Spacing.xLarge1}/>
          ) : (
            <DefaultBoyImg height={Spacing.xLarge1} width={Spacing.xLarge1}/>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={navigateToMyAccount}
          style={styles.centerView}>
          <View style={styles.directionRow}>
            {!isGuestLogin ? 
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
            </View> : null}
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
            content={!isGuestLogin ? 
              `D: ${duprDoubles}  S: ${duprSingles}  SS: ${duprSkinnySinglesRating}` :
              'Labels.homeFeed.Login_Discover'
            }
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
