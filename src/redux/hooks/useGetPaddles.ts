import { getNewsPaddle, getUserPaddles, setNewsPaddle, setPaddleData } from '@redux/reducers/paddleSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useGetPaddles = () => {
  const dispatch = useDispatch();
  const { status, loading, error, paddleData, newsPaddle } = useSelector((state) => state?.reducer?.getPaddles);

  const getPaddles = () => {
    dispatch(getUserPaddles());
  };

  const setPaddle = () => {
    dispatch(setPaddleData());
  };

  const getUserRecentPaddle = () => {
    dispatch(getNewsPaddle());
  }

  const setUserRecentPaddle = () => {
    dispatch(setNewsPaddle());
  }

  return { status, loading, error, setPaddle, getPaddles, paddleData, getUserRecentPaddle, newsPaddle, setUserRecentPaddle  };
};
