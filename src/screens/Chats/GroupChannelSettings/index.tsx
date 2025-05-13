/* eslint-disable complexity */
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  createGroupChannelSettingsFragment,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import {
  CHAT_GROUP_COURTS,
  CHAT_GROUP_GAMES,
  EDIT_CHAT_GROUP,
  GROUP_CHANNEL_MEMBERS,
  GROUP_CHANNEL_SETTINGS,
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
import {
  ButtonRole,
  ChatEnum,
  Color,
  Durations,
  Opacity,
  Percentages,
  Thickness,
  ToastEnumType,
} from '@constants/common';
import ImagePicker from 'react-native-image-crop-picker';
import Text from '@components/Text';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { navigate } from '@utils/navUtils';
import {
  getChannelName,
  getChannelProfileUrl,
  leaveFromGroup,
} from '@utils/commonUtils';
import InviteLink from '@components/InviteLink';
import {
  GroupInviteLink,
  GameInviteLink,
  CourtInviteLink,
} from '../../../data/DummyDataList';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { discoverGroupJoinRequest } from '@redux/reducers/sendbirdChatSlice';
import { Status } from '@enums/ENUM';
import { useSendbirdChatInfo } from '@redux/hooks/useSendbirdChatInfo';
import { t } from 'i18next';
import formats from '@constants/formats';
import { ShowGlobalToast } from '@utils/toastProvider';
import { QrScanIcon } from '@assets/images';
import { ShareQRCode } from '@components/ShareQRCode';

const GroupChannelSettings = () => {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const dispatch = useDispatch<AppDispatch>();
  const { sdk, currentUser } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  const [isSheetVisible, setSheetVisible] = useState<boolean>(false);
  const [openNameModal, setOpenNameModal] = useState<boolean>(false);
  const [openImageModal, setOpenImageModal] = useState<boolean>(false);
  const [showQrModal, setShowQrModal] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [visible, setVisible] = useState(false);
  const [notificationOff, setNotificationOff] = useState<boolean>(false);
  const forceUpdate = useForceUpdate();
  const userProps = useUserTrackingProps();
  const { fetchDiscoverGroupList } = useSendbirdChatInfo();

  const parseData = channel?.data ? JSON.parse(channel.data) : '';

  const isAccessible = () => {
    if (channel?.customType === String(ChatEnum.PrivateChat)) {
      return false;
    } else if (channel?.myRole === String(ChatEnum.none)) {
      return false;
    } else if (channel?.myMemberState === String(ChatEnum.none)) {
      return false;
    } else {
      return true;
    }
  };

  useFocusEffect(
    useCallback(() => {
      const refreshChannelData = async () => {
        try {
          forceUpdate();
        } catch (error) {}
      };
      refreshChannelData();
    }, [channel]),
  );

  const onPressHeaderRight = () => {
    if (isAccessible()) {
      // setSheetVisible(true);
      navigate(EDIT_CHAT_GROUP, {
        channelUrl: params.channelUrl,
      });
    } else {
      null;
    }
  };

  const onChangeToggle = () => {
    setNotificationOff(!notificationOff);
  };
  const privateChannelName = getChannelName(channel, currentUser?.userId);
  const privateChannelProfile = getChannelProfileUrl(
    channel,
    currentUser?.userId,
  );
  const channelData = channel?.data ? JSON.parse(channel.data) : {};
  const GroupChannelSettingsFragment2 = createGroupChannelSettingsFragment({
    Header: () => (
      <Header
        goBack={() => navigation.goBack()}
        title={'Buttons.BACK'}
        titleStyle={styles.title}
        rightTextStyle={styles.editText}
      />
    ),
    Info: () => (
      <GroupInfoComponent
        channelName={
          channel?.customType === ChatEnum.PrivateChat
            ? privateChannelName
            : channel?.name
        }
        channelCover={
          channel?.customType === ChatEnum.PrivateChat
            ? privateChannelProfile
            : channel?.coverUrl
        }
        organizerName={channelData?.organiser_name}
      />
    ),
    Menu: () => (
      <GroupSettingsMenu
        isNotificationToggled={notificationOff}
        onChangeToggle={onChangeToggle}
        onPressMember={() => {
          if (channel?.myMemberState === String(ChatEnum.joined)) {
            navigation.push(GROUP_CHANNEL_MEMBERS, {
              channelUrl: params.channelUrl,
            });
          } else {
            ShowGlobalToast(
              'Alert.JoinChannel',
              ToastEnumType.error,
              Durations.Intermidiate,
              ToastEnumType.modal,
            );
          }
        }}
        onPressLeaveGroup={() => leaveGroup()}
        onPressGame={() => onPressGame()}
        onPressCourts={() => onPressCourts()}
        channel={channel}
        isAccessible={isAccessible()}
      />
    ),
  });

  const onPressGame = () => {
    navigate(CHAT_GROUP_GAMES, { parseData: parseData });
    amplitudeTrackEvent(amplitudeEvents.CHAT_GROUP_GAMES, userProps, {
      screenName: GROUP_CHANNEL_SETTINGS,
    });
  };

  const onPressCourts = () => {
    navigate(CHAT_GROUP_COURTS, { parseData: parseData });
    amplitudeTrackEvent(amplitudeEvents.CHAT_GROUP_COURTS, userProps, {
      screenName: GROUP_CHANNEL_SETTINGS,
    });
  };

  const leaveGroup = () => {
    leaveFromGroup(channel, sdk);
    navigate(MESSAGE_FEED);
    amplitudeTrackEvent(amplitudeEvents.LEAVE_CHANNEL, userProps, {
      screenName: GROUP_CHANNEL_SETTINGS,
    });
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
      setOpenImageModal(false);
      setVisible(true);
      await channel?.updateChannel(params);
      forceUpdate();
      setVisible(false);
    },
    [channel],
  );

  const changeName = (name: string) => {
    updateChannel({ name: name });
    amplitudeTrackEvent(amplitudeEvents.CHANNEL_NAME_CHANGE, userProps, {
      screenName: GROUP_CHANNEL_SETTINGS,
      name: name,
    });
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

  const openCameraFun = async () => {
    ImagePicker.openCamera({
      width: HeightWidth.profilePic,
      height: HeightWidth.profilePic,
      cropping: true,
      cropperCircleOverlay: true,
    }).then(async image => {
      const fileObject = {
        uri: image?.sourceURL
          ? image?.sourceURL
          : image?.path
            ? image?.path
            : '',
        name: image?.filename ? image?.filename : `image_${Date.now()}.jpg`,
        type: image?.mime ? image?.mime : formats.IMAGE_JPEG,
      };
      await updatePhoto({ coverImage: fileObject });
    });
  };

  const openPhotosFun = async () => {
    ImagePicker.openPicker({
      width: HeightWidth.profilePic,
      height: HeightWidth.profilePic,
      cropping: true,
      cropperCircleOverlay: true,
    }).then(async image => {
      const fileObject = {
        uri: image?.sourceURL
          ? image?.sourceURL
          : image?.path
            ? image?.path
            : '',
        name: image?.filename ? image?.filename : `image_${Date.now()}.jpg`,
        type: image?.mime ? image?.mime : formats.IMAGE_JPEG,
      };
      await updatePhoto({ coverImage: fileObject });
    });
  };

  const _handleJoinGroup = () => {
    setLoading(true);
    dispatch(discoverGroupJoinRequest(params?.groupId))
      .then(res => {
        if (res?.meta?.requestStatus === Status.FULLFILLED) {
          channel.refresh();
          setLoading(false);
          fetchDiscoverGroupList();
        }
      })
      .finally(() => setLoading(false));
  };

  const chatInviteLink =
    channel?.customType === String(ChatEnum.court)
      ? CourtInviteLink
      : channel?.customType === String(ChatEnum.group)
        ? GroupInviteLink
        : channel?.customType === String(ChatEnum.game)
          ? GameInviteLink
          : '';

  return (
    <CommonSafeAreaView style={styles.safeAreaStyle}>
      <ActivityIndicatorComponent visible={visible} />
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

      {/* Commenting this section temporary */}
      {/* {parseData?.joining_code &&
      channel?.myMemberState === String(ChatEnum.joined) &&
      channel?.customType !== String(ChatEnum.PrivateChat) ? (
        <View style={styles.inviteLinkContainer}>
          <InviteLink link={chatInviteLink + parseData?.joining_code} />
          <Button
            activeOpacity={Opacity.opacity7}
            sideImageComponent={
              <QrScanIcon
                strokeWidth={Thickness.small2}
                strokeLinecap={ChatEnum.round}
                strokeLinejoin={ChatEnum.round}
              />
            }
            title={'Labels.chatFeed.scanQrCode'}
            titleStyle={styles.scanQrButtonTitle}
            role={ButtonRole.primary}
            width={Percentages.hundred}
            style={styles.scanQrButton}
            onPress={() => setShowQrModal(true)}
          />
        </View>
      ) : null} */}
      {channel?.myMemberState === String(ChatEnum.joined) ? null : (
        <View style={styles.bottomButton}>
          <Button
            loading={loading}
            title={Labels.chatFeed.joinGroup}
            onPress={_handleJoinGroup}
            color={Color.chineseBlack}
            role={ButtonRole.primary}
            showLoadingIndicator
          />
        </View>
      )}
      <CustomBottomSheet
        visible={isSheetVisible}
        onClose={() => setSheetVisible(false)}
        showBlurBackground
        closeActionSheet>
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
        channelName={
          channel?.customType === ChatEnum.PrivateChat
            ? privateChannelName
            : channel?.name
        }
      />

      <CustomBottomSheet
        visible={openImageModal}
        onClose={() => setOpenImageModal(false)}
        closeActionSheet
        showBlurBackground>
        <View style={styles.bottomsheetView}>
          <Text
            content={'Labels.chatFeed.ChangeGroupImage'}
            style={styles.editTitle}
          />
          <View style={styles.btnLogin}>
            <Button
              onPress={() => openCameraFun()}
              width={Percentages.percent45}
              title={'Buttons.PHOTO'}
              role={ButtonRole.transparentContainerYellow}
              color={Color.white}
            />
            <TextWrapper style={styles.spacing16} />
            <Button
              onPress={() => openPhotosFun()}
              width={Percentages.percent45}
              color={Color.chineseBlack}
              title={'Buttons.UPLOAD'}
              role={ButtonRole.primary}
            />
          </View>
        </View>
      </CustomBottomSheet>
      {parseData?.joining_code && (
        <ShareQRCode
          qrValue={chatInviteLink + parseData?.joining_code}
          joinToDescription={'Labels.chatFeed.chatQrDescription'}
          additionalDescription={channel?.name}
          onRequestClose={() => setShowQrModal(false)}
          buttonTitle="Buttons.DONE"
          titleStyle={styles.myQrCodeText}
          qrTitle="Labels.chatFeed.scanQrCode"
          onPressButton={() => {
            setShowQrModal(false);
          }}
          isVisible={showQrModal}
          showCloseIcon={false}
        />
      )}
    </CommonSafeAreaView>
  );
};

export default GroupChannelSettings;
