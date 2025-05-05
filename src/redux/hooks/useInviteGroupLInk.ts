import { useEffect } from 'react';
import { Linking } from 'react-native';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { errorMessage } from '@constants/errorMessage';
import { Status } from '@enums/ENUM';
import { GroupInviteLink } from '../../data/DummyDataList';
import { joinGroup } from '@redux/reducers/joinGroupSlice';
import { ShowGlobalToast } from '@utils/toastProvider';
import { Durations, ToastEnumType } from '@constants/common';

export const useInviteGroupLink = () => {
  const dispatch = useDispatch<AppDispatch>();

  const handleDeepLink = (url: string) => {
    if (url && url.startsWith(GroupInviteLink)) {
      const groupJoinCode = url.replace(GroupInviteLink, '');
      dispatch(joinGroup(groupJoinCode)).then(response => {
        if (response?.meta?.requestStatus === Status.FULLFILLED) {
          ShowGlobalToast('Alert.groupJoinedMessage', ToastEnumType.success);
        } else if (response?.payload?.status === Status.STATUS409) {
          ShowGlobalToast(
            'Alert.memberAlreadyExists',
            ToastEnumType.error,
            Durations.Intermidiate,
            ToastEnumType.modal,
          );
        }
      });
    } else {
      console.log(errorMessage.NO_DEEP_LINK_CLICKED);
    }
  };

  useEffect(() => {
    const handleInitialLink = async () => {
      try {
        const initialUrl = await Linking.getInitialURL();
        if (initialUrl) {
          handleDeepLink(initialUrl);
        }
      } catch (error) {}
    };
    const handleLinkEvent = (event: { url: string }) => {
      handleDeepLink(event.url);
    };
    handleInitialLink();
    const subscription = Linking.addEventListener('url', handleLinkEvent);
    return () => {
      subscription.remove();
    };
  }, []);
};
