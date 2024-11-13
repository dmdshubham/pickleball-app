import { useNavigation, useRoute } from '@react-navigation/native';
import {
  createGroupChannelSettingsFragment,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import {
  CHAT_GROUP_COURTS,
  CHAT_GROUP_GAMES,
  GROUP_CHANNEL_MEMBERS,
  MESSAGE_FEED,
} from '@constants/screens';
import { TouchableOpacity, View } from 'react-native';
import GroupInfoComponent from './components/GroupInfoComponent';
import GroupSettingsMenu from './components/GroupSettingsMenu';
import Header from '@components/Header';
import { Buttons, Labels } from '@constants/labels';
import styles, { HeightWidth } from './styles';
import CustomBottomSheet from '@components/CustomBottomSheet';
import { useCallback, useState } from 'react';
import EditGroupNameModal from './components/EditGroupNameModal';
import {
  NOOP,
  SendbirdGroupChannelUpdateParams,
  useForceUpdate,
} from '@sendbird/uikit-utils';
import EditIconYellow from '@assets/images/editIconYellow';
import CameraIconYellow from '@assets/images/cameraIconYellow';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { ButtonRole, ChatEnum, Color, Percentages } from '@constants/common';
import ImagePicker from 'react-native-image-crop-picker';
import Text from '@components/Text';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { navigate } from '@utils/navUtils';
import { leaveFromGroup } from '@utils/commonUtils';
import InviteLink from '@components/InviteLink';
import { GameInviteLink } from '../../../data/DummyDataList';

const GroupChannelSettings = () => {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();

  const { sdk } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [openNameModal, setOpenNameModal] = useState(false);
  const [openImageModal, setOpenImageModal] = useState(false);
  const forceUpdate = useForceUpdate();

  const onChangeToggle = () => {};

  const GroupChannelSettingsFragment2 = createGroupChannelSettingsFragment({
    Header: () => (
      <Header
        goBack={() => navigation.goBack()}
        title={'Labels.chatFeed.groupInformation'}
        titleStyle={styles.title}
        rightTextStyle={styles.editText}
        rightText={'Buttons.EDIT'}
        onPressRightText={() => setSheetVisible(true)}
      />
    ),
    Info: () => <GroupInfoComponent channel={channel} />,
    Menu: () => (
      <GroupSettingsMenu
        onChangeToggle={onChangeToggle}
        onPressMember={() =>
          navigation.push(GROUP_CHANNEL_MEMBERS, {
            channelUrl: params.channelUrl,
          })
        }
        onPressLeaveGroup={() => leaveGroup()}
        onPressGame={() => onPressGame()}
        onPressCourts={() => onPressCourts()}
        channel={channel}
      />
    ),
  });

  const onPressGame = () => {
    navigate(CHAT_GROUP_GAMES);
  };

  const onPressCourts = () => {
    navigate(CHAT_GROUP_COURTS);
  };

  const leaveGroup = () => {
    leaveFromGroup(channel, sdk);
    navigate(MESSAGE_FEED);
  };

  const updateChannel = useCallback(
    async (params: SendbirdGroupChannelUpdateParams) => {
      await channel?.updateChannel(params);
      forceUpdate();
      setOpenNameModal(false);
    },
    [channel],
  );

  const updatePhoto = useCallback(
    async (params: SendbirdGroupChannelUpdateParams) => {
      await channel?.updateChannel(params);
      forceUpdate();
    },
    [channel],
  );

  const changeName = (name: string) => {
    updateChannel({ name: name });
  };

  const handleEditNameModal = () => {
    setSheetVisible(false);
    setOpenNameModal(true);
  };

  const handleImageModal = () => {
    setSheetVisible(false);
    setOpenImageModal(true);
  };

  if (!channel) {
    return null;
  }

  const openCamerafun = async () => {
    ImagePicker.openCamera({
      width: HeightWidth.profilePic,
      height: HeightWidth.profilePic,
      cropping: true,
      cropperCircleOverlay: true,
    }).then(async image => {
      const fileObject = {
        uri: image.sourceURL ?? '',
        name: image.filename ?? '',
        type: image.mime,
      };
      await updatePhoto({ coverImage: fileObject });
    });
  };

  const openPhotosfun = async () => {
    ImagePicker.openPicker({
      width: HeightWidth.profilePic,
      height: HeightWidth.profilePic,
      cropping: true,
      cropperCircleOverlay: true,
    }).then(async image => {
      const fileObject = {
        uri: image.sourceURL ?? '',
        name: image.filename ?? '',
        type: image.mime,
      };
      await updatePhoto({ coverImage: fileObject });
    });
  };

  return (
    <CommonSafeAreaView style={styles.safeAreaStyle}>
      <GroupChannelSettingsFragment2
        channel={channel}
        onPressHeaderLeft={() => navigation.goBack()}
        // TODO: After connection with API
        onPressMenuLeaveChannel={() => {}}
        onPressMenuMembers={() => {}}
        onPressMenuModeration={() => {}}
        onPressMenuNotification={() => {}}
        onPressMenuSearchInChannel={() => {}}
      />
      {channel?.myMemberState === String(ChatEnum.joined) ? (
        <View style={styles.inviteLinkContainer}>
          <InviteLink link={GameInviteLink} />
        </View>
      ) : null}
      {channel?.myMemberState === String(ChatEnum.joined) ? null : (
        <View style={styles.bottomButton}>
          <Button
            title={Labels.chatFeed.joinGroup}
            onPress={() => {}}
            color={Color.chineseBlack}
            role={ButtonRole.primary}
          />
        </View>
      )}
      <CustomBottomSheet
        visible={isSheetVisible}
        onClose={() => setSheetVisible(false)}>
        <View style={styles.bottomsheetView}>
          <Text
            content={'Labels.chatFeed.EditGroup'}
            style={styles.editTitle}
          />
          <TouchableOpacity
            style={styles.editOptioView}
            onPress={handleEditNameModal}>
            <EditIconYellow />
            <Text
              content={'Labels.chatFeed.ChangeGroupName'}
              style={styles.editSubText}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.editPhotoView}
            onPress={handleImageModal}>
            <CameraIconYellow />
            <Text
              content={'Labels.chatFeed.ChangeGroupImage'}
              style={styles.editSubText}
            />
          </TouchableOpacity>
        </View>
      </CustomBottomSheet>

      <EditGroupNameModal
        visible={openNameModal}
        onClose={() => setOpenNameModal(false)}
        onChangeToggle={onChangeToggle}
        saveName={(name: string) => changeName(name)}
      />

      <CustomBottomSheet
        visible={openImageModal}
        onClose={() => setOpenImageModal(false)}>
        <View style={styles.bottomsheetView}>
          <Text
            content={'Labels.chatFeed.ChangeGroupImage'}
            style={styles.editTitle}
          />
          <View style={styles.btnLogin}>
            <Button
              onPress={() => openCamerafun()}
              width={Percentages.percent45}
              title={'Buttons.PHOTO'}
              role={ButtonRole.transparentContainerYellow}
              color={Color.white}
            />
            <TextWrapper style={styles.spacing16} />
            <Button
              onPress={() => openPhotosfun()}
              width={Percentages.percent45}
              color={Color.chineseBlack}
              title={'Buttons.UPLOAD'}
              role={ButtonRole.primary}
            />
          </View>
        </View>
      </CustomBottomSheet>
    </CommonSafeAreaView>
  );
};

export default GroupChannelSettings;
