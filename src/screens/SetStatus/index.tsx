import React, { useEffect, useState } from 'react';
import Text from '@components/Text';
import {
  ButtonRole,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { View } from 'react-native';
import { Buttons, Labels } from '@constants/labels';
import TabHeader from '@components/TabHeader';
import { createStyles } from './styles';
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
import { useSelector } from 'react-redux';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { CourtAndTimeListType, UserPlayingStatus } from '@enums/ENUM';
import { RootState } from '@redux/store';
import { SetStatusProps } from './SetStatusPlaying/types';
import { getStatusNameById } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import Header from '@components/Header';

const SetStatus = ({ route }: SetStatusProps) => {
  const visible = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.visibility,
  );
  const [tabName, setTab] = useState('');
  const { getAd, advertiseData } = useGetAdvertise();
  const adData = advertiseData?.placements?.placement_1;
  const { updateStatus, getStatus, loading } = useUserStatus();
  const [selectedCourts, setSelectedCourts] = useState([]);
  const [selectedTimes, setSelectedTimes] = useState([]);
  const [selectedPlayingCourt, setSelectedPlayingCourt] = useState('');
  const [saveDisabled, setSaveDisabled] = useState(false);
  const [visibility, setVisibility] = useState<number>(visible);

  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status ?? 0,
  );

  const { theme } = useTheme();
  const styles = createStyles(theme);
  useEffect(() => {
    setVisibility(visible);
  }, [visible]);
  const [currentStep, setCurrentStep] = useState(CourtAndTimeListType.COURTS);
  const userProps = useUserTrackingProps();

  useEffect(() => {
    getStatus();
    // getAd();  // Ad API failing
  }, []);

  useEffect(() => {
    if (route?.params?.fromActionButton) {
      setTab('Labels.setStatus.OnTheCourts');
    } else {
      setTab(getStatusNameById(status));
    }
  }, [status]);

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
    amplitudeTrackEvent(`${itemName} clicked`, userProps, {
      screenName: SET_STATUS,
    });
  };

  const isSaveDisable = () => {
    switch (tabName) {
      case 'Labels.setStatus.LookingToPlay':
        return !selectedCourts?.length || !selectedTimes?.length;
      case 'Labels.setStatus.OnTheCourts':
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
      amplitudeTrackEvent(
        status === UserPlayingStatus.ON_THE_COURT
          ? amplitudeEvents.CHECK_IN
          : amplitudeEvents.SAVE,
        userProps,
        {
          screenName: SET_STATUS,
          status: status,
        },
      );
    };

    switch (tabName) {
      case 'Labels.setStatus.LookingToPlay':
        setCurrentStep(CourtAndTimeListType.TIMES);
        const preferredLocationsId = selectedCourts?.map(court =>
          Number(court?.location_id),
        );
        const preferredTimeId = selectedTimes?.map(time => time?.id);
        const statusPayload = {
          status: UserPlayingStatus.WANT_TO_PLAY,
          preferred_time_id: preferredTimeId,
          preferred_locations_id: preferredLocationsId,
          visibility: visibility,
        };
        commonActions(statusPayload, AVAILABILITY_SET);
        break;
      case 'Labels.setStatus.OnTheCourts':
        commonActions(
          {
            status: UserPlayingStatus.ON_THE_COURT,
            playing_location_id: selectedPlayingCourt?.location_id,
            visibility: visibility,
          },
          HOME_FEED,
        );
        break;
      case 'Labels.setStatus.Resting':
        commonActions({ status: UserPlayingStatus.RESTING }, HOME_FEED);
        break;
      default:
        break;
    }
  };

  const handleOnCourtSelect = court => {
    setSelectedPlayingCourt(court);
  };

  useEffect(() => {
    setSaveDisabled(isSaveDisable());
  }, [selectedPlayingCourt, tabName]);

  const renderContent = (tabName: string) => {
    switch (tabName) {
      case 'Labels.setStatus.Resting':
        return (
          <NotAvailableView
            adData={null}
            status={status}
            handleSave={handleSave}
          />
        );
      case 'Labels.setStatus.LookingToPlay':
        return (
          <SetStatusAvailable
            onSelectCourts={setSelectedCourts}
            onSelectTimes={setSelectedTimes}
            onSave={(courts, times) => {
              setSelectedCourts(courts);
              setSelectedTimes(times);
              handleSave();
            }}
            setVisibility={setVisibility}
            visibility={visibility}
          />
        );
      case 'Labels.setStatus.OnTheCourts':
        return (
          <SetStatusPlaying
            onCourtSelect={handleOnCourtSelect}
            setVisibility={setVisibility}
            visibility={visibility}
          />
        );
      default:
        return null;
    }
  };

  const getNextTitle = () => {
    if (tabName === 'Labels.setStatus.OnTheCourts') {
      return Buttons.SAVE;
    } else if (
      tabName === 'Labels.setStatus.LookingToPlay' &&
      currentStep === CourtAndTimeListType.COURTS
    ) {
      return Buttons.NEXT;
    }
    return Buttons.SAVE;
  };

  return (
    <View style={styles.mainContainer}>
      <CommonSafeAreaView>
        <View style={styles.container}>
          <Header title="Buttons.BACK" goBack={goBack} />
          <View style={styles.headerContainer}>
            <Text
              content={Labels.setStatus.Set_Your_Status}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontMedium3}
              lineHeight={Height.height24}
              style={{ marginLeft: Spacing.medium4 }}
            />
          </View>
          <View style={styles.tabStyle}>
            <TabHeader
              selectedTitle={tabName}
              tabSelectedItem={tabItemPress}
              screenName={SET_STATUS}
              tabHeaders={[
                'Labels.setStatus.Resting',
                'Labels.setStatus.LookingToPlay',
                'Labels.setStatus.OnTheCourts',
              ]}
              fromSetStatus={true}
              containerStyle={{
                height: Spacing.xxLarge1,
                paddingHorizontal: Spacing.small4,
              }}
              style={{
                fontFamily: Fonts.workSansMedium,
                fontSize: FontSizes.fontSmall4,
              }}
            />
          </View>
          <View style={{ flex: 1, paddingHorizontal: Spacing.medium4 }}>
            {renderContent(tabName)}
          </View>
        </View>
        {tabName === 'Labels.setStatus.OnTheCourts' ? (
          <View style={styles.bottomSpace}>
            <View style={styles.footerStyle}>
              <OnboardingFooter
                backTitle={Buttons.CANCEL}
                nextTitle={getNextTitle()}
                onBackPress={() => goBack()}
                onNextPress={() => handleSave()}
                role={ButtonRole.primary}
              />
            </View>
          </View>
        ) : null}
      </CommonSafeAreaView>
    </View>
  );
};

export default SetStatus;
