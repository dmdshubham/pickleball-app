import React, { useState } from 'react';
import { View } from 'react-native';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import { Labels } from '@constants/labels';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';
import AddCourt from '../AddCourt';
import { useSelector } from 'react-redux';
import { CourtAndTimeListType } from '@enums/ENUM';
import { SetStatusCallbackProps } from '../SelectCourtsTimeView/Types/types';
import { useFetchCombinedCourts } from '@redux/hooks/useFetchCombinedCourts';

const SelectCourtsView = ({
  onSelectCourts,
  onSaveCourts,
  addedCourts,
}: SetStatusCallbackProps) => {
  const [showFavouriteCourts, setShowFavouriteCourts] = useState(false);
  const [showAddCourts, setShowAddCourts] = useState(false);
  const [isToggle, setIsToggle] = useState(true);
  const [selectedCourts, setSelectedCourts] = useState([]);

  const { locations = [] } = useSelector(
    state => state?.reducer?.getFavCourtLocation?.data,
  );
  const { courts = [] } = useSelector(state => state?.reducer?.courts);
  const { recentCourts = [] } = useSelector(
    state => state?.reducer?.recentCourts,
  );
  // not using this data since we added pagination, getting limited data on set status
  // on the basis of this data from add court if select some courts we cannot filter out data
  // may be we need to change the flow where user can select the courts first and then timings
  const { courtsData, loading } = useFetchCombinedCourts();

  const handleToggleButton = () => {
    setIsToggle(!isToggle);
  };

  const handleEditCourt = () => {
    setShowFavouriteCourts(false);
    setShowAddCourts(true);
  };

  const handleSelectCourts = selectedCourts => {
    setSelectedCourts(selectedCourts);
    onSaveCourts(selectedCourts);
    setShowAddCourts(false);
  };

  return (
    <View>
      <SelectCourtsTimeView
        heading={Labels.setStatus.Select_Courts}
        listData={courts}
        plusButtonClick={() => setShowAddCourts(true)}
        toggleButtonClick={handleToggleButton}
        viewButtonClick={() => setShowFavouriteCourts(true)}
        onSelectCourts={onSelectCourts}
        isToggle={isToggle}
        type={CourtAndTimeListType.COURTS}
        addedCourts={addedCourts}
        loading={loading}
      />
      {showFavouriteCourts ? (
        <ModalForCourtAndTimeList
          listData={locations}
          heading={Labels.setStatus.Fav_Courts}
          handleClose={() => setShowFavouriteCourts(false)}
          handleEdit={handleEditCourt}
          type={CourtAndTimeListType.COURTS}
        />
      ) : null}
      {showAddCourts && (
        <AddCourt
          handleClose={() => setShowAddCourts(false)}
          onSaveCourts={handleSelectCourts}
        />
      )}
    </View>
  );
};

export default SelectCourtsView;
