import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SIGNUP_SUCCESS } from '@constants/screens';
import { RootStackParamList } from '@types/navigationTypes';
import { Status } from '@enums/ENUM';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export const useSignupNavigation = (data: any) => {
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    if (data === Status.OK) {
      navigation.navigate(SIGNUP_SUCCESS);
    }
  }, [data, navigation]);
};
