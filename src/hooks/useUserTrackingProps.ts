import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';

const useUserTrackingProps = () => {
  const userData = useSelector((state: RootState) => state.reducer.getUserDetails?.userData);
  const role = useSelector((state: RootState) => state.reducer.authRoles?.role);

  return {
    userId: userData?.uuid || '',
    userType: role || '',
  };
};

export default useUserTrackingProps;
