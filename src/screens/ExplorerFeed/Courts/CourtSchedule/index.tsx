import Text from '@components/Text';
import { scheduleCourt } from '../../../../data/DummyDataList';
import React, { useState } from 'react';
import { FlatList, SafeAreaView, ScrollView, View } from 'react-native';
import { styles } from './style';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Percentages,
} from '@constants/common';
import globalStyles from '@styles/globalStyles';
import Button from '@components/Button';
import ComingSoonModal from '@components/ComingSoonModal';

const CourtSchedule = () => {
  const [isComingSoonVisible, setIsComingSoonVisible] = useState(false);
  const renderSchedule = ({ item }) => {
    return (
      <View style={styles.constainerBg}>
        <View style={styles.headerContainer}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={globalStyles.header3}
            content={item.day}
          />
        </View>
        <View style={styles.itemContainer}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={globalStyles.header3}
            content={item.start_time + '- ' + item.end_time}
          />
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={globalStyles.header3}
            content={item.start_time + '- ' + item.end_time}
          />
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={scheduleCourt}
        extraData={scheduleCourt}
        scrollEnabled={true}
        renderItem={renderSchedule}
        contentContainerStyle={{ gap: 12 }}
      />
      <View style={styles.editButtonAlign}>
        <Button
          width={Percentages.percent95}
          title={'Labels.exploreScreen.editSchedule'}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}
          onPress={() => setIsComingSoonVisible(true)}
        />
      </View>

      <ComingSoonModal
        visible={isComingSoonVisible}
        onRequestClose={() => setIsComingSoonVisible(false)}
      />
    </SafeAreaView>
  );
};

export default CourtSchedule;
