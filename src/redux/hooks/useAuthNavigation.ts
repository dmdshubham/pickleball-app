import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LOGIN_SUCCESS } from '@constants/screens';
import { RootStackParamList } from '@types/navigationTypes';
import { Keys } from '@constants/common';
import { storeData } from '@utils/authUtils';
 
type NavigationProp = StackNavigationProp<RootStackParamList>;
 
export const useAuthNavigation = (authData: any) => {
  const navigation = useNavigation<NavigationProp>();
 
  useEffect(() => {
    if (authData?.token) {
      storeData(Keys.TOKEN, authData.token);
      navigation.navigate(LOGIN_SUCCESS, { userName: authData.user_slug });
    }
  }, [authData, navigation]);
};
