import React, { useState } from 'react';
import { FavouriteUnselected, FavouriteSelected } from '@assets/images';
import Card from '@components/Card';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { styles } from '../../../screens/ProfileFavCourts/styles';
import { isWithinOpenHours } from '@utils/commonUtils';
import { Court } from '../../../types/common';
import { useTranslation } from 'react-i18next';
import { COURT_INFO, CREATE_NEW_GAME } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

interface ListItemProps {
  item: Court;
  handleToggleFavourite: (id: string) => void;
  favCourtIds: object;
  screen?: string;
  selectedItem: number | null;
  setSelectedItem: (id: number | null) => void;
}

const ListItem = ({
  item,
  handleToggleFavourite,
  favCourtIds,
  screen,
  selectedItem,
  setSelectedItem,
}: ListItemProps) => {
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();

  const checkIfFav = (court): boolean => {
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
    if (screen === CREATE_NEW_GAME) {
      setSelectedItem(
        selectedItem === item?.location_id ? null : item?.location_id,
      );
    } else {
      navigate(COURT_INFO, { courtId: item.location_id });
      amplitudeTrackEvent(`${item?.court_name} clicked`, userProps);
    }
  };

  const shouldApplyFavBorder = selectedItem === item?.location_id;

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
          {screen !== CREATE_NEW_GAME && (
            <TouchableOpacity onPress={handlePress}>
              {checkIfFav(item) ? (
                <FavouriteSelected />
              ) : (
                <FavouriteUnselected />
              )}
            </TouchableOpacity>
          )}
        </View>
        {item?.open_hours ? (
          <Text
            content={`${t('Labels.common.Opens')} ${item?.open_hours.monday}`}
            links={[
              {
                text: t('Labels.common.Opens'),
                onPress: () => {},
                style: {
                  color: isWithinOpenHours(item?.open_hours)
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
        ) : null}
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
