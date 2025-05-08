import Text from '@components/Text';
import { Image, View } from 'react-native';
import { styles } from './styles';
import Card from '@components/Card';
import {
  ArrowRight,
  CHAT_USER_DEFAULT_PIC,
  DefaultBoyImg,
  DefaultGirlImg,
  FavouriteSelected,
  Pink_heart,
} from '@assets/images';
import {
  Color,
  CountInt,
  Dimension,
  Fonts,
  FontSizes,
  GenderPrefix,
  Height,
  Width,
} from '@constants/common';
import { useTranslation } from 'react-i18next';
import { FriendListProps } from './types';
import { getUserStatusColor } from '@utils/commonUtils';
import LookingToPlay from '@components/LookingToPlay';
import OnTheCourt from '@components/OnTheCourt';
import Resting from '@components/Resting';
import TouchableOpacity from '@components/Touchable';
import WhiteHeart from '@assets/images/whiteHeart';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import { useState } from 'react';

const ProfileStatusCard = ({
  item,
  onCardPress,
  fromFindNewFriend,
  setSelectedItem,
  setIsShowConfirmation,
}: FriendListProps) => {
  const { t } = useTranslation();
  const getUserStatus = () => {
    const availabilityText = item.status;
    return (
      <>
        {availabilityText === 'Labels.setStatus.LookingToPlay' ? (
          <LookingToPlay />
        ) : availabilityText === 'Labels.setStatus.OnTheCourts' ? (
          <OnTheCourt />
        ) : (
          <Resting />
        )}
      </>
    );
  };

  return (
    <TouchableOpacity onPress={onCardPress} style={styles.mainView}>
      <Card>
        <View style={styles.cardContainer}>
          <View
            style={[
              styles.circle,
              { borderColor: getUserStatusColor(item.status) },
            ]}>
            {item?.profile_image ? (
              <Image
                source={{ uri: item.profile_image }}
                style={styles.image}
              />
            ) : item.gender === GenderPrefix.Male ? (
              <DefaultBoyImg
                height={Dimension.medium1}
                width={Dimension.medium1}
              />
            ) : item.gender === GenderPrefix.Female ? (
              <DefaultGirlImg
                height={Dimension.medium1}
                width={Dimension.medium1}
              />
            ) : (
              <Image source={CHAT_USER_DEFAULT_PIC} style={styles.image} />
            )}

            <View style={styles.ratingContainer}>{getUserStatus()}</View>
          </View>
          <View style={styles.rightContainer}>
            <View style={styles.topContainer}>
              <View style={styles.nameContainer}>
                <Text
                  content={`${item?.name}`}
                  fontFamily={
                    fromFindNewFriend
                      ? Fonts.interRegular
                      : Fonts.workSansRegular
                  }
                  fontSize={FontSizes.fontSmall4}
                  color={Color.white}
                />
                {item?.address ? (
                  <Text
                    content={item?.address}
                    fontFamily={
                      fromFindNewFriend
                        ? Fonts.interRegular
                        : Fonts.workSansRegular
                    }
                    fontSize={FontSizes.fontSmall4}
                    color={fromFindNewFriend ? Color.white : Color.aquaMarine1}
                    style={styles.marginTop2}
                  />
                ) : null}
              </View>
              {item.is_friend ? (
                <View style={[styles.favView, { backgroundColor: Color.pink }]}>
                  <WhiteHeart />
                </View>
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    setSelectedItem(item);
                    setIsShowConfirmation(true);
                  }}
                  style={styles.favView}>
                  <WhiteHeart />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.bottomContainer}>
              <Text
                content={`D: ${item.ratingDoubles ?? item.dupr_doubles}  S: ${item?.ratingSingles ?? item.dupr_singles}  SS: ${item?.ratingSkinnySingles ?? item.dupr_skinny_singles}`}
                fontFamily={
                  fromFindNewFriend ? Fonts.interRegular : Fonts.workSansRegular
                }
                fontSize={FontSizes.fontSmall4}
                color={fromFindNewFriend ? Color.white : Color.aquaMarine1}
                style={styles.marginTop4}
              />
              {!fromFindNewFriend ? (
                item?.location_count === CountInt.count1 ? (
                  <Text
                    content={`${item?.locations?.court_name ?? ''}`}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontSmall4}
                    color={Color.white}
                    style={styles.marginTop4}
                    numberOfLines={CountInt.count1}
                  />
                ) : (
                  <View style={styles.locationContainer}>
                    <Text
                      content={`${item?.location_count} ${t('Labels.homeFeed.locations')} `}
                      fontFamily={Fonts.workSansMedium}
                      fontSize={FontSizes.fontSmall4}
                      color={Color.white}
                    />
                    <ArrowRight />
                  </View>
                )
              ) : null}
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

export default ProfileStatusCard;
