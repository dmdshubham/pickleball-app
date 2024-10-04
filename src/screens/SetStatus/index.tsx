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

const SetStatus = () => {
  const [tabName, setTab] = useState(Labels.setStatus.Not_Playing);
  const { getAdd, advertiseData } = useGetAdvertise();
  const adData = advertiseData?.placements?.placement_1;

  const tabItemPress = (itemName: string) => setTab(itemName);

  const handleSave = () => {
    if (tabName === Labels.setStatus.Want_To_Play) {
      navigate(AVAILABILITY_SET);
    } else if (tabName === Labels.setStatus.playing) {
      navigate(GAME_RESULTS);
    }
  };

  useEffect(() => {
    getAdd();
  }, []);

  return (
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
      {tabName === Labels.setStatus.Not_Playing ? (
        <NotAvailableView adData={adData} />
      ) : tabName === Labels.setStatus.Want_To_Play ? (
        <SetStatusAvailable />
      ) : (
        <SetStatusPlaying />
      )}

      <OnboardingFooter
        backTitle={Buttons.CANCEL}
        nextTitle={
          tabName === Labels.setStatus.playing ? Buttons.CHECKIN : Buttons.SAVE
        }
        onBackPress={() => goBack()}
        onNextPress={() => handleSave()}
      />
    </View>
  );
};

export default SetStatus;
