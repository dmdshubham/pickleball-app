import { generateMyProfileLink } from '../reducers/generateMyProfileLinkSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useMyProfileLink = () => {
  const dispatch = useDispatch();
  const { shareProfileUrl, loading, error } = useSelector((state) => state?.reducer?.myProfileLink);

  const getMyProfileLink = () => {
    dispatch(generateMyProfileLink());
  };

  return { shareProfileUrl, loading, error, getMyProfileLink };
};
