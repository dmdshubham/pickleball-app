import { BlockUser } from '../reducers/blockUserSlice';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { clearReportUserState, ReportUser } from '../reducers/reportUserSlice';
import { ReportUserProps } from '../types';

const useReportUser = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { state: reportUserData, loading: reportUserLoading } = useSelector(
    (state: RootState) => state?.reducer?.reportUsersSlice,
  );
  const handleReportUser = (params: ReportUserProps) => {
    dispatch(ReportUser(params));
  };

  const clearReportUserStateData = () => {
    dispatch(clearReportUserState());
  };

  return {
    handleReportUser,
    reportUserData,
    reportUserLoading,
    clearReportUserStateData,
  };
};
export default useReportUser;
