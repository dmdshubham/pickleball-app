import React, { useState } from 'react';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { PlusBlack } from '@assets/images';

const SetStatusAvailable = () => {
  const [tabName, setTab] = useState(Labels.setStatus.Not_Available);
  const navigation = useNavigation<NavigationProp>();

  const selectCourtsView = () => {
    return (
      <View>
        <View style={styles.selectCourtsView}>
          <Text
            content={Labels.setStatus.Select_Courts}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium5}
            style={{}}
          />
          <View style={styles.plusIconView}>
            <PlusBlack />
          </View>
        </View>
        <View style={styles.horizontalLine} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text
        content={Labels.setStatus.Let_Others_Know}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        style={styles.setLoc}
      />
      {selectCourtsView()}
    </View>
  );
};

export default SetStatusAvailable;
