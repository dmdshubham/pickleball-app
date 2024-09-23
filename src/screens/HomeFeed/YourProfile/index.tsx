import { Buttons, Labels } from '@constants/labels';
import { SafeAreaView, ScrollView, View } from 'react-native';
import { styles } from './styles';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import { useEffect, useState } from 'react';
import { ButtonRole, Color } from '@constants/common';
import { YourProfileProps } from './types';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { checkValidField } from '@utils/commonUtils';
import Header from '@components/Header';
import Button from '@components/Button';
import TabHeader from '@components/TabHeader';
import PersonalDetails from './PersonalDetails';
import PlayerProfile from './PlayerProfile';
import { useFetchLocation } from '@hooks/useFetchLocation';

const YourProfile = ({ handleBack, handleSave }: YourProfileProps) => {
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
  const [tabName, setTab] = useState(Labels.myAccount.personalInfo);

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
        setStudentEmailError('');
        setAboutYourSelf(value);
        break;
    }
  };
  const handleSearch = () => {
// it will handle once API integrate
  }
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
            selectedTitle={tabName}
            tabSelectedItem={tabItemPress} // it will be changes in next PR of Player Profile section
            tabHeaders={[
              Labels.myAccount.personalInfo,
              Labels.myAccount.playerProfile,
            ]}
          />
          <View style={styles.marginTop24} />

          {tabName === Labels.myAccount.personalInfo ?<PersonalDetails
           nameVal={nameVal}
           nameError={nameError}
           handleOnChange={handleOnChange}
           surNameVal={surNameVal}
           surNameError={surNameError}
           age={age}
           setAge={setAge}
           setDOB={setDOB}
           date={date}
           month={month}
           year={year}
           isChecked={isChecked}
           setIsChecked={setIsChecked}
           nicknameError={nicknameError}
           aboutYourSelf={aboutYourSelf}
           tellUsAboutYourSelf={tellUsAboutYourSelf}
           bio={bio}
           studentEmailError={studentEmailError}
           nicknameVal={nicknameVal}
          />:<PlayerProfile handleSearch={handleSearch} location={location} selectedLocation={selectedLocation}/>}
          </View>
      </ScrollView>
      <View style={styles.saveStyle}>
        <Button
          title={Buttons.SAVE}
          role={ButtonRole.primary}
          color={Color.white}
          onPress={handleOnSave}
        />
      </View>
    </View>
  );
};

export default YourProfile;
