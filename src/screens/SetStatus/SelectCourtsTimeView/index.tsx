import Text from '@components/Text';
import { Alignment, Color, Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View, FlatList } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import {
  PlusBlack,
  BlackToggle,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import { ListItemProps, SelectCourtsTimeProps } from './Types/types.ts';
import {
  convertTo12HourFormat,
  getShortDay,
  sortItems,
} from '@utils/commonUtils.ts';
import { CourtAndTimeListType } from '@enums/ENUM.ts';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData/index.tsx';
import { navigate } from '@utils/navUtils.ts';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT } from '@constants/screens.ts';
import ActivityIndicatorComponent from '@components/ActivityIndicator/index.tsx';

const SelectCourtsTimeView = ({
  listData = [],
  plusButtonClick,
  toggleButtonClick,
  viewButtonClick,
  onSelectCourts,
  onTimeSelect,
  heading,
  isToggle,
  type,
  addedCourts,
  loading,
}: SelectCourtsTimeProps) => {
  const [selectedCourts, setSelectedCourts] = useState([]);
  const [selectedTimes, setSelectedTimes] = useState([]);
  const { status } = useSelector(state => state?.reducer?.userStatus);

  useEffect(() => {
    if (addedCourts) {
      setSelectedCourts(addedCourts);
      onSelectCourts && onSelectCourts(addedCourts);
    }
  }, [addedCourts]);

  useEffect(() => {
    if (status?.status === Labels.setStatus.Want_To_Play) {
      if (status?.preferred_locations && listData?.length > 0) {
        // Pre-select courts by filtering listData based on preferred court names
        const courtsFromStore = listData
          .filter(court =>
            status.preferred_locations?.some(
              preferredCourt => preferredCourt?.court_id === court?.court_id,
            ),
          )
          .map(court => ({
            court_id: court?.court_id,
            court_name: court?.court_name,
            location_id: court?.location_id,
          }));

        setSelectedCourts(courtsFromStore);
        onSelectCourts && onSelectCourts(courtsFromStore);
      }

      if (status?.preferred_time && listData?.length > 0) {
        const timesFromStore = listData
          .filter(time =>
            status.preferred_time?.some(
              t =>
                t.dow === time.dow &&
                t.time_from === time.time_from &&
                t.time_to === time.time_to,
            ),
          )
          .map(time => ({
            id: time.id,
            dow: time.dow,
            time_from: time.time_from,
            time_to: time.time_to,
          }));

        setSelectedTimes(timesFromStore);
        onTimeSelect && onTimeSelect(timesFromStore);
      }
    }
  }, [status?.preferred_locations, status?.preferred_time, listData]);

  // Handle court selection
  const handleCourtSelection = court => {
    const isSelected = selectedCourts?.some(
      item => item.court_id === court.court_id,
    );
    let updatedCourts;

    if (isSelected) {
      updatedCourts = selectedCourts?.filter(
        item => item.court_id !== court.court_id,
      );
    } else {
      updatedCourts = [
        ...selectedCourts,
        {
          court_id: court?.court_id,
          court_name: court?.court_name,
          location_id: court?.location_id,
        },
      ];
    }

    setSelectedCourts(updatedCourts);
    onSelectCourts(updatedCourts);
  };

  const handleTimeSelection = time => {
    const isSelected = selectedTimes?.some(
      item => item.id === time.id && item.dow === time.dow,
    );

    let updatedTimes;
    if (isSelected) {
      updatedTimes = selectedTimes?.filter(
        item => !(item.id === time.id && item.dow === time.dow),
      );
    } else {
      updatedTimes = [
        ...selectedTimes,
        {
          id: time?.id,
          dow: time?.dow,
          time_from: time?.time_from,
          time_to: time?.time_to,
        },
      ];
    }

    setSelectedTimes(updatedTimes);
    onTimeSelect(updatedTimes);
  };

  const handleSelectAll = () => {
    if (type === CourtAndTimeListType.COURTS) {
      const allSelected = selectedCourts?.length === listData?.length;
      const updatedCourts = allSelected
        ? []
        : listData?.map(court => ({
          court_id: court.court_id,
          court_name: court.court_name,
          location_id: court?.location_id,
        }));
      setSelectedCourts(updatedCourts);
      onSelectCourts(updatedCourts);
    } else {
      const allSelected = selectedTimes?.length === listData?.length;
      const updatedTimes = allSelected
        ? []
        : listData?.map(time => ({
          id: time?.id,
          dow: time?.dow,
          time_from: time?.time_from,
          time_to: time?.time_to,
        }));
      setSelectedTimes(updatedTimes);
      onTimeSelect(updatedTimes);
    }
  };

  // ------ Heading View ------ //
  const selectCourtsView = () => {
    return (
      <View>
        <View style={styles.selectCourtsView}>
          <Text
            content={heading}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium5}
          />
          <TouchableOpacity
            style={styles.plusIconView}
            onPress={plusButtonClick}>
            <PlusBlack />
          </TouchableOpacity>
        </View>
        <View style={styles.horizontalLine} />
      </View>
    );
  };

  // ------ Toggle Button View ------ //
  const toggleButtonView = () => {
    return (
      <TouchableOpacity
        onPress={toggleButtonClick}
        style={[
          styles.toggleView,
          { backgroundColor: isToggle ? Color.arcticLime : Color.lightGrey },
        ]}>
        <View
          style={{
            alignItems: isToggle ? Alignment.flex_end : Alignment.flex_start,
          }}>
          <BlackToggle />
        </View>
      </TouchableOpacity>
    );
  };

  // ------ List View ------ //
  // eslint-disable-next-line complexity
  const courtsTimeListView = () => {
    const sortedListData =
      type === CourtAndTimeListType.COURTS
        ? sortItems([...listData], selectedCourts)
        : listData;

    return (
      <View>
        <View style={styles.courtListFirstItem}>
          <View style={styles.listFirstItemView}>
            <Text
              content={
                type === CourtAndTimeListType.COURTS
                  ? Labels.setStatus.All_Fav_Courts
                  : Labels.setStatus.All_Available_Times
              }
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
            />
            <TouchableOpacity
              onPress={() => {
                viewButtonClick();            
              }}
            >
              <Text
                content={Labels.homeFeed.View}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontSmall4}
                style={styles.viewText}
                color={Color.arcticLime}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={handleSelectAll}>
            {/* Check if all courts or times are selected, and show the icon accordingly */}
            {(() => {
              switch (type) {
              case CourtAndTimeListType.COURTS:
                return listData?.length > 0 && selectedCourts?.length === listData?.length ? (
                  <RadioSelected />
                ) : (
                  <RadioUnseleted />
                );
              case CourtAndTimeListType.TIMES:
                return listData?.length > 0 && selectedTimes?.length === listData?.length ? (
                  <RadioSelected />
                ) : (
                  <RadioUnseleted />
                );
              default:
                return <RadioUnseleted />;
              }
            })()}
          </TouchableOpacity>
        </View>
        {type === CourtAndTimeListType.TIMES && (
          <View style={styles.courtListViewItem}>
            {/* TODO: time being commenting this anytime option           
            <Text
              content={'Labels.setStatus.Anytime'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.courtName}
            /> */}
            {/** TODO: for anytime selection works need BE changes to be done */}
            {/* <TouchableOpacity onPress={() => {}}> */}
            {/* {isAnytimeSelected ? <RadioSelected /> : <RadioUnseleted />} */}
            {/* <RadioUnseleted />
            </TouchableOpacity> */}
          </View>
        )}
        {/* Conditional rendering for no data */}
        {type === CourtAndTimeListType.COURTS && listData.length === 0 ? (
          <View style={styles.noCourts}>
            <NoCourtData addCourtPress={addCourtPress} />
          </View>
        ) : type === CourtAndTimeListType.TIMES && listData.length === 0 ? (
          <View style={styles.noTimes}>
            <Text
              content='Labels.setStatus.Add_Availibilities_Note'
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.noteText}
            />
          </View>
        ) : (
          <FlatList
            data={
              type === CourtAndTimeListType.COURTS
                ? (sortedListData || []).slice(0, 5)
                : listData || []
            }
            extraData={[selectedCourts, selectedTimes]}
            renderItem={({ item, index }: ListItemProps) =>
              renderCourtTimeListItem(item, index, type)
            }
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.flatlistStyle}
            scrollEnabled={false}
          />
        )}
      </View>
    );
  };

  const addCourtPress = () => {
    navigate(ADD_COURT_NAVIGATOR, {
      screen: ADD_NEW_COURT,
    });
  };

  // ------ List Item View ------ //
  const renderCourtTimeListItem = (item, index, type) => {
    const isSelected =
      type === CourtAndTimeListType.COURTS
        ? selectedCourts?.some(court => court.court_id === item.court_id)
        : selectedTimes?.some(
          time => time.id === item.id && time.dow === item.dow,
        );
    return (
      <TouchableOpacity
        onPress={() =>
          type === CourtAndTimeListType.COURTS
            ? handleCourtSelection(item)
            : handleTimeSelection(item)
        }>
        <View key={index} style={styles.courtListViewItem}>
          <Text
            content={
              type === CourtAndTimeListType.COURTS
                ? item.court_name
                : `${getShortDay(item?.dow)} ${convertTo12HourFormat(`${item.time_from} - ${item.time_to}`)}`
            }
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.courtName}
          />
       
          {isSelected ? <RadioSelected /> : <RadioUnseleted />}
        </View>
      </TouchableOpacity>

    );
  };

  return (
    <View>
      {loading && <ActivityIndicatorComponent visible={loading} />}
      {selectCourtsView()}
      {courtsTimeListView()}
    </View>
  );
};

export default SelectCourtsTimeView;
