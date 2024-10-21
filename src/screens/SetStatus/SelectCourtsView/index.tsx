import React, { useState } from 'react';
import { View } from 'react-native';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import { Labels } from '@constants/labels';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';
import AddCourt from '../AddCourt';
import { useSelector } from 'react-redux';
import { CourtAndTimeListType } from '@enums/ENUM';
import { SetStatusCallbackProps } from '../SelectCourtsTimeView/Types/types';

const SelectCourtsView = ({ onSelectCourts, onSaveCourts }: SetStatusCallbackProps) => {
  const [showFavouriteCourts, setShowFavouriteCourts] = useState(false);
  const [showAddCourts, setShowAddCourts] = useState(false);
  const [isToggle, setIsToggle] = useState(true);
  const [selectedCourts, setSelectedCourts] = useState([]);

  const { locations = [] } = useSelector(
    state => state?.reducer?.getFavCourtLocation?.data,
  );
  const { courts = [] } = useSelector(state => state?.reducer?.courts);
  const { recentCourts = [] } = useSelector(state => state?.reducer?.recentCourts);
  
  const handleToggleButton = () => {
    setIsToggle(!isToggle);
  };

  const handleEditCourt = () => {
    setShowFavouriteCourts(false);
    setShowAddCourts(true);
  };

  const handleSelectCourts = (selectedCourts) => {
    setSelectedCourts(selectedCourts);
    onSaveCourts(selectedCourts);
    setShowAddCourts(false);
  };

  return (
    <View>
      <SelectCourtsTimeView
        heading={'Labels.setStatus.Select_Courts'}
        listData={courts}
        plusButtonClick={() => setShowAddCourts(true)}
        toggleButtonClick={handleToggleButton}
        viewButtonClick={() => setShowFavouriteCourts(true)}
        onSelectCourts={onSelectCourts}
        isToggle={isToggle}
        type={CourtAndTimeListType.COURTS}
      />
      {showFavouriteCourts ? (
        <ModalForCourtAndTimeList
          listData={locations}
          heading={'Labels.setStatus.Fav_Courts'}
          handleClose={() => setShowFavouriteCourts(false)}
          handleEdit={handleEditCourt}
          type={CourtAndTimeListType.COURTS}
        />
      ) : null}
      {showAddCourts && (
        <AddCourt
          favcourts={locations}
          listData={courts}
          recentCourts={recentCourts}
          handleClose={() => setShowAddCourts(false)}
          onSaveCourts={handleSelectCourts}
        />
      )}
    </View>
  );
};

export default SelectCourtsView;
