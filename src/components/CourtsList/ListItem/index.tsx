import React, { useMemo } from 'react';
import {
  FavouriteUnselected,
  FavouriteSelected,
  Location_marker,
} from '@assets/images';
import Card from '@components/Card';
import Text from '@components/Text';
import { Color, Dimension, Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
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
          shouldApplyFavBorder() ? styles.favItemBorder : null,
          { backgroundColor: theme.colors.searchInputBackground },
        ]}>
        <View style={styles.cardContainer}>
          <View style={styles.cardTextItem}>
            <Text
              content={item?.court_name}
              color={theme.colors.text}
              fontSize={FontSizes.fontMedium5}
              fontFamily={Fonts.workSansMedium}
            />
            {!hideDistance && item?.distance_from_loc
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
              : null}

            {item?.court_availability ? (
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
            ) : null}

            {item?.badges ? (
              <View style={styles.badgeContainer}>
                <Text
                  content={item?.badges}
                  color={theme.colors.text}
                  fontSize={FontSizes.fontSmall2}
                  fontFamily={Fonts.sfProRegular}
                />
              </View>
            ) : null}
          </View>
          <View style={styles.iconContainer}>
            {!isBorderSelection && (
              <TouchableOpacity onPress={handlePress}>
                {checkIfFav(item) ? (
                  <FavouriteSelected color={theme.colors.text} />
                ) : (
                  <FavouriteUnselected color={theme.colors.text} />
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

export default ListItem;
