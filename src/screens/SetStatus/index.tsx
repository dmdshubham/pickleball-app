import React, { useEffect, useState } from 'react';
import Text from '@components/Text';
import { ButtonRole, Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { Buttons, Labels } from '@constants/labels';
import TabHeader from '@components/TabHeader';
import { styles } from './styles';
import {
  SET_STATUS,
  AVAILABILITY_SET,
  HOME_FEED,
  PADDLE_UNLOCKED,
} from '@constants/screens';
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
import { CrossIcon } from '@assets/images';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeEvents } from '@analytics/amplitudeEvents';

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
  const [currentStep, setCurrentStep] = useState('courts');
  const { getRecentCourtsData } = useRecentCourts();
  const userProps = useUserTrackingProps();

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

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
    amplitudeTrackEvent(`${itemName} clicked`, userProps, {
      screenName: SET_STATUS
    });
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
    const commonActions = async (statusPayload: object, navigateTo: string) => {
      const updateStatusRes = await updateStatus(statusPayload);
      getStatus();
      if (!updateStatusRes?.paddles || !updateStatusRes?.paddles?.length) {
        navigate(navigateTo, { selectedCourts, selectedTimes });
      } else {
        navigate(PADDLE_UNLOCKED);
      }
      amplitudeTrackEvent(status === Labels.setStatus.playing? amplitudeEvents.CHECK_IN : amplitudeEvents.SAVE, userProps, {
        screenName: SET_STATUS,
        status: status
      });
    };

    switch (tabName) {
      case Labels.setStatus.Want_To_Play:
        setCurrentStep('times');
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
  }, [selectedPlayingCourt, tabName]);

  const handleOnSaveCourts = courts => setSelectedCourts(courts);

  const renderContent = (tabName: string) => {
    switch (tabName) {
      case Labels.setStatus.Not_Playing:
        return <NotAvailableView adData={null} />;
      case Labels.setStatus.Want_To_Play:
        return (
          // <SetStatusAvailable
          //   // onSelectCourts={handleCourtSelection}
          //   // onTimeSelect={handleTimeSelection}
          //   // onSaveCourts={handleOnSaveCourts}
          //   // addedCourts={selectedCourts}
          //   //currentStep={currentStep}
          // // onSelectCourts={setSelectedCourts}
          // // onSelectTimes={setSelectedTimes}
          // // selectedCourts={selectedCourts}
          // // selectedTimes={selectedTimes}
          // //onStepChange={setCurrentStep}
          // />
          <SetStatusAvailable
            onSelectCourts={setSelectedCourts}
            onSelectTimes={setSelectedTimes}
            selectedCourts={selectedCourts}
            selectedTimes={selectedTimes}
            onSave={(courts, times) => {
              setSelectedCourts(courts);
              setSelectedTimes(times);
              handleSave(); // Trigger parent save logic
            }}
          />
        );
      case Labels.setStatus.playing:
        return <SetStatusPlaying onCourtSelect={handleOnCourtSelect} />;
      default:
        return null;
    }
  };

  const getNextTitle = () => {
    if (tabName === Labels.setStatus.playing) {
      return Buttons.CHECKIN;
    }
    else if(tabName === Labels.setStatus.Want_To_Play && currentStep === 'courts') {
      return Buttons.NEXT;
    }
    return Buttons.SAVE;
  };

  return (
    <View style={styles.mainContainer}>
      {loading ? (
        <ActivityIndicatorComponent visible={loading} />
      ) : (
        <CommonSafeAreaView>
          <View style={styles.container}>
            <View style={styles.headerContainer}>
              <Text
                content={Labels.setStatus.Set_Your_Status}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontLarge4}
              />
              <TouchableOpacity style={styles.crossIconStyle} onPress={goBack}>
                <CrossIcon />
              </TouchableOpacity>
            </View>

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
            {tabName !== Labels.setStatus.Want_To_Play ?<View style={styles.bottomSpace}>
              <OnboardingFooter
                //isNextDisable={saveDisabled}
                backTitle={Buttons.CANCEL}
                nextTitle={getNextTitle()}
                onBackPress={() => goBack()}
                onNextPress={() => handleSave()}
                role={saveDisabled ? ButtonRole.default : ButtonRole.primary}
              />
            </View>: null}
          </View>
        </CommonSafeAreaView>
      )}
    </View>
  );
};

export default SetStatus;
