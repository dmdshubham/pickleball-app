
import React, { useState } from 'react';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View, FlatList } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { PlusBlack } from '@assets/images';
import { AvailableTimeSetStatus } from '../../../data/DummyDataList';
import { ListItemProps } from './Types/types';

const SelectTimeView = () => {
  const [timeList, setTimeList] = useState(AvailableTimeSetStatus);

  const selectTimeView = () => {
    return (
      <View>
        <View style={styles.selectTimeView}>
          <Text
            content={Labels.setStatus.Select_Time}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium5}
          />
          <View style={styles.plusIconView}>
            <PlusBlack />
          </View>
        </View>
        <View style={styles.horizontalLine} />

      </View>
    );
  };

  const timeListView =() =>{
    return(
      <View>
        <FlatList
          data={timeList}
          extraData={timeList} 
          renderItem={({ item, index }: ListItemProps) => renderTimeListItem(item, index)}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.flatlistStyle}
        />
      </View>
    );
  };

  const renderTimeListItem = (item, index) =>{
    return(
      <View>
        { index === 0 ?
          <View style={styles.timeListFirstItem}>
            <View style={styles.listFirstItemView}>
              <Text
                content={item.name}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium1}
              />
              <Text
                content={Labels.homeFeed.View}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontSmall4}
                style={styles.viewText}
              />
            </View>
            <TouchableOpacity style={styles.checkButton} />
          </View>
          :
          <View style={styles.timeListViewItem}>
            <Text
              content={item.name}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
            />
            <TouchableOpacity style={styles.checkButton} />
          </View>
        }
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {selectTimeView()}
      {timeListView()}
    </View>
  );
};

export default SelectTimeView;
