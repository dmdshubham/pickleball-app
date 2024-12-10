import React from 'react';
import { View, FlatList } from 'react-native';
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
import { ChatEnum } from '@constants/common';

const FriendListPopup = ({ handleClose }: FriendsListPopupProps) => {
  const { t } = useTranslation();
  const { friendsLookingToPlayData } = useFriendsPlay();
  const { sdk, currentUser } = useSendbirdChat();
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
    if(friendsLookingToPlayData?.data?.length){
      prifilePics = friendsLookingToPlayData?.data.map(friendsGameObj => friendsGameObj.friends[0].profile_image)
    }
    return prifilePics
  }
  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={globalStyles.modalView}>
          <ProfileCircleHeader
            ProfileImages={getFriendsProfileImages()}
            title={t('Labels.exploreScreen.friends')}
            subTitle={t('Labels.exploreScreen.WantToPlay')}
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <FlatList
            style={globalStyles.marginTop16}
            data={friendsLookingToPlayData?.data ?? []}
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
