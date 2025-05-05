import { View } from 'react-native';
import { styles } from './styles';
import { useEffect, useState } from 'react';
import { ButtonRole, Color, CountInt } from '@constants/common';
import Header from '@components/Header';
import Button from '@components/Button';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Text from '@components/Text';
import { t } from 'i18next';
import { useIsFocused } from '@react-navigation/native';
import InputBox from '@screens/HomeFeed/YourProfile/PersonalDetails/InputBox';
import AddGroupImage from '../AddGroupImage';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';

const CreateGroup = () => {
  const isFocused = useIsFocused();
  const [groupVal, setGroupVal] = useState('');
  const [groupError, setGroupError] = useState('');
  const [profilePic, setProfilePic] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handleOnChange = (val: string) => {
    setGroupError('');
    setGroupVal(val);
  };

  const { loading, createGroupApi, imageLink } = useCreateNewGroup();

  const handleEdit = () => {
    setModalVisible(true);
  };

  useEffect(() => {}, [isFocused]);

  const handleSubmit = () => {
    createGroupApi({ group_name: groupVal, group_image: imageLink });
  };

  const handleSetProfilePic = (image: string) => {
    setProfilePic(image);
  };

  return (
    <CommonSafeAreaView style={styles.container}>
      <Header title={'Buttons.BACK'} goBack={goBack} />
      <ActivityIndicatorComponent visible={loading} />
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
    </CommonSafeAreaView>
  );
};

export default CreateGroup;
