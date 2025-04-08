/* eslint-disable complexity */
import TabWithIconAndCalendar from '@components/BracketBuilder/UI/Game/TabWithIconAndCalendar';
import Header from '@components/Header';
import { courtTabId, TabId } from '@screens/BracketBuilder/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack } from '@utils/navUtils';
import { useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import { tabsForCourtInfo } from '../../../../data/DummyDataList';
import CourtDetail from './CourtDetails';
import { createStyles } from './styles';
import CourtSchedule from '../CourtSchedule';
import { CourtDetailTabsEnum } from '@enums/ENUM';
import Text from '@components/Text';

const CourtsInfo = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [activeTabId, setActiveTabId] = useState<courtTabId>('details');
  const handleTabPress = (tabId: TabId) => {
    setActiveTabId(tabId);
  };

  const renderTabContent = () => {
    switch (activeTabId) {
      case CourtDetailTabsEnum.details:
        return <CourtDetail />;
      case CourtDetailTabsEnum.schedule:
        return <CourtSchedule />;
      case CourtDetailTabsEnum.chat:
        return (
          <View>
            <Text content="Chat will came here" />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Header goBack={goBack} title={'Buttons.BACK'} />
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
