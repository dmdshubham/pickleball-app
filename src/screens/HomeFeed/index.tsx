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
  SET_STATUS_NAVIGATOR,
  SIGNUP_PASSWORD,
} from '@constants/screens';
import { RootStackParamList } from '@types/navigationTypes';
import { useNavigation } from '@react-navigation/native';
import MyAccount from './MyAccount';
import YourProfile from './YourProfile';
import { navigate } from '@utils/navUtils';
import { useDispatch, useSelector } from 'react-redux';
import { AuthStatus } from '@enums/ENUM';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { removeUserToken } from '@redux/reducers/authStackSlice';
import { persistor } from '@redux/store';
import { removeAuthData } from '@redux/reducers/authSlice';
import { unAuthUser } from '@redux/reducers/authRoles';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const HomeFeed = () => {
  const navigation = useNavigation<NavigationProp>();
  const [tabName, setTab] = useState(Labels.homeFeed.Nearby);
  const [showMyAccount, setShowMyAccount] = useState(false);
  const [showYourProfile, setShowYourProfile] = useState(false);
  const { userData } = useSelector(state => state?.reducer?.getUserDetails);
  const { getUserDetailAPI } = useGetUserDetails();

  useEffect(() => {
    getUserDetailAPI();
  }, []);
  const dispatch = useDispatch();

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
  };

  const navigateToMyAccount = () => {
    setShowMyAccount(true);
  };

  const handleCrossOnPress = () => {
    setShowMyAccount(false);
  };

  const handleItemClick = async (label: string) => {
    if (label === Labels.myAccount.changePassword) {
      navigate(AUTH, {
        screen: SIGNUP_PASSWORD,
        params: { email: userData?.email, changePassword: true },
      });
    } else if (label === AuthStatus.LOGIN) {
      dispatch(removeUserToken());
      dispatch(unAuthUser());
      dispatch(removeAuthData());
      persistor.purge();
    } else if (label === AuthStatus.LOGOUT) {
      dispatch(removeUserToken());
      dispatch(unAuthUser());
      dispatch(removeAuthData());
      persistor.purge();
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
