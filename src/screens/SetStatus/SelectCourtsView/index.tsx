import React, { useState } from 'react';
import { View } from 'react-native';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import { Labels } from '@constants/labels';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';
import AddCourt from '../AddCourt';
import { useSelector } from 'react-redux';
import { CourtAndTimeListType } from '@enums/ENUM';
import { SetStatusCallbackProps } from '../SelectCourtsTimeView/Types/types';

const SelectCourtsView = ({ onSelectCourts }: SetStatusCallbackProps) => {
  const [showFavouriteCourts, setShowFavouriteCourts] = useState(false);
  const [showAddCourts, setShowAddCourts] = useState(false);
  const [isToggle, setIsToggle] = useState(true);

  const { locations = [] } = useSelector(
    state => state?.reducer?.getFavCourtLocation?.data,
  );
  const { courts = [] } = useSelector(state => state?.reducer?.courts);

  const handleToggleButton = () => {
    setIsToggle(!isToggle);
  };

  const handleEditCourt = () => {
    setShowFavouriteCourts(false);
    setShowAddCourts(true);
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
          handleClose={() => setShowAddCourts(false)}
        />
      )}
    </View>
  );
};

export default SelectCourtsView;
