import { CrossIcon } from '@assets/images';
import Text from '@components/Text';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import {
  FlatList,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import User from '@assets/images/user';
import Award from '@assets/images/award';
import Court from '@assets/images/court';
import CalendarBlack from '@assets/images/calendarBlack';
import Settings from '@assets/images/settings';
import { styles } from './styles';
import Header from '@components/Header';
import StepHeader from '@components/StepHeader';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import { useState } from 'react';
import Input from '@components/TextInput';
import AddBirthday from '@screens/PersonalInfo/AddBirthday';
import { Color, YourHandle } from '@constants/common';
import { Links } from '@constants/links';
import { openPGAppHandle } from '@apis/Utils/utils';
import OnboardingFooter from '@components/Footer/Onboarding';

const YourProfile = ({ handleBack }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [courtPic, setCourtPic] = useState('');
  const [nameVal, setName] = useState('');
  const [surNameVal, setSurname] = useState('');
  const [nicknameVal, setNickname] = useState('');

  const {
    myAccount,
    yourProfile,
    yourPickleballRating,
    yourCourts,
    yourAvailability,
    settings,
    personalDetails,
    birthdate,
    nickname,
    university,
    emailExample,
    addStudentAdd,
    updateYourProfile,
    per,
  } = Labels.myAccount;
  const menuList = [
    { image: <User />, label: yourProfile },
    { image: <Award />, label: yourPickleballRating },
    { image: <Court />, label: yourCourts },
    { image: <CalendarBlack />, label: yourAvailability },
    { image: <Settings />, label: settings },
  ];

  const handleEdit = () => {
    setModalVisible(true);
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
            profilePic={courtPic}
            setProfilePic={setCourtPic}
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
          onChangeText={value => setName(value)}
          placeholder={Placeholders.ENTER_FIRST_NAME}
          label={Labels.onboarding.Name}
        />
        <Input
          value={surNameVal}
          onChangeText={value => setSurname(value)}
          placeholder={Placeholders.ENTER_LAST_NAME}
          label={Labels.onboarding.Surname}
        />
        <AddBirthday fromYourProfile={true} />
        <View style={globalStyles.marginBottom40} />

        <Input
          value={nicknameVal}
          subLabel={Labels.onboarding.This_Will_Be_Your_PickleballGo_Handle}
          onChangeText={value => setNickname(value)}
          placeholder={Placeholders.ENTER_HANDLE}
          label={Labels.onboarding.Nick_Name}
          belowLink={true}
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
          value={nicknameVal}
          subLabel={addStudentAdd}
          onChangeText={value => setNickname(value)}
          placeholder={Placeholders.ENTER_EMAIL}
          label={university}
          belowLink={true}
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
        onNextPress={() => {}}
      />
    </View>
  );
};

export default YourProfile;
