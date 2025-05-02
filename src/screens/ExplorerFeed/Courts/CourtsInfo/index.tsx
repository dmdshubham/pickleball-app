/* eslint-disable complexity */
import TabWithIconAndCalendar from '@components/BracketBuilder/UI/Game/TabWithIconAndCalendar';
import Header from '@components/Header';
import { courtTabId, TabId } from '@screens/BracketBuilder/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack, navigate } from '@utils/navUtils';
import { useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import { tabsForCourtInfo } from '../../../../data/DummyDataList';
import CourtDetail from './CourtDetails';
import { createStyles } from './styles';
import CourtSchedule from '../CourtSchedule';
import { CourtDetailTabsEnum } from '@enums/ENUM';
import Text from '@components/Text';
import ComingUp from '@components/ComingUp';
import * as screens from '@constants/screens';
import { CourtsInfoRouteParams } from '../types';
import { RouteProp, useRoute } from '@react-navigation/native';
import CourtEdit from '@assets/images/courtEdit';
import { Timeout } from '@constants/common';
import { Labels } from '@constants/labels';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const CourtsInfo = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const route =
    useRoute<RouteProp<{ params: CourtsInfoRouteParams }, 'params'>>();
  const { courtId } = route.params;

  const [activeTabId, setActiveTabId] = useState<courtTabId>('details');
  const handleTabPress = (tabId: TabId) => {
    setActiveTabId(tabId);
  };
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const [isEditEnable, setIsEditEnable] = useState(false);

  const renderTabContent = () => {
    switch (activeTabId) {
      case CourtDetailTabsEnum.details:
        return <CourtDetail setIsEditEnable={setIsEditEnable} />;
      case CourtDetailTabsEnum.schedule:
        return <CourtSchedule />;
      case CourtDetailTabsEnum.chat:
        return <ComingUp />;
      default:
        return null;
    }
  };

  const handleBack = () => {
    navigate(screens.GAME_FEED);
    setTimeout(() => {
      navigate(screens.EXPLORE_FEED, {
        tabName: Labels.exploreScreen.CourtAndClub,
      });
    }, Timeout.timeout0);
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Header
        goBack={handleBack}
        title={'Buttons.BACK'}
        rightElement={isEditEnable ? <CourtEdit /> : null}
        onPressRightText={() => {
          navigate(screens.ADD_COURT_NAVIGATOR, {
            screen: screens.ADD_NEW_COURT,
            params: { isEdit: true, courtId: courtId },
          });
        }}
      />

      <View style={styles.tabContainer}>
        <TabWithIconAndCalendar
          tabs={tabsForCourtInfo}
          onTabPress={handleTabPress}
          activeTabId={activeTabId}
        />
      </View>
      {renderTabContent()}
    </SafeAreaView>
  );
};

export default CourtsInfo;
