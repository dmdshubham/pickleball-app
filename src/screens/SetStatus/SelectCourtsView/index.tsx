
import React, { useState } from 'react';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View, FlatList } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { PlusBlack, BlackToggle } from '@assets/images';
import { CourtsListSetStatus } from '../../../data/DummyDataList';
import { ListItemProps } from './Types/types';

const SelectCourtsView = () => {
  const [courtsList, setCourtsList] = useState(CourtsListSetStatus);

  const selectCourtsView = () => {
    return (
      <View>
        <View style={styles.selectCourtsView}>
          <Text
            content={Labels.setStatus.Select_Courts}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium5}
          />
          <View style={styles.plusIconView}>
            <PlusBlack />
          </View>
        </View>
        <View style={styles.horizontalLine} />

        <View style={styles.selectCourtsView}>
          <Text
            content={Labels.setStatus.Open_To_Explore}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontSmall4}
          />
          {toggleButtonView()}
        </View>
      </View>
    );
  };

  const toggleButtonView =()=>{
    return(
      <TouchableOpacity style={styles.toggleView}>
        <BlackToggle />
      </TouchableOpacity>
    );
  };

  const courtsListView =() =>{
    return(
      <View>
        <FlatList
          data={courtsList}
          extraData={courtsList} 
          renderItem={({ item, index }: ListItemProps) => renderCourtListItem(item, index)}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.flatlistStyle}
        />
      </View>
    );
  };

  const renderCourtListItem = (item, index) =>{
    return(
      <View>
        { index === 0 ?
          <View style={styles.courtListFirstItem}>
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
          <View style={styles.courtListViewItem}>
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
    <View>
      {selectCourtsView()}
      {courtsListView()}
    </View>
  );
};

export default SelectCourtsView;
