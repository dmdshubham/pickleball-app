import React, { useEffect, useState } from 'react';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { View } from 'react-native';
import { Buttons, Labels } from '@constants/labels';
import TabHeader from '@components/TabHeader';
import { styles } from './styles';
import { SET_STATUS, AVAILABILITY_SET, GAME_RESULTS } from '@constants/screens';
import OnboardingFooter from '@components/Footer/Onboarding';
import SetStatusAvailable from './SetStatusAvailable';
import SetStatusPlaying from './SetStatusPlaying';
import { goBack, navigate } from '@utils/navUtils';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import NotAvailableView from './NotAvailableView';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const SetStatus = () => {
  const [tabName, setTab] = useState(Labels.setStatus.Not_Playing);
  const { getAdd, advertiseData } = useGetAdvertise();
  const adData = advertiseData?.placements?.placement_1;
  const { updateStatus, getStatus, loading } = useUserStatus();
  const [selectedCourts, setSelectedCourts] = useState([]);
  const [selectedTimes, setSelectedTimes] = useState([]);

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
  };

  useEffect(() => {
    getStatus();
  }, []);

  const handleSave = () => {
    if (tabName === Labels.setStatus.Want_To_Play) {
      const preferredLocationsId = selectedCourts.map(court => Number(court?.court_id));
      const preferredTimeId = selectedTimes.map(time => time?.id);
  
      const statusPayload = {
        status: Labels.setStatus.Want_To_Play,
        preferred_time_id: preferredTimeId,
        preferred_locations_id: preferredLocationsId,
      };

      updateStatus(statusPayload);
      navigate(AVAILABILITY_SET, {selectedCourts:selectedCourts, selectedTimes: selectedTimes});
    } else if (tabName === Labels.setStatus.playing) {
      navigate(GAME_RESULTS);
    } else if (tabName === Labels.setStatus.Not_Playing) {
      updateStatus({ status: Labels.setStatus.Not_Playing });
    }
  };

  useEffect(() => {
    getAdd();
  }, []);

  const handleCourtSelection = (courts) => {
    setSelectedCourts(courts);
  };

  const handleTimeSelection = (times) => {
    setSelectedTimes(times);
  };

  const renderContent = (tabName: string) => {
    switch (tabName) {
    case Labels.setStatus.Not_Playing:
      return <NotAvailableView adData={null} />;
    case Labels.setStatus.Want_To_Play:
      return <SetStatusAvailable 
        onSelectCourts={handleCourtSelection} 
        onTimeSelect={handleTimeSelection}
      />;
    case Labels.setStatus.playing:
      return <SetStatusPlaying />;
    default:
      return null;
    }
  };

  return (
    <>
      {loading ? (
        <ActivityIndicatorComponent visible={loading} />
      ) : (
        <View style={styles.container}>
          <Text
            content={Labels.setStatus.Set_Your_Status}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge4}
            style={styles.setLoc}
          />
          <View style={styles.tabStyle}>
            <TabHeader
              selectedTitle={tabName}
              tabSelectedItem={tabItemPress}
              screenName={SET_STATUS}
              tabHeaders={[
                Labels.setStatus.Not_Playing,
                Labels.setStatus.Want_To_Play,
                Labels.setStatus.playing,
              ]}
              fromSetStatus={true}
            />
          </View>
          {renderContent(tabName)}
          <OnboardingFooter
            backTitle={Buttons.CANCEL}
            nextTitle={
              tabName === Labels.setStatus.playing
                ? Buttons.CHECKIN
                : Buttons.SAVE
            }
            onBackPress={() => goBack()}
            onNextPress={() => handleSave()}
          />
        </View>
      )}
    </>
  );
};

export default SetStatus;
