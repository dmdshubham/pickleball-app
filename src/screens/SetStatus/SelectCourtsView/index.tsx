import React, { useState } from 'react';
import { View } from 'react-native';
import { FavCourtsList } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import { Labels } from '@constants/labels';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';
import AddCourt from '../AddCourt';
import { SelectCourtsList } from '../../../data/DummyDataList';
import { useSelector } from 'react-redux';
import { CourtAndTimeListType } from '@enums/ENUM';

const SelectCourtsView = () => {
  const [showFavouriteCourts, setShowFavouriteCourts] = useState(false);
  const [showAddCourts, setShowAddCourts] = useState(false);
  const [isToggle, setIsToggle] = useState(true);
  const { data } = useSelector(state => state?.reducer?.getFavCourtLocation);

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
        listData={data}
        plusButtonClick={() => setShowAddCourts(true)}
        toggleButtonClick={() => handleToggleButton()}
        viewButtonClick={() => setShowFavouriteCourts(true)}
        radioButtonClick={() => { }}
        isToggle={isToggle}
        type={CourtAndTimeListType.COURTS}
      />
      {showFavouriteCourts ?
        <ModalForCourtAndTimeList
          listData={FavCourtsList}
          heading={Labels.setStatus.Fav_Courts}
          handleClose={() => setShowFavouriteCourts(false)}
          handleEdit={() => handleEditCourt()}
          type={CourtAndTimeListType.COURTS}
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
