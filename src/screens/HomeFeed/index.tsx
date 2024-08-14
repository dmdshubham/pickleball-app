import React, { useState } from 'react';
import { View } from 'react-native';
import TabHeader from '@components/TabHeader';
import { Labels } from '@constants/labels';
import NearbyTab from './NearbyTab';
import { styles } from './styles';
import NewsTab from './NewsTab';
import DealsTab from './DealsTab';
import TopBar from '@components/TopBar';
import { SET_STATUS_NAVIGATOR } from '@constants/screens';
import { RootStackParamList } from '@types/navigationTypes';
import { useNavigation } from '@react-navigation/native';
import MyAccount from './MyAccount';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const HomeFeed = () => {
  const navigation = useNavigation<NavigationProp>();
  const [tabName, setTab] = useState(Labels.homeFeed.Nearby);
  const [showMyAccount, setShowMyAccount] = useState(false);

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
  };

  const navigateToMyAccount = () => {
    setShowMyAccount(true);
  };

  const handleCrossOnPress = () => {
    setShowMyAccount(false);
  };

  return (
    <View style={styles.container}>
      {!showMyAccount ? (
        <View>
          <TopBar
            title={'Camilla'}
            statusPress={() => navigation.navigate(SET_STATUS_NAVIGATOR)}
            availabilityText={Labels.setStatus.Not_Available}
            navigateToMyAccount={navigateToMyAccount}
          />
          <View style={styles.headerStyle}>
            <TabHeader
              selectedTitle={tabName}
              tabSelectedItem={tabItemPress}
              tabHeaders={[
                Labels.homeFeed.Nearby,
                Labels.homeFeed.News,
                Labels.homeFeed.Deals,
              ]}
            />
          </View>

          {tabName === Labels.homeFeed.Nearby ? (
            <NearbyTab />
          ) : tabName === Labels.homeFeed.News ? (
            <NewsTab />
          ) : (
            tabName === Labels.homeFeed.Deals && <DealsTab />
          )}
        </View>
      ) : (
        <MyAccount handleCrossOnPress={handleCrossOnPress} />
      )}
    </View>
  );
};

export default HomeFeed;
