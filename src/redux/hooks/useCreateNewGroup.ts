import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { NewGroup } from '@enums/ENUM';
import { getImageUploadLink } from '@redux/reducers/createGroupSlice';
import { AppDispatch, RootState } from '@redux/store';
import { profilePicUtil } from '@utils/commonUtils';

const useCreateNewGroup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { gameDictionary, loading } = useSelector(
    (state: RootState) => state.reducer.createNewGroup,
  );
  const [uploadImageLink, setUploadImageLink] = useState<string>('');

  const modifyGameFormatContent = gameDictionary?.game_formats.map(game => {
    const updatedContent = {
      id: game?.id,
      title: game.game_format,
      isSelected: false,
    };
    return updatedContent;
  });

  const gameFormatInfo = [
    {
      slug: NewGroup.GROUP_FORMAT,
      title: '',
      content: modifyGameFormatContent,
    },
  ];

  const updateGroupImageApi = (path: string) => {
    const params = profilePicUtil(path);
    dispatch(getImageUploadLink(params)).then(res =>
      setUploadImageLink(res?.payload?.url),
    );
  };

  return {
    loading,
    gameDictionary,
    gameFormatInfo,
    updateGroupImageApi,
    uploadImageLink,
  };
};

export default useCreateNewGroup;
