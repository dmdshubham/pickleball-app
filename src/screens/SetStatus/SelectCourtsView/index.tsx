import React, { useState } from 'react';
import { View } from 'react-native';
import { FavCourtsList } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import { Labels } from '@constants/labels';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';

const SelectCourtsView = () => {
  const [courtsList, setCourtsList] = useState(FavCourtsList);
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
      {showFavouriteCourts ?
        <ModalForCourtAndTimeList
          listData={courtsList}
          heading={Labels.setStatus.Fav_Courts}
          handleClose={() => setShowFavouriteCourts(false)}
        />
        : null}
    </View>
  );
};

export default SelectCourtsView;
