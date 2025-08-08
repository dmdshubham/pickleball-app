/* eslint-disable complexity */
/* eslint-disable indent */
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import {
  FavouriteSelected,
  FindFriendIcon,
  Location_marker,
} from '@assets/images';
import CourtIcon from '@assets/images/court/court';
import Member from '@assets/images/court/member';
import Netline from '@assets/images/court/netline';
import Card from '@components/Card';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Height,
  Length,
  Spacing,
} from '@constants/common';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useTheme } from '@styles/theme/ThemeProvider';
import { isGuestUser } from '@utils/authRoles';
import { navigate } from '@utils/navUtils';
import React, { useMemo } from 'react';
import { Image, View } from 'react-native';
import { createStyles } from '../../../screens/ProfileFavCourts/styles';
import { Court } from '../../../types/common';
import TouchableOpacity from '@components/Touchable';
import * as screens from '@constants/screens';
import { getUserAddress } from '@utils/commonUtils';
import CourtEdit from '@assets/images/courtEdit';
import { CourtType } from '@enums/ENUM';

interface ListItemProps {
  item: Court;
  handleToggleFavourite: (id: string | number) => void;
  favCourtIds?: number[];
  selectedItem?: number | null;
  setSelectedItem?: (id: number | null) => void;
  isBorderSelection?: boolean;
  hideDistance?: boolean;
  isBack?: boolean;
  isEditIcon?: boolean;
  routeFrom?: string;
}
const ListItem = ({
  item,
  handleToggleFavourite,
  favCourtIds,
  selectedItem,
  setSelectedItem,
  isBorderSelection = false,
  isBack = false,
  isEditIcon = false,
  routeFrom,
}: ListItemProps) => {
  const userProps = useUserTrackingProps();
  const isGuestLogin = isGuestUser();

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const checkIfFav = (court: Court) => {
    return favCourtIds?.locations
      ? favCourtIds?.locations?.some(
          (location: { location_id: number }) =>
            location?.location_id === court?.location_id,
        )
      : favCourtIds?.includes(court?.location_id);
  };

  const toggleSelectedItem = () => {
    if (isBorderSelection) {
      setSelectedItem
        ? setSelectedItem(
            selectedItem === item?.location_id ? null : item?.location_id,
          )
        : handleToggleFavourite(item?.location_id);
    } else {
        navigate(screens.COURT_INFO, {
          courtId: item.location_id,
          isFavoriteCourt: checkIfFav(item),
          isBack: isBack,
          routeFrom: routeFrom,
          courtName: item.court_name,
          isClub: item.is_club,
          isCourtPublic: item.type === CourtType.PUBLIC,
        });
      // if (isGuestLogin) {
      //   handleToggleFavourite(item?.location_id);  // No Marking Fav/unFav from card now.
      // }
      amplitudeTrackEvent(`${item?.court_name} clicked`, userProps);
    }
  };

  const totalCourts = useMemo(() => {
    return (
      (item?.number_of_indoor_courts || 0) +
      (item?.number_of_outdoor_courts || 0)
    );
  }, [item?.number_of_indoor_courts, item?.number_of_outdoor_courts]);

  const courtImage = useMemo(() => {
    return item?.photo_link
      ? { uri: item?.photo_link }
      : item?.photos_videos?.[0]?.photo_link
        ? { uri: item?.photos_videos?.[0]?.photo_link }
        : require('../../../../src/assets/images/court-img.png');
  }, [item?.photo_link, item?.photos_videos]);

  return (
    <TouchableOpacity onPress={toggleSelectedItem}>
      <Card cardStyle={styles.overrideCardStyle}>
        <View style={styles.cardContainer}>
          <View style={styles.flexFull}>
            <View style={styles.cardTextItem}>
              <Text
                content={item?.court_name}
                color={theme.colors.text}
                fontSize={FontSizes.fontMedium3}
                fontFamily={Fonts.workSansSemiBold}
                style={styles.courtTitle}
                numberOfLines={Length.length1}
              />
            </View>
            {isEditIcon ? (
              <View style={styles.iconContainer}>
                <CourtEdit colors={theme.colors.primary} />
              </View>
            ) : (
              <>
                {(checkIfFav(item) || item?.is_favorite) && (
                  <View style={styles.iconContainer}>
                    <FavouriteSelected
                      width={Height.height24}
                      height={Height.height24}
                    />
                  </View>
                )}
              </>
            )}
          </View>
          <View style={styles.footerView}>
            <Image source={courtImage} style={styles.courtImage} />
            <View style={{ gap: Spacing.small3 }}>
              <View style={styles.courtItemContainer}>
                <FindFriendIcon
                  color={theme.colors.text}
                  height={Height.height16}
                  width={Height.height20}
                />
                <Text
                  content={`${item?.count_friends_playing || CountInt.count0} Friends playing`}
                  style={styles.playingText}
                />
              </View>
              {totalCourts > Length.length0 && (
                <View style={styles.courtItemContainer}>
                  <CourtIcon color={theme.colors.text} />
                  <Text content={`${totalCourts} Courts`} style={styles.text} />
                </View>
              )}
              {item?.surface_and_features && (
                <View style={styles.courtItemContainer}>
                  <Netline color={theme.colors.text} />
                  <Text
                    content={item?.surface_and_features}
                    style={styles.text}
                  />
                </View>
              )}
              {item?.badges && (
                <View style={styles.courtItemContainer}>
                  <Member color={theme.colors.text} />
                  <Text
                    content={item?.badges}
                    style={styles.text}
                    numberOfLines={Length.length1}
                  />
                </View>
              )}
            </View>
          </View>
        </View>
        {getUserAddress(item) && (
          <View style={styles.cardBottom}>
            <View style={styles.footerView}>
              <Location_marker
                width={Height.height20}
                height={Height.height20}
                color={theme.colors.text}
              />
              <Text
                content={getUserAddress(item)}
                style={styles.text}
                numberOfLines={CountInt.count1}
              />
            </View>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
};

export default ListItem;
