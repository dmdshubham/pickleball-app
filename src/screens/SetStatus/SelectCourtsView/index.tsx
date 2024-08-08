import React, { useState } from 'react';
import { View } from 'react-native';
import { FavCourtsList } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import { Labels } from '@constants/labels';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';
import AddCourt from '../AddCourt';
import { SelectCourtsList } from '../../../data/DummyDataList';

const SelectCourtsView = () => {
  const [courtsList, setCourtsList] = useState(FavCourtsList);
  const [showFavouriteCourts, setShowFavouriteCourts] = useState(false);
  const [showAddCourts, setShowAddCourts] = useState(false);

  return (
    <View>
      <SelectCourtsTimeView
        heading={Labels.setStatus.Select_Courts}
        listData={courtsList}
        plusButtonClick={() => setShowAddCourts(true)}
        toggleButtonClick={() => { }}
        viewButtonClick={() => setShowFavouriteCourts(true)}
        radioButtonClick={() => { }}
      />
      {showFavouriteCourts ?
        <ModalForCourtAndTimeList
          listData={courtsList}
          heading={Labels.setStatus.Fav_Courts}
          handleClose={() => setShowFavouriteCourts(false)}
        />
        : null}
      {showAddCourts ?
        <AddCourt
          listData={SelectCourtsList}
          handleClose={() => setShowAddCourts(false)}
        />
        : null}
    </View>
  );
};

export default SelectCourtsView;
