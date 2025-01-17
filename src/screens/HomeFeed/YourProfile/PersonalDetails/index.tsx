import { openPGAppHandle } from '@apis/Utils/utils';
import DropdownList from '@components/DropdownList';
import Text from '@components/Text';
import { Color, GenderList, YourHandle } from '@constants/common';
import { Labels } from '@constants/labels';
import { Links } from '@constants/links';
import AddBirthday from '@screens/PersonalInfo/AddBirthday';
import globalStyles from '@styles/globalStyles';
import { View } from 'react-native';
import { PersonalDetailsProps } from '../types';
import NameInput from './InputName';
import SurNameInput from './InputSurName';
import NickNameInput from './InputNickName';
import AboutYourSelfInput from './InputAboutYourSelf';

const PersonalDetails = ({ personalDetailsParams }: PersonalDetailsProps) => {
  const {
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
    tellUsAboutYourSelf,
    bio,
    studentEmailError,
    nicknameVal,
    gender,
    setGender,
  } = personalDetailsParams;  
  return (
    <View>
      <NameInput
        value={nameVal}
        onChangeText={value => handleOnChange(Labels.onboarding.Name, value)}
        placeholder={'Placeholders.ENTER_FIRST_NAME'}
        label={'Labels.onboarding.Name'}
        error={nameError}
      />
      <SurNameInput
        value={surNameVal}
        onChangeText={value => handleOnChange(Labels.onboarding.Surname, value)}
        placeholder={'Placeholders.ENTER_LAST_NAME'}
        label={'Labels.onboarding.Surname'}
        error={surNameError}
      />
      <Text content={'Labels.myAccount.gender'} style={globalStyles.header2} />
      <DropdownList
        dataList={GenderList}
        firstItem={gender}
        fromEditProfile={true}
        scrollEnabled={false}
        onSelect={val => setGender && setGender(val)}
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
     {/*   <NickNameInput // Code commented as per Nick suggestion.
        value={nicknameVal}
        subLabel={'Labels.onboarding.This_Will_Be_Your_PickleballGo_Handle'}
        onChangeText={value =>
          handleOnChange(Labels.onboarding.Nick_Name, value)
        }
        placeholder={'Placeholders.ENTER_HANDLE'}
        label={'Labels.onboarding.Nick_Name'}
        hasLink={true}
        error={nicknameError}
      />
      <Text
        style={globalStyles.secondaryText}
        content={Links.PBGO_App + '/' + (nicknameVal || YourHandle)}
        links={[
          {
            text: '/' + (nicknameVal || YourHandle),
            onPress: openPGAppHandle,
            style: { color: Color.aquaMarine1 },
          },
        ]}
      /> */}
      {/* <View style={globalStyles.marginBottom16} /> */}
      <AboutYourSelfInput
        value={aboutYourSelf}
        onChangeText={value => handleOnChange(aboutYourSelf, value)}
        placeholder={'Labels.onboarding.Tell_Us_About_Yourself'}
        label={bio}
        error={""}
      />
    </View>
  );
};

export default PersonalDetails;
