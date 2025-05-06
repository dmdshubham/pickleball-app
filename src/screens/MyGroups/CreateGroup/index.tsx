import { StyleSheet, View } from 'react-native';
import { styles } from './styles';
import { useEffect, useState } from 'react';
import { ButtonRole, Color, CountInt, ToastEnumType } from '@constants/common';
import Header from '@components/Header';
import Button from '@components/Button';
import { goBack, navigate } from '@utils/navUtils';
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

const CreateGroup = () => {
  const [groupVal, setGroupVal] = useState('');
  const [groupError, setGroupError] = useState('');
  const [profilePic, setProfilePic] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handleOnChange = (val: string) => {
    setGroupError('');
    setGroupVal(val);
  };

  const { loading, createGroupApi, imageLink, groupObj, clearGroupInfo } =
    useCreateNewGroup();

  const handleEdit = () => {
    setModalVisible(true);
  };

  useEffect(() => {
    if (groupObj) {
      setGroupVal(groupObj.group_name ?? '');
      setProfilePic(groupObj.group_image ?? '');
    }
    return () => {};
  }, [groupObj]);

  const handleSubmit = () => {
    if (groupObj) {
      navigate(GROUP_FRIENDS);
    } else {
      createGroupApi({ group_name: groupVal, group_image: imageLink }, () => {
        ShowGlobalToast(Labels.newGroup.groupCreated, ToastEnumType.success);
        setTimeout(() => navigate(GROUP_FRIENDS), 500);
      });
    }
  };

  const handleSetProfilePic = (image: string) => {
    setProfilePic(image);
  };

  const handleBack = () => {
    clearGroupInfo();
    goBack();
  };

  return (
    <CommonSafeAreaView style={styles.container}>
      <Header title={'Buttons.BACK'} goBack={handleBack} />
      <View style={styles.subView}>
        <KeyboardAvoidView>
          <Text
            content={'Labels.myAccount.addNewGroup'}
            style={styles.headerStyle}
          />
          <Text
            content={'Labels.myAccount.groupPhoto'}
            style={styles.textStyle}
          />
          <AddGroupImage
            modalVisible={modalVisible}
            profilePic={profilePic}
            setProfilePic={handleSetProfilePic}
            setModalVisible={setModalVisible}
            handleEdit={handleEdit}
            profileViewStyle={styles.profileView}
            profileEditStyle={styles.profileEdit}
            imageStyle={styles.imageStyle}
            isFromYourProfile={true}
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
      <View style={styles.saveStyle}>
        <Button
          title={'Buttons.CREATE'}
          role={ButtonRole.primary}
          color={Color.black}
          onPress={() =>
            groupVal?.trim()?.length > CountInt.count1
              ? handleSubmit()
              : setGroupError(t('Labels.myAccount.createGroupError'))
          }
        />
      </View>
      {loading ? (
        <View style={StyleSheet.absoluteFill}>
          <ActivityIndicatorComponent visible withModal={false} />
        </View>
      ) : null}
    </CommonSafeAreaView>
  );
};

export default CreateGroup;
