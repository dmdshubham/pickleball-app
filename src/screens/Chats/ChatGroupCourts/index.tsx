import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import Header from '@components/Header';
import { Labels } from '@constants/labels';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { goBack, navigate } from '@utils/navUtils';
import styles from './styles';
import PlusYellowHeader from '@assets/images/plusYellowHeader';
import CourtsList from '@components/CourtsList';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import {
  ADD_COURT_NAVIGATOR,
  ADD_NEW_COURT,
  CHAT_GROUP_COURTS,
} from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useLocationsByGroupId } from '@redux/hooks/useLocationsByGroupId';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useRoute } from '@react-navigation/native';
import { Length } from '@constants/common';

const ChatGroupCourts = () => {
  const [filteredData, setFilteredData] = useState([]);
  const [favCourtIds, setFavCourtIds] = useState([]);
  const userProps = useUserTrackingProps();
  const { getLocationByGroupIdData, locations, loading } = useLocationsByGroupId();
  const route = useRoute();
  const { parseData } = route.params || {};
  const grpId = parseData?.group_id;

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

  const handleToggleFavourite = (id: string) => {
    if (favCourtIds.includes(id)) {
      setFavCourtIds(favCourtIds.filter(item => item !== id));
    } else {
      setFavCourtIds([...favCourtIds, id]);
    }
  };

  const addCourtPress = () => {
    navigate(ADD_COURT_NAVIGATOR, { screen: ADD_NEW_COURT });
    amplitudeTrackEvent(amplitudeEvents.ADD_COURT, userProps, {
      screenName: CHAT_GROUP_COURTS,
    });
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
              keyExtractor={(item) => item?.location_id?.toString()}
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
    </CommonSafeAreaView>
  );
};

export default ChatGroupCourts;
