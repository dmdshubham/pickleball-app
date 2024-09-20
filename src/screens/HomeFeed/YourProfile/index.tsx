import Text from '@components/Text';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { SafeAreaView, ScrollView, View } from 'react-native';
import { styles } from './styles';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import { useEffect, useState } from 'react';
import Input from '@components/TextInput';
import AddBirthday from '@screens/PersonalInfo/AddBirthday';
import { ButtonRole, Color, YourHandle } from '@constants/common';
import { Links } from '@constants/links';
import { openPGAppHandle } from '@apis/Utils/utils';
import { YourProfileProps } from './types';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { checkValidField } from '@utils/commonUtils';
import Header from '@components/Header';
import Button from '@components/Button';
import TabHeader from '@components/TabHeader';

const YourProfile = ({ handleBack, handleSave }: YourProfileProps) => {
  const { userData, getUserDetailAPI, updateDetail } = useGetUserDetails();
  const { data, updateUserDetailAPI } = useUpdateUserDetails();

  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');
  const [nameVal, setName] = useState('');
  const [surNameVal, setSurname] = useState('');
  const [nicknameVal, setNickname] = useState('');
  const [studentEmailVal, setStudentEmail] = useState('');
  const [aboutYourSelf, setaboutYourSelf] = useState('');
  const [nameError, setNameError] = useState('');
  const [surNameError, setSurnameError] = useState('');
  const [nicknameError, setNicknameError] = useState('');
  const [studentEmailError, setStudentEmailError] = useState('');
  const [isChecked, setIsChecked] = useState(true);

  const [date, setDate] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const [age, setAge] = useState(null);
  const [dob, setDOB] = useState(null);
  const { yourProfile, tellUsAboutYourSelf, bio } = Labels.myAccount;
  const handleEdit = () => {
    setModalVisible(true);
  };

  useEffect(() => {
    getUserDetailAPI();
  }, []);

  useEffect(() => {
    updateDetail({
      setName,
      setSurname,
      setNickname,
      setDOB,
      setDate,
      setMonth,
      setYear,
      setProfilePic,
      setStudentEmail,
      userData,
    });
  }, [userData]);

  const updateUserDetails = () => {
    const params = {
      first_name: nameVal,
      last_name: surNameVal,
      handle: nicknameVal,
      dob: dob,
      student_email: studentEmailVal,
    };
    updateUserDetailAPI(params);
    handleSave();
  };

  const handleOnChange = (field: string, value: string) => {
    switch (true) {
      case field === Labels.onboarding.Name:
        setNameError('');
        setName(value);
        break;
      case field === Labels.onboarding.Surname:
        setSurnameError('');
        setSurname(value);
        break;
      case field === Labels.onboarding.Nick_Name:
        setNicknameError('');
        setNickname(value);
        break;
      case field === aboutYourSelf:
        setStudentEmailError('');
        setaboutYourSelf(value);
        break;
    }
  };
  return (
    <View>
      <ScrollView style={styles.marginBottom90}>
        <SafeAreaView />
        <Header title={yourProfile} goBack={handleBack} />
        <View style={styles.container}>
          <AddProfilePic
            modalVisible={modalVisible}
            profilePic={profilePic}
            setProfilePic={setProfilePic}
            setModalVisible={setModalVisible}
            handleEdit={handleEdit}
            profileViewStyle={styles.profileView}
            profileEditStyle={styles.profileEdit}
            imageStyle={styles.imageStyle}
            isFromYourProfile={true}
          />
          <TabHeader
            selectedTitle={Labels.myAccount.personalInfo}
            // tabSelectedItem={tabItemPress} // it will be changes in next PR of Player Profile section
            tabHeaders={[
              Labels.myAccount.personalInfo,
              Labels.myAccount.playerProfile,
            ]}
          />
          <View style={styles.marginTop24} />
          <Input
            value={nameVal}
            onChangeText={value =>
              handleOnChange(Labels.onboarding.Name, value)
            }
            placeholder={Placeholders.ENTER_FIRST_NAME}
            label={Labels.onboarding.Name}
            error={nameError}
          />
          <Input
            value={surNameVal}
            onChangeText={value =>
              handleOnChange(Labels.onboarding.Surname, value)
            }
            placeholder={Placeholders.ENTER_LAST_NAME}
            label={Labels.onboarding.Surname}
            error={surNameError}
          />
          <AddBirthday
            fromYourProfile={true}
            age={age}
            setAge={setAge}
            setDOB={setDOB}
            date={date}
            month={month}
            year={year}
            isChecked={isChecked}
            setIsChecked={setIsChecked}
          />
          <View style={globalStyles.marginBottom40} />
          <Input
            value={nicknameVal}
            subLabel={Labels.onboarding.This_Will_Be_Your_PickleballGo_Handle}
            onChangeText={value =>
              handleOnChange(Labels.onboarding.Nick_Name, value)
            }
            placeholder={Placeholders.ENTER_HANDLE}
            label={Labels.onboarding.Nick_Name}
            hasLink={true}
            error={nicknameError}
          />
          <Text
            style={globalStyles.secondaryText}
            content={Links.PBGO_App}
            links={[
              {
                text: YourHandle,
                onPress: openPGAppHandle,
                style: { color: Color.aquaMarine1 },
              },
            ]}
          />
          <View style={globalStyles.marginBottom16} />

          <Input
            value={aboutYourSelf}
            onChangeText={value => handleOnChange(aboutYourSelf, value)}
            placeholder={tellUsAboutYourSelf}
            label={bio}
            error={studentEmailError}
          />
        </View>
      </ScrollView>
      <View style={styles.saveStyle}>
        <Button
          title={Buttons.SAVE}
          role={ButtonRole.primary}
          color={Color.white}
          onPress={() =>
            checkValidField({
              nameVal,
              surNameVal,
              nicknameVal,
              studentEmailVal,
              setNameError,
              setSurnameError,
              setNicknameError,
              setStudentEmailError,
              updateUserDetails,
            })
          }
        />
      </View>
    </View>
  );
};

export default YourProfile;
