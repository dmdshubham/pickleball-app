import Text from '@components/Text';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { SafeAreaView, ScrollView, View } from 'react-native';
import { styles } from './styles';
import StepHeader from '@components/StepHeader';
import AddProfilePic from '@screens/PersonalInfo/AddProfilePic';
import { useState } from 'react';
import Input from '@components/TextInput';
import AddBirthday from '@screens/PersonalInfo/AddBirthday';
import { Color, YourHandle } from '@constants/common';
import { Links } from '@constants/links';
import { openPGAppHandle } from '@apis/Utils/utils';
import OnboardingFooter from '@components/Footer/Onboarding';
import { YourProfileProps } from './types';

const YourProfile = ({ handleBack }: YourProfileProps) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [courtPic, setCourtPic] = useState('');
  const [nameVal, setName] = useState('');
  const [surNameVal, setSurname] = useState('');
  const [nicknameVal, setNickname] = useState('');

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
          hasLink={true}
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
          subLabel={addStudentNote}
          onChangeText={value => setNickname(value)}
          placeholder={Placeholders.ENTER_EMAIL}
          label={university}
          hasLink={true}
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
