import { ScrollView, View } from 'react-native';
import { Buttons, Labels } from '@constants/labels';
import { styles } from './styles';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import { useEffect, useState } from 'react';
import {
  ButtonRole,
  Color,
  FontSizes,
  GenderPrefix,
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
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { SliderValues } from '@enums/ENUM';

const YourProfile = () => {
  const { userData, getUserDetailAPI, updateDetail } = useGetUserDetails();
  const { loading, updateUserDetailAPI } = useUpdateUserDetails();
  const [selectedLocation, setSelectedLocation] = useState(null);

  const [location, setLocation] = useState(null);
  useFetchLocation({ setLocation });

  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState('');
  const [nameVal, setName] = useState('');
  const [gender, setGender] = useState<string>('');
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
  const [playerProfileData, setPlayerProfileData] = useState({});

  const [date, setDate] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const [age, setAge] = useState(null);
  const [dob, setDOB] = useState('');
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
      setDOB,
      setDate,
      setMonth,
      setYear,
      setProfilePic,
      setStudentEmail,
      userData,
      setIsChecked,
      setGender,
      setAboutYourSelf,
      setNickname,
    });

    setPlayerProfile(userData);
  }, [userData]);

  const setPlayerProfile = userData => {
    const userPlayerProfile = {
      willing_to_travel_miles:
        userData?.willing_to_travel_miles ?? SliderValues.MIN,
      players_type: userData.players_type ?? 1,
      game_format: userData.game_format ?? 1,
    };
    if (userData.latitude && userData.longitude) {
      setSelectedLocation({
        latitude: userData.latitude,
        longitude: userData.longitude,
      });
    }
    setPlayerProfileData(userPlayerProfile);
  };

  const updateUserDetails = () => {
    const params = {
      first_name: nameVal,
      last_name: surNameVal,
      dob: dob,
      profile_step: Steps.Step3,
      display_age_consent: isChecked,
      gender: GenderPrefix[gender as keyof typeof GenderPrefix],
      bio: aboutYourSelf ?? '',
    };
    if (nicknameVal) {
      params.handle = nicknameVal;
    }
    updateUserDetailAPI(params);
    setTimeout(() => {
      goBack();
    }, 1000);
  };

  const updatePlayerProfile = () => {
    const params = playerProfileData;
    updateUserDetailAPI(params);
    setTimeout(() => {
      goBack();
    }, 1000);
  };

  const handleOnSave = () => {
    if (tabName === 'Labels.myAccount.personalInfo') {
      checkValidField({
        nameVal,
        surNameVal,
        studentEmailVal,
        setNameError,
        setSurnameError,
        setStudentEmailError,
        updateUserDetails,
      });
    } else {
      updatePlayerProfile();
    }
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
  const onChangeProfileData = (key: string, value: string) => {
    setPlayerProfileData(prevData => {
      prevData[key] = value;
      return prevData;
    });
  };

  const handleSetProfilePic = (image: string) => {
    setProfilePic(image);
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
    gender,
    setGender,
  };
  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent visible={loading} />
      <KeyboardAvoidView keyboardVerticalOffset100={Spacing.spacing100}>
        <Header title={'Labels.myAccount.yourProfile'} goBack={goBack} />
        <ScrollView
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View style={styles.container}>
            <AddProfilePic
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
                onChangeProfileData={onChangeProfileData}
                location={location}
                preSelectedLocation={selectedLocation}
                playerProfileData={playerProfileData}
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
