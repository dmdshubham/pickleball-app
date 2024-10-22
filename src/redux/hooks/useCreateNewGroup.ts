import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { NewGroup } from '@enums/ENUM';
import { getImageUploadLink } from '@redux/reducers/createGroupSlice';
import { AppDispatch, RootState } from '@redux/store';
import { profilePicUtil } from '@utils/commonUtils';

const useCreateNewGroup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { gameDirectory, loading } = useSelector(
    (state: RootState) => state.reducer.createNewGroup,
  );
  const [uploadImageLink, setUploadImageLink] = useState<string>('');

  const modifyGameFormatContent = gameDirectory?.game_formats.map(game => {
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

  const updateGroupImageApi = async (path: string) => {
    const params = profilePicUtil(path);
    await dispatch(getImageUploadLink(params)).then(res =>
      setUploadImageLink(res?.payload?.url),
    );
  };

  return {
    loading,
    gameDirectory,
    gameFormatInfo,
    updateGroupImageApi,
    uploadImageLink,
  };
};

export default useCreateNewGroup;
