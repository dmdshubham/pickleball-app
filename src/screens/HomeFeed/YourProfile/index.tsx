import Text from '@components/Text';
import {
  Buttons,
  InputFieldError,
  Labels,
  Placeholders,
} from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { SafeAreaView, ScrollView, View } from 'react-native';
import { styles } from './styles';
import StepHeader from '@components/StepHeader';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import { useEffect, useState } from 'react';
import Input from '@components/TextInput';
import AddBirthday from '@screens/PersonalInfo/AddBirthday';
import { Color, YourHandle } from '@constants/common';
import { Links } from '@constants/links';
import { openPGAppHandle } from '@apis/Utils/utils';
import OnboardingFooter from '@components/Footer/Onboarding';
import { YourProfileProps } from './types';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { isEmailValid } from '@utils/authUtils';

const YourProfile = ({ handleBack, handleSave }: YourProfileProps) => {
  const { userData, loading, error, getUserDetailAPI, updateDetail } =
    useGetUserDetails();
  const { data, updateUserDetailAPI } = useUpdateUserDetails();

  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');
  const [nameVal, setName] = useState('');
  const [surNameVal, setSurname] = useState('');
  const [nicknameVal, setNickname] = useState('');
  const [studentEmailVal, setStudentEmail] = useState('');
  const [nameError, setNameError] = useState('');
  const [surNameError, setSurnameError] = useState('');
  const [nicknameError, setNicknameError] = useState('');
  const [studentEmailError, setStudentEmailError] = useState('');

  const [date, setDate] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const [age, setAge] = useState(null);
  const [dob, setDOB] = useState(null);
  const {
    yourProfile,
    personalDetails,
    university,
    emailExample,
    addStudentNote,
    updateYourProfile,
  } = Labels.myAccount;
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

  const handleNext = () => {
    switch (true) {
      case nameVal === '':
        setNameError(InputFieldError.EMPTY_NAME);
        break;
      case surNameVal === '':
        setSurnameError(InputFieldError.EMPTY_SURNAME);
        break;

      case nicknameVal === '':
        setNicknameError(InputFieldError.EMPTY_HANDLE);
        break;

      case studentEmailVal === '':
        setStudentEmailError(InputFieldError.EMPTY_STUDENT_EMAIL);
        break;

      case !isEmailValid(studentEmailVal):
        setStudentEmailError(InputFieldError.VALID_STUDENT_EMAIL);
        break;

      default:
        const params = {
          first_name: nameVal,
          last_name: surNameVal,
          handle: nicknameVal,
          dob: dob,
          student_email: studentEmailVal,
        };
        updateUserDetailAPI(params);
        handleSave();
    }
  };

  const onChangeName = (value: string) => {
    setNameError('');
    setName(value);
  };

  const onChangeSurName = (value: string) => {
    setSurnameError('');
    setSurname(value);
  };

  const onChangeNickName = (value: string) => {
    setNicknameError('');
    setNickname(value);
  };

  const onChangeStudentEmail = (value: string) => {
    setStudentEmailError('');
    setStudentEmail(value);
  };
  return (
    <View style={styles.container}>
      <ScrollView style={styles.marginBottom90}>
        <SafeAreaView />
        <StepHeader
          heading={yourProfile}
          subHeading={updateYourProfile}
          styles={globalStyles.marginTop24}
        />
        <View style={styles.imageView}>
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
        </View>
        <Text content={personalDetails} />
        <Input
          value={nameVal}
          onChangeText={value => onChangeName(value)}
          placeholder={Placeholders.ENTER_FIRST_NAME}
          label={Labels.onboarding.Name}
          error={nameError}
        />
        <Input
          value={surNameVal}
          onChangeText={value => onChangeSurName(value)}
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
        />
        <View style={globalStyles.marginBottom40} />
        <Input
          value={nicknameVal}
          subLabel={Labels.onboarding.This_Will_Be_Your_PickleballGo_Handle}
          onChangeText={value => onChangeNickName(value)}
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
          value={studentEmailVal}
          subLabel={addStudentNote}
          onChangeText={value => onChangeStudentEmail(value)}
          placeholder={Placeholders.ENTER_EMAIL}
          label={university}
          hasLink={true}
          error={studentEmailError}
        />
        <Text
          style={globalStyles.secondaryText}
          content={emailExample}
          links={[
            {
              onPress: openPGAppHandle,
              style: { color: Color.aquaMarine1 },
            },
          ]}
        />
      </ScrollView>
      <OnboardingFooter
        backTitle={Buttons.BACK}
        nextTitle={Buttons.SAVE}
        onBackPress={handleBack}
        onNextPress={handleNext}
      />
    </View>
  );
};

export default YourProfile;
