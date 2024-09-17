import { LOGIN_SUCCESS, LOGIN_WELCOME, SIGNUP_EMAIL } from '@constants/screens';
import { authUser, unAuthUser } from '@redux/reducers/authRoles';
import { setUserToken } from '@redux/reducers/authStackSlice';
import {
  emailVerification,
  resetState,
} from '@redux/reducers/emailVerificationSlice';
// import { retrieveData } from '@utils/authUtils';
import { navigate } from '@utils/navUtils';
import { getToken, setToken } from '@utils/storageUtils';
import { useEffect, useState } from 'react';
import branch from 'react-native-branch';
import { useDispatch, useSelector } from 'react-redux';

export const useEmailVarification = () => {
  console.log('inside hook useEmailVarification');

  const [isVerifyEmail, setIsVerifyEmail] = useState(false);
  const { userDetails, loading, error } = useSelector(
    state => state.reducer.emailVerification,
  );

  const dispatch = useDispatch();
  //   const emailCheck = async () => {
  //     const verificationScreen = await retrieveData('verificationScreen');
  //     if (verificationScreen && verificationScreen === 'true') {
  //       setIsVerifyEmail(true);
  //     } else {
  //       setIsVerifyEmail(false);
  //     }
  //   };

  useEffect(() => {
    const navigationSuccessScreen = async () => {
      if (userDetails?.token) {
        await setToken(userDetails?.token);
        dispatch(setUserToken(userDetails?.token));
        dispatch(authUser());
        navigate(LOGIN_SUCCESS);
        setIsVerifyEmail(true);
      } else if (error) {
        console.log('expire it.', error);
        dispatch(unAuthUser());
        navigate(SIGNUP_EMAIL);
      }
      dispatch(resetState());
    };

    navigationSuccessScreen();
  }, [userDetails, error]);

  useEffect(async () => {
    const token = await getToken();
    // emailCheck();

    dispatch(resetState());
    // Subscribe to Branch deep link events
    const unsubscribe = branch.subscribe(({ error, params }) => {
      if (!token) {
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
            const tokennumber = params[nonBranchLink]
              .toString()
              .replace(url, '');

            if (tokennumber && !isVerifyEmail) {
              console.log('==========================');

              dispatch(emailVerification(tokennumber));
            }
          } else {
            console.log('No Branch deep link clicked');
          }
        }
      }
    });

    return () => {
      unsubscribe();
      setIsVerifyEmail(false);
    };
  }, []);
  return { loading };
};
