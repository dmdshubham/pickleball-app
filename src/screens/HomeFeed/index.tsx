import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import TabHeader from '@components/TabHeader';
import { Labels } from '@constants/labels';
import NearbyTab from './NearbyTab';
import { styles } from './styles';
import NewsTab from './NewsTab';
import DealsTab from './DealsTab';
import TopBar from '@components/TopBar';
import {
  AUTH,
  LOGIN_WELCOME,
  SET_STATUS_NAVIGATOR,
  SIGNUP_PASSWORD,
} from '@constants/screens';
import { RootStackParamList } from '@types/navigationTypes';
import { useNavigation } from '@react-navigation/native';
import MyAccount from './MyAccount';
import YourProfile from './YourProfile';
import { navigate } from '@utils/navUtils';
import { storeData } from '@utils/authUtils';
import { Keys } from '@constants/common';
import { useSelector } from 'react-redux';
import { AuthStatus } from '@enums/ENUM';
import { useLogout } from './YourProfile/hooks/useLogout';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const HomeFeed = () => {
  const navigation = useNavigation<NavigationProp>();
  const [tabName, setTab] = useState(Labels.homeFeed.Nearby);
  const [showMyAccount, setShowMyAccount] = useState(false);
  const [showYourProfile, setShowYourProfile] = useState(false);
  const { userData } = useSelector(state => state?.reducer?.getUserDetails);
  const { logout } = useLogout();
  const { getUserDetailAPI } = useGetUserDetails();

  useEffect(() => {
    getUserDetailAPI();
  }, []);

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
  };

  const navigateToMyAccount = () => {
    setShowMyAccount(true);
  };

  const handleCrossOnPress = () => {
    setShowMyAccount(false);
  };

  const handleItemClick = (label: string) => {
    if (label === Labels.myAccount.changePassword) {
      navigate(AUTH, {
        screen: SIGNUP_PASSWORD,
        params: { email: userData?.email, changePassword: true },
      });
    } else if (label === AuthStatus.LOGOUT) {
      storeData(Keys.TOKEN, '');
      logout();
      navigate(LOGIN_WELCOME);
    } else {
      setShowYourProfile(true);
      setShowMyAccount(true);
    }
  };

  const handleBack = () => {
    setShowYourProfile(false);
    setShowMyAccount(true);
  };

  return (
    <View style={styles.container}>
      {!showMyAccount ? (
        <View>
          <TopBar
            title={userData?.first_name}
            statusPress={() => navigation.navigate(SET_STATUS_NAVIGATOR)}
            availabilityText={Labels.setStatus.Not_Available}
            navigateToMyAccount={navigateToMyAccount}
            imageUrl={userData?.profile_image}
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
      ) : !showYourProfile ? (
        <MyAccount
          handleCrossOnPress={handleCrossOnPress}
          handleItemClick={handleItemClick}
        />
      ) : (
        <YourProfile handleBack={handleBack} handleSave={handleBack} />
      )}
    </View>
  );
};

export default HomeFeed;
