import React, { useState } from 'react';
import { View } from 'react-native';
import { CourtsListSetStatus } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import { Labels } from '@constants/labels';

const SelectCourtsView = () => {
  const [courtsList, setCourtsList] = useState(CourtsListSetStatus);

  return (
    <View>
      <SelectCourtsTimeView
        heading={Labels.setStatus.Select_Courts}
        listData={courtsList}
        plusButtonClick={() => { }}
        toggleButtonClick={() => { }}
        viewButtonClick={() => { }}
        radioButtonClick={() => { }}
      />
    </View>
  );
};

export default SelectCourtsView;
