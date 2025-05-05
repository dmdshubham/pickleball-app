import { useDispatch, useSelector } from 'react-redux';
import { NewGroup } from '@enums/ENUM';
import {
  getImageUploadLink,
  postCreateGroup,
} from '@redux/reducers/createGroupSlice';
import { AppDispatch, RootState } from '@redux/store';
import { profilePicUtil } from '@utils/commonUtils';
import { CreateGroupParamsProps } from '@screens/CreateGroup/types';

const useCreateNewGroup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { gameDictionary, loading, imageLink, loadingImage, groupObj } =
    useSelector((state: RootState) => state.reducer.createNewGroup);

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
  const createGroupApi = (params: CreateGroupParamsProps) => {
    dispatch(postCreateGroup(params));
  };

  const updateGroupImageApi = (path: string) => {
    const params = profilePicUtil(path);
    dispatch(getImageUploadLink(params));
  };

  return {
    loading,
    gameDictionary,
    gameFormatInfo,
    imageLink,
    groupObj,
    loadingImage,
    updateGroupImageApi,
    createGroupApi,
  };
};

export default useCreateNewGroup;
