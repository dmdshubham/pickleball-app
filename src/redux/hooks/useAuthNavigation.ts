import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { BOTTOM_TAB } from '@constants/screens';
import { RootStackParamList } from '@types/navigationTypes';
import { Keys } from '@constants/common';
import { storeData } from '@utils/authUtils';
import { useDispatch } from 'react-redux';
import { getUserDetail } from '@screens/PersonalInfo/reducers/getUserDetailsSlice';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export const useAuthNavigation = (authData: any) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    if (authData?.token) {
      storeData(Keys.TOKEN, authData.token);
      dispatch(getUserDetail());
      navigation.navigate(BOTTOM_TAB);
    }
  }, [authData, navigation]);
};
