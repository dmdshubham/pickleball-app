import { LOGIN_SUCCESS, LOGIN_WELCOME, SIGNUP_EMAIL } from '@constants/screens';
import { authUser, unAuthUser } from '@redux/reducers/authRoles';
import { setUserToken } from '@redux/reducers/authStackSlice';
import { emailVerification } from '@redux/reducers/emailVerificationSlice';
import { navigate } from '@utils/navUtils';
import { setToken } from '@utils/storageUtils';
import { useEffect, useState } from 'react';
import branch from 'react-native-branch';
import { useDispatch, useSelector } from 'react-redux';

export const useEmailVarification = () => {
  const { userDetails, loading, error } = useSelector(
    state => state.reducer.emailVerification,
  );
  const [isDeepLinkTriggered, setIsDeepLinkTriggered] = useState<boolean>(false);

  const dispatch = useDispatch();

  useEffect(() => {
    const navigationSuccessScreen = async () => {
      if (userDetails?.token) {
        await setToken(userDetails?.token);
        dispatch(setUserToken(userDetails?.token));
        dispatch(authUser());
        navigate(LOGIN_SUCCESS);
      } else if (error && !isDeepLinkTriggered) {
        dispatch(unAuthUser());
        navigate(SIGNUP_EMAIL);
      }
    };

    navigationSuccessScreen();
  }, [userDetails?.token, error, isDeepLinkTriggered]);

  useEffect(() => {
    const unsubscribe = branch.subscribe(({ error, params }) => {
      const url = 'pickleballgo://emailverification/';
      const nonBranchLink = '+non_branch_link';
      if (error) {
        console.error('Error from Branch: ', error);
        return;
      }
      if (params && params[nonBranchLink]) {
        const isVerificationLink = params[nonBranchLink]
          .toString()
          .includes(url);
        if (isVerificationLink) {
          const tokennumber = params[nonBranchLink].toString().replace(url, '');
          if (tokennumber && !userDetails?.token) {
            setIsDeepLinkTriggered(true);
            dispatch(emailVerification(tokennumber));
          }
        } else {
          console.log('No Branch deep link clicked');
          setIsDeepLinkTriggered(false);
        }
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);
  return { loading };
};
