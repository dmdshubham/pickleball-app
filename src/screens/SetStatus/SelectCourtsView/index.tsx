import React, { useState } from 'react';
import { View } from 'react-native';
import { CourtsListSetStatus, FavCourtsList } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import { Labels } from '@constants/labels';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';
import AddCourt from '../AddCourt';
import { SelectCourtsList } from '../../../data/DummyDataList';

const SelectCourtsView = () => {
  const [courtsList, setCourtsList] = useState(CourtsListSetStatus);
  const [showFavouriteCourts, setShowFavouriteCourts] = useState(false);
  const [showAddCourts, setShowAddCourts] = useState(false);
  const [isToggle, setIsToggle] = useState(true);

  const handleToggleButton = () => {
    setIsToggle(!isToggle);
  };

  const handleEditCourt = () =>{
    setShowFavouriteCourts(false);  
    setShowAddCourts(true);
  };
  
  return (
    <View>
      <SelectCourtsTimeView
        heading={Labels.setStatus.Select_Courts}
        listData={courtsList}
        plusButtonClick={() => setShowAddCourts(true)}
        toggleButtonClick={() => handleToggleButton()}
        viewButtonClick={() => setShowFavouriteCourts(true)}
        radioButtonClick={() => { }}
        isToggle={isToggle}
      />
      {showFavouriteCourts ?
        <ModalForCourtAndTimeList
          listData={FavCourtsList}
          heading={Labels.setStatus.Fav_Courts}
          handleClose={() => setShowFavouriteCourts(false)}
          handleEdit={() => handleEditCourt()}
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
