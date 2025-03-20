import { useDispatch, useSelector } from 'react-redux';
import { ChangePasswordParams } from '@apis/Types';
import { changePassword } from '@redux/reducers/changePasswordSlice';

export const useChangePassword = () => {
  const dispatch = useDispatch();
  const { loading, error, changePasswordData } = useSelector(
    state => state.reducer.changePassword,
  );
  const changeUserPassword = (params: ChangePasswordParams) => {
    dispatch(changePassword(params));
  };

  return { loading, error, changePasswordData, changeUserPassword };
};
