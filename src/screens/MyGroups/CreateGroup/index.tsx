import { StyleSheet, View } from 'react-native';
import { createStyles } from './styles';
import { useEffect, useState } from 'react';
import {
  ButtonRole,
  Color,
  CountInt,
  Durations,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import Header from '@components/Header';
import Button from '@components/Button';
import { goBack, replace } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Text from '@components/Text';
import { t } from 'i18next';
import InputBox from '@screens/HomeFeed/YourProfile/PersonalDetails/InputBox';
import AddGroupImage from '../AddGroupImage';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import { GROUP_FRIENDS } from '@constants/screens';
import { ShowGlobalToast } from '@utils/toastProvider';
import { Labels } from '@constants/labels';
import { useTheme } from '@styles/theme/ThemeProvider';
import GameAcceptButton from '@components/BracketBuilder/UI/Game/GameAcceptButton';

const CreateGroup = () => {
  const [groupVal, setGroupVal] = useState('');
  const [groupError, setGroupError] = useState('');
  const [profilePic, setProfilePic] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const handleOnChange = (val: string) => {
    setGroupError('');
    setGroupVal(val);
  };

  const { loading, createGroupApi, updateGroupApi, imageLink, groupObj } =
    useCreateNewGroup();

  const handleEdit = () => {
    setModalVisible(true);
  };

  const handleSubmit = () => {
    if (groupObj) {
      updateGroupApi(
        {
          id: `${groupObj?.id}`,
          group_name: groupVal,
          group_image: imageLink ? imageLink : profilePic,
        },
        () => {
          ShowGlobalToast(
            Labels.newGroup.groupUpdated,
            ToastEnumType.success,
            Durations.High,
            ToastEnumType.modal,
          );
          setTimeout(() => goBack(), Timeout.timeout1Sec);
        },
      );
    } else {
      createGroupApi({ group_name: groupVal, group_image: imageLink }, () => {
        ShowGlobalToast(
          Labels.newGroup.groupCreated,
          ToastEnumType.success,
          Durations.High,
          ToastEnumType.modal,
        );
        setTimeout(() => replace(GROUP_FRIENDS), Timeout.timeout1Sec);
      });
    }
  };

  const handleSetProfilePic = (image: string) => {
    setProfilePic(image);
  };

  useEffect(() => {
    if (groupObj) {
      setGroupVal(groupObj.group_name ?? '');
      setProfilePic(groupObj.group_image ?? '');
    }
  }, [groupObj]);

  return (
    <CommonSafeAreaView>
      <Header
        title={'Buttons.BACK'}
        goBack={goBack}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
      />
      <View style={styles.subView}>
        <KeyboardAvoidView>
          <Text
            content={
              groupObj
                ? 'Labels.myAccount.editGroup'
                : 'Labels.myAccount.addNewGroup'
            }
            style={styles.headerStyle}
          />
          <View style={styles.textStyle} />
          <AddGroupImage
            modalVisible={modalVisible}
            profilePic={profilePic}
            setProfilePic={handleSetProfilePic}
            setModalVisible={setModalVisible}
            handleEdit={handleEdit}
            profileViewStyle={styles.profileView}
            profileEditStyle={styles.profileEdit}
            imageStyle={styles.imageStyle}
          />
          <InputBox
            value={groupVal}
            onChangeText={handleOnChange}
            placeholder={'Labels.chatFeed.EnterName'}
            label={t('Labels.newGroup.GroupName')}
            error={groupError}
          />
        </KeyboardAvoidView>
      </View>
      <GameAcceptButton
        onBackPress={goBack}
        acceptTitle={groupObj ? 'Buttons.UPDATE' : 'Buttons.CREATE'}
        cancelTitle={'Buttons.CANCEL'}
        customStyle={styles.buttonContainer}
        acceptButtonStyle={styles.acceptButtonContainer}
        acceptButtonTitleStyle={styles.cancelText}
        cancelButtonStyle={styles.buttonContainer}
        cancelButtonTitleStyle={styles.acceptText}
        handleInviteFriend={() =>
          groupVal?.trim()?.length > CountInt.count1
            ? handleSubmit()
            : setGroupError(t('Labels.myAccount.createGroupError'))
        }
      />
      {loading ? (
        <View style={StyleSheet.absoluteFill}>
          <ActivityIndicatorComponent visible withModal={false} />
        </View>
      ) : null}
    </CommonSafeAreaView>
  );
};

export default CreateGroup;
