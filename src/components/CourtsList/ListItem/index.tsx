import React, { useMemo } from 'react';
import {
  FavouriteUnselected,
  FavouriteSelected,
  Location_marker,
} from '@assets/images';
import Card from '@components/Card';
import Text from '@components/Text';
import {
  Color,
  Dimension,
  Fonts,
  FontSizes,
  windowWidth,
} from '@constants/common';
import { Image, TouchableOpacity, View } from 'react-native';
import { createStyles } from '../../../screens/ProfileFavCourts/styles';
import {
  getConvertedDistance,
  getCourtAvailabilityMessage,
} from '@utils/commonUtils';
import { Court } from '../../../types/common';
import { useTranslation } from 'react-i18next';
import { COURT_INFO } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { isGuestUser } from '@utils/authRoles';
import { useTheme } from '@styles/theme/ThemeProvider';
import CourtIcon from '@assets/images/court/court';
import Netline from '@assets/images/court/netline';
import Group from '@assets/images/court/group';
import Member from '@assets/images/court/member';

interface ListItemProps {
  item: Court;
  handleToggleFavourite: (id: string | number) => void;
  favCourtIds?: number[];
  selectedItem?: number | null;
  setSelectedItem?: (id: number | null) => void;
  isBorderSelection?: boolean;
  hideDistance?: boolean;
}
const ListItem = ({
  item,
  handleToggleFavourite,
  favCourtIds,
  selectedItem,
  setSelectedItem,
  isBorderSelection = false,
  hideDistance = false,
}: ListItemProps) => {
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();
  const isGuestLogin = isGuestUser();
  const ZERO_MILES = '0.00 miles';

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

  const handlePress = () => {
    if (!isGuestLogin) {
      handleToggleFavourite(item?.location_id);
    }
    if (isGuestLogin) {
      handleToggleFavourite(item?.location_id);
    }
    amplitudeTrackEvent(amplitudeEvents.FAV_CLICKED, userProps);
  };

  const toggleSelectedItem = () => {
    if (isBorderSelection) {
      setSelectedItem
        ? setSelectedItem(
            selectedItem === item?.location_id ? null : item?.location_id,
          )
        : handleToggleFavourite(item?.location_id);
    } else {
      if (!isGuestLogin) {
        navigate(COURT_INFO, {
          courtId: item.location_id,
          isFavoriteCourt: checkIfFav(item),
        });
      }
      if (isGuestLogin) {
        handleToggleFavourite(item?.location_id);
      }
      amplitudeTrackEvent(`${item?.court_name} clicked`, userProps);
    }
  };

  const shouldApplyFavBorder = () => {
    if (Array.isArray(favCourtIds)) {
      if (
        selectedItem === item?.location_id ||
        favCourtIds?.includes(item?.location_id)
      ) {
        return true;
      } else {
        return false;
      }
    }
  };

  const courtAvailabilityMessage = useMemo(
    () => item && getCourtAvailabilityMessage(item),
    [item],
  );

  return (
    <TouchableOpacity onPress={toggleSelectedItem}>
      <Card
        cardStyle={[
          { backgroundColor: theme.colors.findContactBackground, padding: 0 },
        ]}>
        <View style={styles.cardContainer}>
          <View style={{ flexDirection: 'row' }}>
            <View style={styles.cardTextItem}>
              <Text
                content={item?.court_name}
                color={theme.colors.text}
                fontSize={FontSizes.fontSmall4}
                fontFamily={Fonts.workSansMedium}
                style={{ lineHeight: 20 }}
                numberOfLines={1}
              />
              {/* {!hideDistance && item?.distance_from_loc
              ? (() => {
                  const distance = getConvertedDistance(item.distance_from_loc);
                  return distance !== ZERO_MILES ? (
                    <View style={styles.distanceContainer}>
                      <Location_marker
                        color={Color.aquaMarine1}
                        width={Dimension.xxSmall3}
                        height={Dimension.xxSmall3}
                      />
                      <Text
                        content={` ${distance}`}
                        color={Color.aquaMarine1}
                        fontSize={FontSizes.fontSmall4}
                        fontFamily={Fonts.sfProRegular}
                      />
                    </View>
                  ) : null;
                })()
              : null} */}

              {/* {item?.court_availability ? (
              <Text
                content={`${item?.court_availability}`}
                links={[
                  {
                    text: t('Labels.common.Open'),
                    onPress: () => {},
                    style: {
                      color: item?.court_availability
                        ? theme.colors.linkColor
                        : theme.colors.text,
                    },
                  },
                ]}
                color={theme.colors.text}
                fontSize={FontSizes.fontMedium3}
                fontFamily={Fonts.workSansMedium}
                style={styles.opensText}
              />
            ) : null} */}

              {/* {item?.badges ? (
                <View style={styles.badgeContainer}>
                  <Text
                    content={item?.badges}
                    color={theme.colors.text}
                    fontSize={FontSizes.fontSmall2}
                    fontFamily={Fonts.sfProRegular}
                  />
                </View>
              ) : null} */}
            </View>
            {checkIfFav(item) && (
              <View style={styles.iconContainer}>
                <FavouriteSelected
                  width={24}
                  height={24}
                  color={theme.colors.text}
                />
              </View>
            )}
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <View>
              <Image
                source={require('../../../../src/assets/images/court-img.png')}
                style={styles.courtImage}
              />
            </View>
            <View style={{ gap: 6 }}>
              <View style={styles.courtItemContainer}>
                <Group />
                <Text
                  content={'10 Friends playing'}
                  style={styles.playingText}
                />
              </View>
              <View style={styles.courtItemContainer}>
                <CourtIcon />
                <Text
                  content={`${item?.total_courts} Courts`}
                  style={styles.text}
                />
              </View>
              {item?.surface_and_features && (
                <View style={styles.courtItemContainer}>
                  <Netline />
                  <Text
                    content={item?.surface_and_features}
                    style={styles.text}
                  />
                </View>
              )}
              {item?.badges && (
                <View style={styles.courtItemContainer}>
                  <Member />
                  <Text content={item?.badges} style={styles.text} />
                </View>
              )}
            </View>
          </View>
        </View>
        <View style={styles.cardBottom}>
          <View style={styles.footerView}>
            <Location_marker width={20} height={20} color={Color.aquaMarine1} />
            <Text
              content={[item?.city, item?.state, item?.country]
                .filter(Boolean)
                .join(', ')}
              style={styles.text}
            />
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

export default ListItem;
