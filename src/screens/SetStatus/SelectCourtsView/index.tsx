import React, { useState } from 'react';
import { View } from 'react-native';
import { FavCourtsList } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import { Labels } from '@constants/labels';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';
import AddCourt from '../AddCourt';
import { useSelector } from 'react-redux';
import { CourtAndTimeListType } from '@enums/ENUM';

const SelectCourtsView = ({ onSelectCourts, onTimeSelect }) => {
  const [showFavouriteCourts, setShowFavouriteCourts] = useState(false);
  const [showAddCourts, setShowAddCourts] = useState(false);
  const [isToggle, setIsToggle] = useState(true);
  const { data } = useSelector(state => state?.reducer?.getFavCourtLocation);
  const { courts } = useSelector(state => state?.reducer?.courts);
  const [selectedCourts, setSelectedCourts] = useState([]);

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
        listData={courts}
        plusButtonClick={() => setShowAddCourts(true)}
        toggleButtonClick={() => handleToggleButton()}
        viewButtonClick={() => setShowFavouriteCourts(true)}
        onSelectCourts={onSelectCourts}
        onTimeSelect={onTimeSelect}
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
          listData={courts}
          handleClose={() => setShowAddCourts(false)}
        />
        : null}
    </View>
  );
};

export default SelectCourtsView;
