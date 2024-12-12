import { useEffect } from 'react';
import { SIGNUP_SUCCESS } from '@constants/screens';
import { Status } from '@enums/ENUM';
import { useDispatch } from 'react-redux';
import { clearSignupState } from '@redux/reducers/signupSlice';
import { navigate } from '@utils/navUtils';

export const useSignupNavigation = ({
  data,
  email,
  firstName,
  surName,
  password,
}) => {
  const dispatch = useDispatch();
  const resendPassword = password;
  useEffect(() => {
    if (data === Status.OK) {
      navigate(SIGNUP_SUCCESS, { email, firstName, surName, resendPassword });
      dispatch(clearSignupState());
    }
  }, [data]);
};
