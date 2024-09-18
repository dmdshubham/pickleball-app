import { SIGNUP_ACCOUNT_EXIST, SIGNUP_PASSWORD } from '@constants/screens';
import { clearSignupState } from '@redux/reducers/validEmailSlice';
import { navigate } from '@utils/navUtils';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

interface SignupEmailNavigationProps {
  data: { found: boolean };
  emailVal: string;
  setEmail: (blankTxt: string) => void;
  nameVal: string;
  surNameVal: string;
}

export const useSignupEmailNavigation = ({
  data,
  emailVal,
  setEmail,
  nameVal,
  surNameVal,
}: SignupEmailNavigationProps) => {
  const dispatch = useDispatch();
  useEffect(() => {
    if (data?.found === false) {
      navigate(SIGNUP_PASSWORD, {
        email: emailVal,
        firstName: nameVal,
        surName: surNameVal,
      });
    } else if (data?.found === true) {
      navigate(SIGNUP_ACCOUNT_EXIST, {
        email: emailVal,
      });
    }
    dispatch(clearSignupState());

    return () => {
      setEmail('');
    };
  }, [data]);
};
