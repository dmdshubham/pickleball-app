import { ScrollView, View } from 'react-native';
import { Buttons, Labels } from '@constants/labels';
import { styles } from './styles';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import { useEffect, useState } from 'react';
import {
  ButtonRole,
  Color,
  FontSizes,
  Spacing,
  Steps,
} from '@constants/common';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { checkValidField, normalizeSize } from '@utils/commonUtils';
import Header from '@components/Header';
import Button from '@components/Button';
import TabHeader from '@components/TabHeader';
import PersonalDetails from './PersonalDetails';
import PlayerProfile from './PlayerProfile';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';

const YourProfile = () => {
  const { userData, getUserDetailAPI, updateDetail } = useGetUserDetails();
  const { data, updateUserDetailAPI } = useUpdateUserDetails();
  const [selectedLocation, setSelectedLocation] = useState(null);

  const [location, setLocation] = useState(null);
  useFetchLocation({ setLocation });

  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');
  const [nameVal, setName] = useState('');
  const [surNameVal, setSurname] = useState('');
  const [nicknameVal, setNickname] = useState('');
  const [studentEmailVal, setStudentEmail] = useState('');
  const [aboutYourSelf, setAboutYourSelf] = useState('');
  const [nameError, setNameError] = useState('');
  const [surNameError, setSurnameError] = useState('');
  const [nicknameError, setNicknameError] = useState('');
  const [studentEmailError, setStudentEmailError] = useState('');
  const [isChecked, setIsChecked] = useState(true);
  const [tabName, setTab] = useState('Labels.myAccount.personalInfo');

  const [date, setDate] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const [age, setAge] = useState(null);
  const [dob, setDOB] = useState(null);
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
      setIsChecked,
    });
  }, [userData]);

  const updateUserDetails = () => {
    const params = {
      first_name: nameVal,
      last_name: surNameVal,
      handle: nicknameVal,
      dob: dob,
      student_email: studentEmailVal,
      profile_step: Steps.Step3,
      display_age_consent: isChecked,
    };
    updateUserDetailAPI(params);
    goBack();
  };

  const handleOnSave = () => {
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
    });
  };

  const tabItemPress = (itemName: any) => {
    setTab(itemName);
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
        setAboutYourSelf(value);
        break;
    }
  };
  const handleSearch = () => {
    // it will handle once API integrate
  };

  const personalDetailsParams = {
    nameVal,
    nameError,
    handleOnChange,
    surNameVal,
    surNameError,
    age,
    setAge,
    setDOB,
    date,
    month,
    year,
    isChecked,
    setIsChecked,
    nicknameError,
    aboutYourSelf,
    tellUsAboutYourSelf: 'Labels.myAccount.tellUsAboutYourSelf',
    bio: 'Labels.myAccount.bio',
    studentEmailError,
    nicknameVal,
  };
  return (
    <CommonSafeAreaView>
      <KeyboardAvoidView keyboardVerticalOffset100={Spacing.spacing100}>
        <Header title={'Labels.myAccount.yourProfile'} goBack={goBack} />
        <ScrollView showsHorizontalScrollIndicator={false}>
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
              selectedTitle={tabName}
              tabSelectedItem={tabItemPress} // it will be changes in next PR of Player Profile section
              tabHeaders={[
                'Labels.myAccount.personalInfo',
                'Labels.myAccount.playerProfile',
              ]}
              style={{ fontSize: normalizeSize(FontSizes.fontLarge2) }}
            />
            <View style={styles.marginTop24} />

            {tabName === 'Labels.myAccount.personalInfo' ? (
              <PersonalDetails personalDetailsParams={personalDetailsParams} />
            ) : (
              <PlayerProfile
                handleSearch={handleSearch}
                location={location}
                selectedLocation={selectedLocation}
              />
            )}
          </View>
          <View style={styles.marginBottom90} />
        </ScrollView>
      </KeyboardAvoidView>
      <View style={styles.saveStyle}>
        <Button
          title={'Buttons.SAVE'}
          role={ButtonRole.primary}
          color={Color.white}
          onPress={handleOnSave}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default YourProfile;
