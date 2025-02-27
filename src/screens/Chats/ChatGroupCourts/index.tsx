import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import Header from '@components/Header';
import { Labels } from '@constants/labels';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { goBack, navigate, replace } from '@utils/navUtils';
import styles from './styles';
import PlusYellowHeader from '@assets/images/plusYellowHeader';
import CourtsList from '@components/CourtsList';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import {
  ADD_COURT_NAVIGATOR,
  ADD_NEW_COURT,
  CHAT_GROUP_COURTS,
  LOGIN_WELCOME,
} from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useLocationsByGroupId } from '@redux/hooks/useLocationsByGroupId';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useRoute } from '@react-navigation/native';
import { Length, ToastEnumType } from '@constants/common';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { ShowGlobalToast } from '@utils/toastProvider';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import SignUpModal from '@components/SignUpModal';
import { unAuthUser } from '@redux/reducers/authRoles';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { isGuestUser } from '@utils/authRoles';

const ChatGroupCourts = () => {
  const [filteredData, setFilteredData] = useState([]);
  const [favCourtIds, setFavCourtIds] = useState([]);
  const userProps = useUserTrackingProps();
  const { getLocationByGroupIdData, locations, loading } =
    useLocationsByGroupId();
  const route = useRoute();
  const { parseData } = route.params || {};
  const grpId = parseData?.group_id;
  const { favCourtData, getFavCourt, toggleFavourite } = useFavCourtLocation();
  const [showSignUpModal, setShowSignUpModal] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();
  const isGuestLogin = isGuestUser();

  useEffect(() => {
    getLocationByGroupIdData(grpId);
  }, [grpId]);

  useEffect(() => {
    if (locations?.locations && locations?.locations?.length > 0) {
      setFilteredData(locations?.locations);
    } else {
      setFilteredData([]);
    }
  }, [locations?.locations]);

  useEffect(() => {
    if (!isGuestLogin) {
      getFavCourt();
    }
  }, []);

  useEffect(() => {
    if (favCourtData?.data?.locations) {
      const locationIds = favCourtData.data.locations.map(
        (location: { location_id: number }) => location?.location_id,
      );
      setFavCourtIds(locationIds);
    }
  }, [favCourtData?.data?.locations]);

  const handleToggleFavourite = (id: string) => {
    if (isGuestLogin) {
      setShowSignUpModal(true);
    } else {
      setFavCourtIds(prevFavCourtIds => {
        if (prevFavCourtIds.includes(id)) {
          const updatedFavCourtIds = prevFavCourtIds.filter(item => item !== id);
          toggleFavourite(updatedFavCourtIds);
          return updatedFavCourtIds;
        } else {
          if (favCourtIds.length === Length.length5) {
            ShowGlobalToast(
              API_ERROR_RESPONSE.FAV_COURT_ERROR,
              ToastEnumType.error,
            );
            return prevFavCourtIds;
          }
          const FavCourtsIds = [...prevFavCourtIds, id];
          toggleFavourite(FavCourtsIds);
          return FavCourtsIds;
        }
      });
    }
  };

  const addCourtPress = () => {
    navigate(ADD_COURT_NAVIGATOR, { screen: ADD_NEW_COURT });
    amplitudeTrackEvent(amplitudeEvents.ADD_COURT, userProps, {
      screenName: CHAT_GROUP_COURTS,
    });
  };

  const _handleSignUp = () => {
    setShowSignUpModal(false);
    replace(LOGIN_WELCOME);
    dispatch(unAuthUser());
  };

  return (
    <CommonSafeAreaView>
      <Header
        goBack={() => goBack()}
        title={Labels.exploreScreen.Courts}
        titleStyle={styles.title}
        rightElement={<PlusYellowHeader />}
        onPressRightText={() => addCourtPress()}
      />

      <View style={styles.subContainer}>
        {loading ? (
          <ActivityIndicatorComponent visible={loading} />
        ) : filteredData.length === Length.length0 ? (
          <NoCourtData />
        ) : (
          <View style={styles.paddingH12}>
            <FlatList
              data={filteredData}
              keyExtractor={item => item?.location_id?.toString()}
              renderItem={({ item }) => (
                <CourtsList
                  filteredData={[item]}
                  handleToggleFavourite={handleToggleFavourite}
                  favCourtIds={favCourtIds}
                  onPressCall={true}
                />
              )}
            />
          </View>
        )}
      </View>
      {showSignUpModal && (
        <SignUpModal
          handleClose={() => setShowSignUpModal(false)}
          handleSignUp={_handleSignUp}
        />
      )}
    </CommonSafeAreaView>
  );
};

export default ChatGroupCourts;