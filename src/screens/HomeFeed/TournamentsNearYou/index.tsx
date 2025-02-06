import React, { useCallback, useEffect, useState } from 'react';
import { View, TouchableOpacity, Linking } from 'react-native';
import { styles } from './styles';
import { CloseYellow, Tournaments_near, TableList } from '@assets/images';
import Text from '@components/Text';
import { Color, FontSizes, Fonts, HitSlop } from '@constants/common';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import ListItem from './ListItem/ListItem';
import { Labels } from '@constants/labels';
import { closeButtonProps } from './Types/types';
import { useGetTournaments } from '@redux/hooks/useGetTournaments';
import { formatDate, getCurrentPosition } from '@utils/commonUtils';
import { DATE_FORMATS } from '@constants/formats';
import { navigate } from '@utils/navUtils';
import { WEBVIEW } from '@constants/screens';
import { isGuestUser } from '@utils/authRoles';
import useLocationPermission from '@hooks/useLocationPermission';
import { isiOS } from '@constants/platform';
import { OPEN_APP_SETTINGS } from '@constants/settingConstants';
import { openSettings } from 'react-native-permissions';
import LocationDeniedView from '@components/LocationDeniedView';
import { Links } from '@constants/links';
import { FlatList } from 'react-native-gesture-handler';

const TournamentsNearYou = ({
  handleCloseTournaments,
  showSignupModal,
}: closeButtonProps) => {
  const { tournamentData } = useGetTournaments();
  const isGuestLogin = isGuestUser();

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

  const registerTournament = (webUrl: string, title: string) => {
    handleCloseTournaments();
    isGuestLogin
      ? showSignupModal()
      : navigate(WEBVIEW, {
          url: webUrl,
          title: Labels.homeFeed.Tournaments_near_you, // TODO: Can use tournament title.
        });
  };

  const getTournamentAddress = item => {
    return `${item.LocationVenue},  ${item.LocationCity}`;
  };
  const renderTournament = ({ item }) => {
    const webUrl = Links.Pickleball_Tournament_Url + item.slug;
    const tournamentObj = {
      title: item.Title ?? '',
      startDate: formatDate(item.TourneyFromDate, DATE_FORMATS.MMMDDYYYY),
      endDate: formatDate(item.TourneyToDate, DATE_FORMATS.MMMDDYYYY),
      address: getTournamentAddress(item),
      logo: item.Logo ?? '',
      detailUrl: webUrl,
    };
    return (
      <ListItem item={tournamentObj} onRegiterPress={registerTournament} />
    );
  };
  return (
    <ModalView onRequestClose={handleCloseTournaments}>
      <View style={globalStyles.centeredView}>
        <View style={[globalStyles.modalView, globalStyles.fullHeightModal]}>
          <View style={styles.topHeadingView}>
            <View style={styles.tourImgView}>
              <Tournaments_near />
              <View style={styles.tableImgView}>
                <TableList />
              </View>
            </View>
            <View style={styles.headingTitleView}>
              <Text
                content={`${tournamentData?.totalRecords ?? 0} ${Labels.homeFeed.Tournaments} ${Labels.homeFeed.NearYou}`}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium5}
                color={Color.arcticLime}
                links={[
                  {
                    text: Labels.homeFeed.NearYou,
                    onPress: () => {},
                    style: {
                      color: Color.white,
                    },
                  },
                ]}
              />
            </View>
            <TouchableOpacity
              onPress={handleCloseTournaments}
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
            data={tournamentData?.tournaments ?? []}
            extraData={tournamentData?.tournaments ?? []}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.flatlistStyle}
            style={styles.listMainStyle}
            renderItem={renderTournament}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default TournamentsNearYou;
