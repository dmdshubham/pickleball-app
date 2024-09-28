import { useDispatch, useSelector } from 'react-redux';
import { UpdateCourtImageEndpointParams } from '@apis/Types';
import { courtPic } from '@redux/reducers/courtImageSlice';

export const useCourtPic = () => {
  const dispatch = useDispatch();
  const { loading, error, courtPicData } = useSelector(
    state => state.reducer.courtImage,
  );
  
  const updateCourtPic = (params: UpdateCourtImageEndpointParams) => {
    dispatch(courtPic(params));
  };

  return { loading, error, courtPicData, updateCourtPic };
};
