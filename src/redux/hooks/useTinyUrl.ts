import { TinyUrlApiParams } from '@apis/Types';
import { CountInt } from '@constants/common';
import { getTinyUrl } from '@redux/reducers/tinyUrlSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useTinyUrl = () => {
  const dispatch = useDispatch();
  const { shareUrl, loading, error } = useSelector((state) => state?.reducer?.tinyUrl);

  const generateTinyUrl = (param: TinyUrlApiParams) => {
    let tinyUrlParam = param;
    if(!param.expire){
        tinyUrlParam.expire = CountInt.count0 // Do not expire
    }
    dispatch(getTinyUrl(tinyUrlParam));
  };

  return { shareUrl, loading, error, generateTinyUrl, getTinyUrl };
};
