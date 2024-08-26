import { SIGNUP_ACCOUNT_EXIST, SIGNUP_PASSWORD } from '@constants/screens';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';

interface SignupEmailNavigationProps {
  data: { found: boolean };
  emailVal: string;
  setEmail: (blankTxt: string) => void;
}

export const useSignupEmailNavigation = ({
  data,
  emailVal,
  setEmail,
}: SignupEmailNavigationProps) => {
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    if (data?.found === false) {
      navigation.navigate(SIGNUP_PASSWORD, { email: emailVal });
    } else if (data?.found === true) {
      navigation.navigate(SIGNUP_ACCOUNT_EXIST, { email: emailVal });
    }
    return () => {
      setEmail('');
    };
  }, [data]);
};
