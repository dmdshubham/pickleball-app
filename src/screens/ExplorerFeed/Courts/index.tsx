import { View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Labels, Buttons } from '../../../constants/labels';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { ADD_COURT_NAVIGATOR } from '@constants/screens';
import { FilterImg } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import { FontSizes, Fonts } from '../../../constants/common';
import { styles } from './styles';
import Filters from '@components/Filters';
import { filterCourtsData } from './filterCourtsData';

const Courts = () => {
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState(false);
  const handleClose = () => setIsVisibleGamesNear(false);
  const navigation = useNavigation<NavigationProp>();
  return (
    <View style={styles.container}>
      <View style={styles.hrFlex}>
        <Text
          content={Labels.exploreScreen.CourtsNearBy}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          style={[globalStyles.header2, styles.flexGrow]}
        />
        <TouchableOpacity onPress={() => setIsVisibleGamesNear(true)}>
          <FilterImg />
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate(ADD_COURT_NAVIGATOR)}>
        <Text content={Buttons.ADD_COURT} />
      </TouchableOpacity>
      {isVisibleGamesNear ? (
        <Filters filterData={filterCourtsData} handleClose={handleClose} />
      ) : null}
    </View>
  );
};

export default Courts;
