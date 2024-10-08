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
import { convertTo12HourFormat } from '@utils/commonUtils.ts';
import { CourtAndTimeListType } from '@enums/ENUM.ts';
import { useState } from 'react';

const SelectCourtsTimeView = ({
  listData,
  plusButtonClick,
  toggleButtonClick,
  viewButtonClick,
  onSelectCourts,
  onTimeSelect,
  heading,
  isToggle,
  type,
}: SelectCourtsTimeProps) => {
  const [selectedCourts, setSelectedCourts] = useState([]);
  const [selectedTimes, setSelectedTimes] = useState([]);

  // Handle court selection
  const handleCourtSelection = court => {
    const isSelected = selectedCourts.some(
      item => item.court_id === court.court_id,
    );
    let updatedCourts;
    if (isSelected) {
      updatedCourts = selectedCourts.filter(
        item => item.court_id !== court.court_id,
      );
    } else {
      updatedCourts = [
        ...selectedCourts,
        { court_id: court.court_id, court_name: court.court_name },
      ];
    }
    setSelectedCourts(updatedCourts);
    onSelectCourts(updatedCourts);
  };

  // Handle time selection
  const handleTimeSelection = time => {
    const isSelected = selectedTimes.some(
      item => item.id === time.id && item.dow === time.dow,
    );
    let updatedTimes;
    if (isSelected) {
      updatedTimes = selectedTimes.filter(
        item => item.id !== time.id || item.dow !== time.dow,
      );
    } else {
      updatedTimes = [...selectedTimes, { id: time.id, dow: time.dow }];
    }
    setSelectedTimes(updatedTimes);
    onTimeSelect(updatedTimes);
  };

  const handleSelectAll = () => {
    if (type === CourtAndTimeListType.COURTS) {
      const allSelected = selectedCourts.length === listData.length;
      const updatedCourts = allSelected
        ? []
        : listData.map(court => ({
            court_id: court.court_id,
            court_name: court.court_name,
          }));
      setSelectedCourts(updatedCourts);
      onSelectCourts(updatedCourts);
    } else {
      const allSelected = selectedTimes.length === listData.length;
      const updatedTimes = allSelected
        ? []
        : listData.map(time => ({ id: time.id, dow: time.dow }));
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
  const courtsTimeListView = () => {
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
            <TouchableOpacity onPress={viewButtonClick}>
              <Text
                content={Labels.homeFeed.View}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontSmall4}
                style={styles.viewText}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={handleSelectAll}>
            {/* this is to Check if all courts or times are selected, and show the icon accordingly*/}
            {type === CourtAndTimeListType.COURTS ? (
              selectedCourts.length === listData.length ? (
                <RadioSelected />
              ) : (
                <RadioUnseleted />
              )
            ) : selectedTimes.length === listData.length ? (
              <RadioSelected />
            ) : (
              <RadioUnseleted />
            )}
          </TouchableOpacity>
        </View>
        <FlatList
          data={listData}
          extraData={[selectedCourts, selectedTimes]}
          renderItem={({ item, index }: ListItemProps) =>
            renderCourtTimeListItem(item, index, type)
          }
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.flatlistStyle}
          scrollEnabled={false}
        />
      </View>
    );
  };

  // ------ List Item View ------ //
  const renderCourtTimeListItem = (item, index, type) => {
    const isSelected =
      type === CourtAndTimeListType.COURTS
        ? selectedCourts.some(court => court.court_id === item.court_id)
        : selectedTimes.some(
            time => time.id === item.id && time.dow === item.dow,
          );
    return (
      <View key={index} style={styles.courtListViewItem}>
        <Text
          content={
            type === CourtAndTimeListType.COURTS
              ? item.court_name
              : convertTo12HourFormat(`${item.time_from} - ${item.time_to}`)
          }
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
        />
        <TouchableOpacity
          onPress={() =>
            type === CourtAndTimeListType.COURTS
              ? handleCourtSelection(item)
              : handleTimeSelection(item)
          }>
          {isSelected ? <RadioSelected /> : <RadioUnseleted />}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View>
      {selectCourtsView()}
      {courtsTimeListView()}
    </View>
  );
};

export default SelectCourtsTimeView;
