import React, { useState } from 'react';
import { View } from 'react-native';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { FriendsListPopupProps } from './types';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import RenderFriendsPlayList from './RenderFriendsPlayList';
import { useTranslation } from 'react-i18next';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
import { changeApiFriendsGameObj } from '../../../../models/friendsGameModel';
import { navigate } from '@utils/navUtils';
import { GAME_INFO, GROUP_CHANNEL } from '@constants/screens';
import { changeApiGameObj } from '../../../../models/gameModel';
import { SendbirdGroupChannelCreateParams } from '@sendbird/uikit-utils';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { ChatEnum, PointValue } from '@constants/common';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { friendsLookingToPlay } from '@redux/reducers/friendsPlaySlice';
import { Status } from '@enums/ENUM';
import PaginationFooter from '@components/PaginationFooter';

import { FlatList } from 'react-native-gesture-handler';

const FriendListPopup = ({ handleClose }: FriendsListPopupProps) => {
  const { t } = useTranslation();
  const { friendsLookingToPlayData, pageNum } = useFriendsPlay();
  const { sdk, currentUser } = useSendbirdChat();
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);
  const [lookingToPlayList, setLookingToPlayList] = useState(friendsLookingToPlayData.data ?? []);
  const dispatch = useDispatch<AppDispatch>();

  const openGameInfo = item => {
    handleClose();
    navigate(GAME_INFO, {
      gameDetails: changeApiGameObj(item.game),
      isGameRequest: false,
    });
  };
  const openGameChat = async(item) => {
    handleClose();
    const params: SendbirdGroupChannelCreateParams = {
      invitedUserIds: [currentUser?.userId, item.uuid],
      name: ChatEnum.PrivateChat,
      isDistinct: true,
      isDiscoverable: false,
      isPublic: false,
      isStrict: true,
      operatorUserIds: [item.uuid],
      customType: ChatEnum.PrivateChat,
    };
    const customizeMessage = `Hey ${item.name}, still looking for someone to play ${item.gameType} on ${item.day}, ${item.time} at ${item.favCourt}?`
    const channel = await sdk.groupChannel.createChannel(params);
    if (channel) {
      const messageParams = {
        message: customizeMessage,
        data: '',
        customType: ChatEnum.PrivateChat,
      };
      channel.sendUserMessage(messageParams);
    }
    navigate(GROUP_CHANNEL, { channelUrl: channel.url });
  };

  const getFriendsProfileImages = () => {
    let prifilePics = []
    if(lookingToPlayList?.length){
      prifilePics = lookingToPlayList?.map(friendsGameObj => friendsGameObj.friends[0].profile_image)
    }
    return prifilePics
  }

  const _handleLoadMore = () => {
    if (!isLoadMore) {
      if (pageNum < friendsLookingToPlayData?.total_pages) {
        setIsLoadMore(true);
        dispatch(friendsLookingToPlay(pageNum + 1))
          .then(res => {
            if (res?.meta?.requestStatus === Status.FULLFILLED) {
              setLookingToPlayList(prevRes => prevRes?.concat(res?.payload?.modifiedRes?.data ?? []));
            }
          })
          .finally(() => setIsLoadMore(false));
      }
    }
  };


  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={globalStyles.modalView}>
          <ProfileCircleHeader
            profileImages={getFriendsProfileImages()}
            title={t('Labels.exploreScreen.friends')}
            subTitle={t('Labels.exploreScreen.WantToPlay')}
            isPopupHeader={true}
            onClosePress={handleClose}
            countToShow={friendsLookingToPlayData.total_count ?? 0}
          />
          <FlatList
            style={globalStyles.marginTop16}
            data={lookingToPlayList ?? []}
            onEndReached={_handleLoadMore}
            onEndReachedThreshold={PointValue.point8}
            ListFooterComponent={() => isLoadMore ? <PaginationFooter /> : null}
            renderItem={({ item }) => (
              <RenderFriendsPlayList
                item={changeApiFriendsGameObj(item)}
                openGameInfo={() => openGameInfo(item)}
                openGameChat={() => openGameChat(changeApiFriendsGameObj(item))}
              />
            )}
            keyExtractor={({ index }) => index + ''}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default FriendListPopup;
