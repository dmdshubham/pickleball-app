import { View } from 'react-native';
import Header from '@components/Header';
import { Labels } from '@constants/labels';
import { useEffect, useState } from 'react';
import { MapRadius } from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { goBack, navigate } from '@utils/navUtils';
import styles from './styles';
import PlusYellowHeader from '@assets/images/plusYellowHeader';
import CourtsList from '@components/CourtsList';
import { useDispatch } from 'react-redux';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { setCourts } from '@redux/reducers/courtsSlice';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT, CHAT_GROUP_COURTS } from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const ChatGroupCourts = () => {
  const [filteredData, setFilteredData] = useState([]);
  const [favCourtIds, setFavCourtIds] = useState([]);
  const { courtsData, loading, error } = useFetchCourts(MapRadius);
  const userProps = useUserTrackingProps();

  const dispatch = useDispatch();

  useEffect(() => {
    if (courtsData && courtsData.length > 0) {
      setFilteredData(courtsData);
      dispatch(setCourts(courtsData));
    }
  }, [courtsData, dispatch]);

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
        {filteredData.length === 0 && <NoCourtData />}
        <View style={styles.listView}>
          <CourtsList
            filteredData={filteredData}
            handleToggleFavourite={handleToggleFavourite}
            favCourtIds={favCourtIds}
            onPressCall={true}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default ChatGroupCourts;
