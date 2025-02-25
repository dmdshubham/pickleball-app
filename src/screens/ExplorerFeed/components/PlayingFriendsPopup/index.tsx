import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { FriendsListPopupProps } from '../FriendsListPopup/types';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import RenderFriendsPlayingList from './RenderFriendsPlayingList';
import { useTranslation } from 'react-i18next';
import { ItemsProps } from '@screens/HomeFeed/NearbyTab/Types/types';
import { SendbirdGroupChannelCreateParams } from '@sendbird/uikit-utils';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { Alignment, ChatEnum } from '@constants/common';
import { GROUP_CHANNEL } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { FlatList } from 'react-native-gesture-handler';

const PlayingFriendListPopup = ({
  handleClose,
  headerTitle,
  headerSubTitle,
  friendsPlayingList,
  profileImages,
}: FriendsListPopupProps) => {
  const { t } = useTranslation();
  const { sdk, currentUser } = useSendbirdChat();

  const handleRedirection = async (item: ItemsProps) => {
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
    const channel = await sdk.groupChannel.createChannel(params);
    navigate(GROUP_CHANNEL, { channelUrl: channel.url });
  };
  return (
    <ModalView onRequestClose={handleClose}>
      <View style={[globalStyles.centeredView, styles.paddingTop150]}>
        <View style={styles.modalView}>
          <ProfileCircleHeader
            profileImages={profileImages}
            title={
              headerTitle ? headerTitle : t('Labels.exploreScreen.friends')
            }
            subTitle={
              headerSubTitle
                ? headerSubTitle
                : t('Labels.exploreScreen.IsPlaying')
            }
            isPopupHeader={true}
            onClosePress={handleClose}
          />
          <FlatList
            style={globalStyles.marginTop16}
            data={friendsPlayingList}
            renderItem={({ item }) =>
              RenderFriendsPlayingList({ item, handleRedirection })
            }
            keyExtractor={({ index }) => index + ''}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default PlayingFriendListPopup;
