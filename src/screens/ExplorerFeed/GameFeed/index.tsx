import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import TabHeader from '../../../components/TabHeader';
import { Labels, Buttons } from '../../../constants/labels';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import { FontSizes, Fonts, IconSize, Position, Spacing } from '../../../constants/common';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { ADD_COURT_NAVIGATOR } from '@constants/screens';

const GameFeed = () => {
  const [tabName, setTab] = useState(Labels.exploreScreen.Games);
  const navigation = useNavigation<NavigationProp>();

  const tabItemPress = (itemName: any) => {
    setTab(itemName);
  };
  return (
    <View style={styles.container}>
      <TabHeader
        heading={Labels.exploreScreen.NearBy}
        selectedTitle={tabName} tabSelectedItem={tabItemPress}
        tabHeaders={[Labels.exploreScreen.Games, Labels.exploreScreen.Courts, Labels.exploreScreen.Friends]}>
      </TabHeader>
      <Text
        content={Labels.exploreScreen.GamesNearBy}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontLarge2}
        style={[styles.gamesNearByTitleStyle, globalStyles.header2]}
      />
      {tabName === Labels.exploreScreen.Courts ?
        <TouchableOpacity onPress={()=> navigation.navigate(ADD_COURT_NAVIGATOR)}>
          <Text 
            content={Buttons.ADD_COURT}
          />
        </TouchableOpacity>
        : null}
        
    </View>
  );
};
export default GameFeed;
