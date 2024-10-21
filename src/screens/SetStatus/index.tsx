import React, { useEffect, useState } from 'react';
import Text from '@components/Text';
import { ButtonRole, Fonts, FontSizes } from '@constants/common';
import { View } from 'react-native';
import { Buttons, Labels } from '@constants/labels';
import TabHeader from '@components/TabHeader';
import { styles } from './styles';
import { SET_STATUS, AVAILABILITY_SET, HOME_FEED, PADDLE_UNLOCKED } from '@constants/screens';
import OnboardingFooter from '@components/Footer/Onboarding';
import SetStatusAvailable from './SetStatusAvailable';
import SetStatusPlaying from './SetStatusPlaying';
import { goBack, navigate } from '@utils/navUtils';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import NotAvailableView from './NotAvailableView';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useSelector } from 'react-redux';
import { useRecentCourts } from '@redux/hooks/useRecentCourts';

const SetStatus = () => {
  const [tabName, setTab] = useState('');
  const { getAdd, advertiseData } = useGetAdvertise();
  const adData = advertiseData?.placements?.placement_1;
  const { updateStatus, getStatus, loading } = useUserStatus();
  const [selectedCourts, setSelectedCourts] = useState([]);
  const [selectedTimes, setSelectedTimes] = useState([]);
  const [selectedPlayingCourt, setSelectedPlayingCourt] = useState('');
  const [saveDisabled, setSaveDisabled] = useState(false);
  const { status } = useSelector(state => state?.reducer?.userStatus?.status);
  const { paddles } = useSelector(state => state?.reducer?.userStatus?.paddleData);

  const { getRecentCourtsData } = useRecentCourts();

  useEffect(() => {
    getStatus();
    getRecentCourtsData();
  }, []);

  useEffect(() => {
    switch (status) {
    case Labels.setStatus.Want_To_Play:
      setTab(Labels.setStatus.Want_To_Play);
      break;
    case Labels.setStatus.playing:
      setTab(Labels.setStatus.playing);
      break;
    default:
      setTab(Labels.setStatus.Not_Playing);
    }
  }, [status]);

  useEffect(() => {
    if(paddles && paddles.length){
      navigate(PADDLE_UNLOCKED)
    }
  }, [paddles]);

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
  };

  const isSaveDisable = () => {
    switch (tabName) {
    case Labels.setStatus.Want_To_Play:
      return !selectedCourts?.length || !selectedTimes?.length;
    case Labels.setStatus.playing:
      return !selectedPlayingCourt;
    default:
      return false;
    }
  };

  const handleSave = () => {
    const commonActions = (statusPayload: object, navigateTo: string) => {
      updateStatus(statusPayload);
      setTimeout(() => {
        getStatus();
        if(statusPayload.status === Labels.setStatus.playing){
        }
        navigate(navigateTo, { selectedCourts, selectedTimes });
      }, 1000);
    };

    switch (tabName) {
    case Labels.setStatus.Want_To_Play:
      const preferredLocationsId = selectedCourts.map(court =>
        Number(court?.location_id),
      );
      const preferredTimeId = selectedTimes.map(time => time?.id);
      const statusPayload = {
        status: Labels.setStatus.Want_To_Play,
        preferred_time_id: preferredTimeId,
        preferred_locations_id: preferredLocationsId,
      };
      commonActions(statusPayload, AVAILABILITY_SET);
      break;
    case Labels.setStatus.playing:
      commonActions(
        {
          status: Labels.setStatus.playing,
          playing_location_id: selectedPlayingCourt?.location_id,
        },
        HOME_FEED,
      );
      break;
    case Labels.setStatus.Not_Playing:
      commonActions({ status: Labels.setStatus.Not_Playing }, HOME_FEED);
      break;
    default:
      break;
    }
  };

  useEffect(() => {
    getAdd();
  }, []);

  const handleCourtSelection = courts => {
    setSelectedCourts(courts);
  };

  const handleTimeSelection = times => {
    setSelectedTimes(times);
  };

  const handleOnCourtSelect = court => {
    setSelectedPlayingCourt(court);
  };

  useEffect(() => {
    setSaveDisabled(isSaveDisable());
  }, [selectedCourts, selectedTimes, selectedPlayingCourt, tabName]);

  // TODO: need to save the states when courts selected from sectionlist
  const handleOnSaveCourts = (courts) => {
    //setSelectedCourts(courts);
  };

  const renderContent = (tabName: string) => {
    switch (tabName) {
    case Labels.setStatus.Not_Playing:
      return <NotAvailableView adData={null} />;
    case Labels.setStatus.Want_To_Play:
      return (
        <SetStatusAvailable
          onSelectCourts={handleCourtSelection}
          onTimeSelect={handleTimeSelection}
          onSaveCourts={handleOnSaveCourts}
        />
      );
    case Labels.setStatus.playing:
      return <SetStatusPlaying onCourtSelect={handleOnCourtSelect} />;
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
          <View style={styles.bottomSpace}>
            <OnboardingFooter
              isNextDisable={saveDisabled}
              backTitle={Buttons.CANCEL}
              nextTitle={
                tabName === Labels.setStatus.playing
                  ? Buttons.CHECKIN
                  : Buttons.SAVE
              }
              onBackPress={() => goBack()}
              onNextPress={() => handleSave()}
              role={saveDisabled ? ButtonRole.default : ButtonRole.primary}
            />
          </View>
        </View>
      )}
    </>
  );
};

export default SetStatus;
