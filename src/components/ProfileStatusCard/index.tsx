import Text from '@components/Text';
import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import Card from '@components/Card';
import { ArrowRight, BlackBatIcon, FavouriteSelected } from '@assets/images';
import { Color, CountInt, Fonts, FontSizes } from '@constants/common';
import { useTranslation } from 'react-i18next';
import UserXIcon from '@assets/images/userX';
import { FriendListProps } from './types';
import { Labels } from '@constants/labels';

const ProfileStatusCard = ({ item }: FriendListProps) => {
  const { t } = useTranslation();
  const doubleRating = '4.323';  // Will change with API data
  const singleRating = '2.453';
  const skinnySingleRating = '0.123';

  const getUserStatus = () => {
    const availabilityText = item.status;

    return (
      <>
        {availabilityText === 'Labels.setStatus.LookingToPlay' ? (
          <TouchableOpacity
            onPress={() => {}}
            style={[
              styles.statusContainer,
              { backgroundColor: Color.americanOrange },
            ]}>
            <BlackBatIcon />
          </TouchableOpacity>
        ) : availabilityText === 'Labels.setStatus.OnTheCourts' ? (
          <TouchableOpacity onPress={() => {}} style={styles.statusContainer}>
            <UserXIcon />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => {}}
            style={[
              styles.statusContainer,
              {
                backgroundColor: Color.statusRed,
              },
            ]}>
            <Text content="||" style={styles.restingTxt} />
          </TouchableOpacity>
        )}
      </>
    );
  };

  const getStatusColor = () => {
    const availabilityText = item.status;
    if (availabilityText === 'Labels.setStatus.LookingToPlay') {
      return Color.americanOrange;
    } else if (availabilityText === 'Labels.setStatus.OnTheCourts') {
      return Color.arcticLime;
    } else return Color.statusRed;
  };

  return (
    <TouchableOpacity onPress={() => {}} style={styles.mainView}>
      <Card>
        <View style={styles.cardContainer}>
          <View style={[styles.circle, { borderColor: getStatusColor() }]}>
            <Image
              source={{
                uri: item.profile_image,
              }}
              style={styles.image}
            />
            <View style={styles.ratingContainer}>{getUserStatus()}</View>
          </View>
          <View style={styles.rightContainer}>
            <View style={styles.topContainer}>
              <View style={styles.nameContainer}>
                <Text
                  content={`${item?.name}`}
                  fontFamily={Fonts.workSansRegular}
                  fontSize={FontSizes.fontSmall4}
                  color={Color.white}
                />
                <Text
                  content={`${item?.address}`}
                  fontFamily={Fonts.workSansRegular}
                  fontSize={FontSizes.fontSmall4}
                  color={Color.aquaMarine1}
                  style={styles.marginTop2}
                />
              </View>
              <FavouriteSelected />
            </View>
            <View style={styles.bottomContainer}>
              <Text
                content={`D: ${doubleRating}  S: ${singleRating}  SS: ${skinnySingleRating}`}
                fontFamily={Fonts.workSansRegular}
                fontSize={FontSizes.fontSmall4}
                color={Color.aquaMarine1}
                style={styles.marginTop4}
              />
              {item?.locations?.length === CountInt.count1 ? (
                <Text
                  content={`${item?.locations[0]}`}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontSmall4}
                  color={Color.white}
                  style={styles.marginTop4}
                  numberOfLines={CountInt.count1}
                />
              ) : (
                <View style={styles.locationContainer}>
                  <Text
                    content={`${item?.locations.length} ${t('Labels.homeFeed.locations')} `}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontSmall4}
                    color={Color.white}
                  />
                  <ArrowRight />
                </View>
              )}
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

export default ProfileStatusCard;
