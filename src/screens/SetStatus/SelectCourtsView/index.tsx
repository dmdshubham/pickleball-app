import React, { useState } from 'react';
import { View } from 'react-native';
import { CourtsListSetStatus } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import { Labels } from '@constants/labels';
import FavouriteCourts from '../FavouriteCourts';

const SelectCourtsView = () => {
  const [courtsList, setCourtsList] = useState(CourtsListSetStatus);
  const [showFavouriteCourts, setShowFavouriteCourts] = useState(false);

  return (
    <View>
      <SelectCourtsTimeView
        heading={Labels.setStatus.Select_Courts}
        listData={courtsList}
        plusButtonClick={() => { }}
        toggleButtonClick={() => { }}
        viewButtonClick={() => setShowFavouriteCourts(true)}
        radioButtonClick={() => { }}
      />
      {showFavouriteCourts ? <FavouriteCourts handleClose={() => setShowFavouriteCourts(false)} /> : null}
    </View>
  );
};

export default SelectCourtsView;
