import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import branch from 'react-native-branch';
import { joinGroup } from '@redux/reducers/joinGroupSlice';
import { AppDispatch } from '@redux/store';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { errorMessage } from '@constants/errorMessage';
import { Status } from '@enums/ENUM';
import { alertBox } from '@utils/commonUtils';
import { GroupInviteLink } from '../../data/DummyDataList';
// import { changeApiGroupObj } from '../../models/groupModel';

export const useInviteGroupLink = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();

  const handleBranchLink = async (params: any) => {
    const url = GroupInviteLink;
    const nonBranchLink = '+non_branch_link';
    if (params && params[nonBranchLink]) {
      const isJoinGroupLink = params[nonBranchLink].toString().includes(url);
      if (isJoinGroupLink) {
        const groupJoinCode = params[nonBranchLink].toString().replace(url, '');
        dispatch(joinGroup(groupJoinCode)).then(response => {
          if (response?.meta?.requestStatus === Status.FULLFILLED) {
            // TODO: screen navigation
          } else if (response?.payload?.status === Status.STATUS409) {
            alertBox({
              title: t('Alert.joinGroupError'),
              message: t('Alert.memberAlreadyExists'),
            });
          }
        });
      } else {
        console.log(errorMessage.NO_BRANCH_DEEP_LINK_CLICKED);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = branch.subscribe(({ error, params }) => {
      if (error) {
        console.error(errorMessage.ERROR_FROM_BRANCH, error);
        return;
      }
      handleBranchLink(params);
    });
    const checkInitialBranchLink = async () => {
      const initialParams = await branch.getLatestReferringParams();
      if (initialParams) {
        handleBranchLink(initialParams);
      }
    };
    checkInitialBranchLink();
    return () => {
      unsubscribe();
    };
  }, []);
};
