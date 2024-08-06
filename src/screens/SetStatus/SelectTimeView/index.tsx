import React, { useState } from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { AvailableTimeSetStatus } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import AvailableTimes from '../AvailableTimesList';

const SelectTimeView = () => {
  const [timeList, setTimeList] = useState(AvailableTimeSetStatus);
  const [showFavouriteCourts, setShowFavouriteCourts] = useState(false);

  return (
    <View style={styles.container}>
      <SelectCourtsTimeView
        heading={Labels.setStatus.Select_Time}
        listData={timeList}
        plusButtonClick={() => { }}
        toggleButtonClick={() => { }}
        viewButtonClick={() => setShowFavouriteCourts(true)}
        radioButtonClick={() => { }}
      />
      {showFavouriteCourts ? <AvailableTimes handleClose={() => setShowFavouriteCourts(false)} /> : null}
    </View>
  );
};

export default SelectTimeView;
