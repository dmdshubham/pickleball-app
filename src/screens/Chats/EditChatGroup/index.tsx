/* eslint-disable complexity */
import { useCallback, useEffect, useState } from 'react';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import {
  ADD_MEMBER_CHAT_GROUP,
  GROUP_CHANNEL_SETTINGS,
} from '@constants/screens';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';
import CustomBottomSheet from '@components/CustomBottomSheet';
import {
  SendbirdGroupChannelUpdateParams,
  SendbirdUser,
  useForceUpdate,
} from '@sendbird/uikit-utils';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import {
  ButtonRole,
  ChatEnum,
  Color,
  CountInt,
  Percentages,
  Timeout,
} from '@constants/common';
import ImagePicker from 'react-native-image-crop-picker';
import Text from '@components/Text';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { goBack, navigate } from '@utils/navUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import formats from '@constants/formats';
import styles, { HeightWidth } from './styles';
import OnboardingFooter from '@components/Footer/Onboarding';
import SearchBar from '@components/NewSearchBar';
import { CHAT_USER_DEFAULT_PIC, PlusYellow } from '@assets/images';
import EditYellowRoundIcon from '@assets/images/editYellowRoundIcon';
import Input from '@components/TextInput';
import { t } from 'i18next';
import _ from 'lodash';
import useRemoveMemberToChatGroup from '@redux/hooks/useRemoveMemberToChatGroup';
import PlusYellowRoundIcon from '@assets/images/plusYellowRoundIcon';

const EditChatGroup = () => {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { sdk, currentUser } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  const [openImageModal, setOpenImageModal] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>('');
  const [groupName, setGroupName] = useState(channel?.name);
  const [updateCurrentChannel, setUpdateCurrentChannel] =
    useState<boolean>(false);
  const forceUpdate = useForceUpdate();
  const userProps = useUserTrackingProps();
  const [filteredUsers, setFilteredUsers] = useState<SendbirdUser[]>([]);
  const { removeUserToGroup, loading } = useRemoveMemberToChatGroup();

  const debouncedSearch = useCallback(
    _.debounce(text => {
      setSearchText(text);
    }, Timeout.timeout600),
    [],
  );

  useFocusEffect(
    useCallback(() => {
      refreshChannelData();
    }, [channel]),
  );

  useEffect(() => {
    refreshChannelData();
  }, [searchText, channel?.members, updateCurrentChannel]);

  const refreshChannelData = () => {
    const filtered = channel?.members.filter(
      (user: SendbirdUser) =>
        user.role !== ChatEnum.operator &&
        user.nickname.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilteredUsers(filtered);
  };

  const updateChannel = useCallback(
    async (params: SendbirdGroupChannelUpdateParams) => {
      await channel?.updateChannel(params);
      forceUpdate();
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

  const changeName = () => {
    updateChannel({ name: groupName });
    amplitudeTrackEvent(amplitudeEvents.CHANNEL_NAME_CHANGE, userProps, {
      screenName: GROUP_CHANNEL_SETTINGS,
      name: groupName,
    });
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

  const removeUser = async (user: SendbirdUser) => {
    try {
      await channel?.banUser(user, -1, ChatEnum.ban);
      const channelData = JSON.parse(channel?.data || '{}');
      removeUserToGroup(channelData?.group_id, user?.userId);
      await channel?.refresh();
      setUpdateCurrentChannel(!updateCurrentChannel);
    } catch (error) {}
  };

  const renderAllUser = (user: SendbirdUser) => {
    const profilePic =
      user?.plainProfileUrl === ''
        ? CHAT_USER_DEFAULT_PIC
        : { uri: user?.plainProfileUrl };
    return (
      <>
        <View style={styles.userItemContainer}>
          <Image source={profilePic} style={styles.avatar} />
          <View style={styles.userInfoContainer}>
            <Text
              content={
                user?.nickname === '' || user?.nickname === ' '
                  ? t('Labels.chatFeed.NoNameWithBrackets')
                  : user?.nickname
              }
              style={styles.username}
            />
          </View>
          <TouchableOpacity
            onPress={() => removeUser(user)}
            style={styles.removeButton}>
            <Text
              content={'Labels.gameScreen.remove'}
              style={styles.removeText}
            />
          </TouchableOpacity>
        </View>
      </>
    );
  };

  return (
    <CommonSafeAreaView style={styles.safeAreaStyle}>
      <ActivityIndicatorComponent visible={visible} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.infoContainer}>
        <Text content={'Labels.chatFeed.EditGroup'} style={styles.groupName} />
        <Text content={'Labels.myAccount.groupPhoto'} style={styles.title} />
        <View style={styles.imageView}>
          <Image
            source={
              channel?.coverUrl
                ? { uri: channel?.coverUrl }
                : CHAT_USER_DEFAULT_PIC
            }
            style={styles.groupImage}
          />
          <TouchableOpacity
            onPress={() => setOpenImageModal(true)}
            style={styles.editIcon}>
            <EditYellowRoundIcon />
          </TouchableOpacity>
        </View>
        <Text content={'Labels.newGroup.GroupName'} style={styles.title} />

        <Input
          value={groupName}
          defaultValue={channel?.name}
          handleSearch={debouncedSearch}
          placeholder={'Labels.scramble.enterEventName'}
          containerStyle={styles.innerInputStyle}
          inputStyle={styles.inputStyle}
        />

        <View style={styles.rowSpace}>
          <Text
            content={
              t('Labels.chatFeed.members') +
              ' (' +
              (channel?.members?.length - CountInt.count1) +
              ')'
            }
            style={styles.groupName}
          />
          <TouchableOpacity
            onPress={() =>
              navigate(ADD_MEMBER_CHAT_GROUP, {
                channelUrl: params.channelUrl,
                oldMembers: channel?.members,
              })
            }>
            <PlusYellowRoundIcon />
          </TouchableOpacity>
        </View>
        <View style={styles.searchContainer}>
          <SearchBar
            searchText={searchText}
            handleSearch={val => setSearchText(val)}
            placeHolder={'Labels.chatFeed.searchMembers'}
            autoFocus={true}
            isNumberAccept={true}
            style={styles.searchBox}
            titleStyle={styles.searchTitle}
            isLeftIcon
          />
        </View>
        {filteredUsers?.map(i => {
          return renderAllUser(i);
        })}
      </ScrollView>

      <View style={styles.footerBg}>
        <OnboardingFooter
          style={styles.footerStyle}
          coverFullWidth={true}
          backTitle={'Buttons.CANCEL'}
          nextTitle={'Buttons.SAVE_CHANGES'}
          onBackPress={() => goBack()}
          onNextPress={() => changeName()}
        />
      </View>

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
    </CommonSafeAreaView>
  );
};

export default EditChatGroup;
