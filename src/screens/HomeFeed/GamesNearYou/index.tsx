import React, { useCallback, useEffect, useState } from 'react';
import { View, TouchableOpacity, Linking } from 'react-native';
import { styles } from './styles';
import { CloseYellow, PickleballYellow } from '@assets/images';
import Text from '@components/Text';
import { FontSizes, Fonts, HitSlop } from '@constants/common';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import ListItem from './ListItem/ListItem';
import { closeButtonProps } from './Types/types';
import { useExploreGame } from '@redux/hooks/useExploreGame';
import { useTranslation } from 'react-i18next';
import { changeApiLocationObj } from '../../../models/recentCourtsModel';
import useLocationPermission from '@hooks/useLocationPermission';
import { getCurrentPosition } from '@utils/commonUtils';
import LocationDeniedView from '@components/LocationDeniedView';
import { isiOS } from '@constants/platform';
import { openSettings } from 'react-native-permissions';
import { OPEN_APP_SETTINGS } from '@constants/settingConstants';
import { FlatList } from 'react-native-gesture-handler';

const GamesNearYou = ({ handleClose, onLocationPress }: closeButtonProps) => {
  const { t } = useTranslation();
  const { nearByGameData } = useExploreGame();
  const [location, setLocation] = useState(null);

  const hasPermission = useLocationPermission();

  const fetchLocation = useCallback(async () => {
    try {
      const position = await getCurrentPosition();
      setLocation(position);
    } catch (error) {}
  }, []);

  useEffect(() => {
    if (hasPermission) {
      fetchLocation();
    }
  }, [hasPermission]);

  const handleGoToSetting = () => {
    try {
      if (isiOS) {
        Linking.openURL(OPEN_APP_SETTINGS);
      } else {
        openSettings();
      }
    } catch (error) {}
  };

  const renderLocationCard = ({ item }: any) => {
    const locationDetails = {
      ...item.location,
      total_game_count: item?.games ? item?.games?.length : 0,
    };
    const gameLists = {
      location: locationDetails,
      games: item.games,
    };
    return (
      <ListItem
        item={changeApiLocationObj(locationDetails)}
        onCardPress={() => {
          handleClose();
          onLocationPress(gameLists);
        }}
      />
    );
  };
  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.topHeadingView}>
            <PickleballYellow />
            <View style={styles.headingTitleView}>
              <Text
                content={`${nearByGameData?.total_game_count || ''} ${t('Labels.homeFeed.Games_near_you')}`}
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium5}
              />
              <View style={styles.flexDirRow}>
                <Text
                  content={`${nearByGameData?.total_game_count || ''} ${t('Labels.exploreScreen.Games')}`} // TODO: Needs to be replaced with private game count, API change required
                  fontFamily={Fonts.sfProSemibold}
                  fontSize={FontSizes.fontSmall2}
                />
                <View style={globalStyles.dotSeperator} />
                <Text
                  content={`${nearByGameData?.total_game_count || ''} ${t('Labels.homeFeed.Open_play')}`}
                  fontFamily={Fonts.sfProSemibold}
                  fontSize={FontSizes.fontSmall2}
                />
              </View>
            </View>
            <TouchableOpacity
              onPress={handleClose}
              hitSlop={{
                top: HitSlop.hitSlop30,
                bottom: HitSlop.hitSlop30,
                left: HitSlop.hitSlop50,
                right: HitSlop.hitSlop50,
              }}
              style={styles.closeImgStyle}>
              <CloseYellow />
            </TouchableOpacity>
          </View>
          {!location && (
            <View style={styles.enableLocationContainer}>
              <LocationDeniedView
                handleGoToSetting={handleGoToSetting}
                buttonLabel={'Labels.exploreScreen.AllowAccess'}
              />
            </View>
          )}

          <FlatList
            data={nearByGameData?.locations ?? []}
            extraData={nearByGameData?.location ?? []}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.flatlistStyle}
            style={styles.listMainStyle}
            renderItem={renderLocationCard}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default GamesNearYou;
