import React, { useMemo, useState } from 'react';
import { FavouriteUnselected, FavouriteSelected } from '@assets/images';
import Card from '@components/Card';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { styles } from '../../../screens/ProfileFavCourts/styles';
import {
  convertMeterToKM,
  getCourtAvailabilityMessage,
  isWithinOpenHours,
} from '@utils/commonUtils';
import { Court } from '../../../types/common';
import { useTranslation } from 'react-i18next';
import { COURT_INFO } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

interface ListItemProps {
  item: Court;
  handleToggleFavourite: (id: string | number) => void;
  favCourtIds: number[];
  selectedItem?: number | null;
  setSelectedItem?: (id: number | null) => void;
  isBorderSelection?: boolean;
}

const ListItem = ({
  item,
  handleToggleFavourite,
  favCourtIds,
  selectedItem,
  setSelectedItem,
  isBorderSelection = false,
}: ListItemProps) => {
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();

  const checkIfFav = (court: Court) => {
    return favCourtIds?.locations
      ? favCourtIds?.locations?.some(
          (location: { location_id: number }) =>
            location?.location_id === court?.location_id,
        )
      : favCourtIds?.includes(court?.location_id);
  };

  const handlePress = () => {
    handleToggleFavourite(item?.location_id);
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
      navigate(COURT_INFO, { courtId: item.location_id });
      amplitudeTrackEvent(`${item?.court_name} clicked`, userProps);
    }
  };

  const shouldApplyFavBorder =
    selectedItem === item?.location_id ||
    favCourtIds?.includes(item?.location_id);

  const courtAvailabilityMessage = useMemo(
    () => item && getCourtAvailabilityMessage(item),
    [item],
  );

  return (
    <TouchableOpacity onPress={toggleSelectedItem}>
      <Card cardStyle={shouldApplyFavBorder ? styles.favItemBorder : null}>
        <View style={styles.cardTextItem}>
          <Text
            content={item?.court_name}
            color={Color.white}
            fontSize={FontSizes.fontMedium5}
            fontFamily={Fonts.workSansMedium}
            style={styles.courtNameText}
          />
          {!isBorderSelection && (
            <TouchableOpacity onPress={handlePress}>
              {checkIfFav(item) ? (
                <FavouriteSelected />
              ) : (
                <FavouriteUnselected />
              )}
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.openUntilContainer}>
          {item?.courts_availabilities?.length > 0 && (
            <Text
              content={`${courtAvailabilityMessage}`}
              links={[
                {
                  text: t('Labels.common.Open'),
                  onPress: () => {},
                  style: {
                    color: courtAvailabilityMessage
                      ? Color.arcticLime
                      : Color.white,
                  },
                },
              ]}
              color={Color.white}
              fontSize={FontSizes.fontMedium3}
              fontFamily={Fonts.workSansMedium}
              style={styles.opensText}
            />
          )}

          {item?.distance_from_loc && (
            <Text
              content={`• ${convertMeterToKM(item?.distance_from_loc)} ${t(
                'Labels.gameScreen.kiloMeter',
              )}`}
              color={Color.white}
              fontSize={FontSizes.fontMedium3}
              fontFamily={Fonts.workSansMedium}
              style={styles.opensText}
            />
          )}
        </View>

        {item?.badges ? (
          <Text
            content={item?.badges}
            color={Color.white}
            fontSize={FontSizes.fontSmall2}
            fontFamily={Fonts.sfProRegular}
          />
        ) : null}
      </Card>
    </TouchableOpacity>
  );
};

export default ListItem;
