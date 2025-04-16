import React from 'react';
import { View, SectionList, ListRenderItemInfo } from 'react-native';
import { ScheduleItemProps, ScheduleSection } from './Types';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { EventTourneyStyles } from '@screens/EventsTourney/styles';
import ScheduleCard from '@components/ScheduleCard';
import styles from './styles';
import { Labels } from '@constants/labels';
import { scheduleData } from '../../data/DummyDataList';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const renderItem = ({ item }: ListRenderItemInfo<ScheduleItemProps>) => (
  <ScheduleCard {...item} />
);

const renderSectionHeader = ({ section }: { section: ScheduleSection }) => (
  <Header
    title={section.month}
    goBack={goBack}
    isShowLeftArrow={false}
    containerStyle={styles.sectionHeader}
  />
);

const MyScheduleScreen = () => {
  return (
    <View style={EventTourneyStyles.container}>
      <CommonSafeAreaView style={EventTourneyStyles.container}>
        <Header
          title={Labels.gameScreen.mySchedule}
          goBack={goBack}
          isShowLeftArrow={false}
          titleStyle={styles.headerTitle}
          containerStyle={styles.headerContainer}
        />
        <SectionList
          sections={scheduleData}
          style={EventTourneyStyles.container}
          ItemSeparatorComponent={() => <View style={styles.separatorView} />}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
        />
      </CommonSafeAreaView>
    </View>
  );
};

export default MyScheduleScreen;
