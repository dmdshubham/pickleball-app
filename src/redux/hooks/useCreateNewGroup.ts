import { useDispatch, useSelector } from 'react-redux';
import { NewGroup } from '@enums/ENUM';
import {
  getImageUploadLink,
  postCreateGroup,
  updateExistingGroup,
  deleteGroupAction,
  clearGroupData,
  setGroupData,
  fetchGroupDetails,
  addFriendToGroup,
  removeFriendToGroup,
} from '@redux/reducers/createGroupSlice';
import { AppDispatch, RootState } from '@redux/store';
import { profilePicUtil } from '@utils/commonUtils';
import { CreateGroupParamsProps } from '@screens/CreateGroup/types';
import {
  MyGroupFriendProps,
  MyGroupItemProps,
} from '@components/MyGroupCard/Types';

const useCreateNewGroup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    gameDictionary,
    loading,
    imageLink,
    loadingImage,
    groupObj,
    loadingFriends,
  } = useSelector((state: RootState) => state.reducer.createNewGroup);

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
  const createGroupApi = (
    params: CreateGroupParamsProps,
    callback = () => {},
  ) => {
    dispatch(postCreateGroup(params)).then(() => {
      callback();
    });
  };

  const updateGroupApi = (
    params: CreateGroupParamsProps,
    callback = () => {},
  ) => {
    dispatch(updateExistingGroup(params)).then(() => {
      callback();
    });
  };

  const addMemberIntoGroupApi = (member: MyGroupFriendProps) => {
    dispatch(
      addFriendToGroup({
        groupId: groupObj?.id ?? '',
        friend: member,
      }),
    );
  };

  const removeMemberIntoGroupApi = (member: MyGroupFriendProps) => {
    dispatch(
      removeFriendToGroup({
        groupId: groupObj?.id ?? '',
        friend: member,
      }),
    );
  };

  const fetchGroupDetailsApi = (id: string = '') => {
    dispatch(fetchGroupDetails(id ? id : groupObj?.id));
  };

  const deleteGroupApi = (callback = () => {}) => {
    dispatch(deleteGroupAction(groupObj?.id ?? '')).then(() => {
      callback();
    });
  };

  const updateGroupImageApi = (path: string) => {
    const params = profilePicUtil(path);
    dispatch(getImageUploadLink(params));
  };

  const clearGroupInfo = () => {
    dispatch(clearGroupData());
  };

  const setGroupInfo = (groupObj: MyGroupItemProps) => {
    dispatch(setGroupData(groupObj));
  };

  return {
    loading,
    gameDictionary,
    gameFormatInfo,
    imageLink,
    groupObj,
    loadingImage,
    loadingFriends,
    clearGroupInfo,
    setGroupInfo,
    updateGroupImageApi,
    createGroupApi,
    updateGroupApi,
    addMemberIntoGroupApi,
    fetchGroupDetailsApi,
    deleteGroupApi,
    removeMemberIntoGroupApi,
  };
};

export default useCreateNewGroup;
