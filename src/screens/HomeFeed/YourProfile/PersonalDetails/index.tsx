import { openPGAppHandle } from '@apis/Utils/utils';
import DropdownList from '@components/DropdownList';
import Text from '@components/Text';
import Input from '@components/TextInput';
import { Color, genderList, YourHandle } from '@constants/common';
import { Labels, Placeholders } from '@constants/labels';
import { Links } from '@constants/links';
import AddBirthday from '@screens/PersonalInfo/AddBirthday';
import globalStyles from '@styles/globalStyles';
import { View } from 'react-native';
import { PersonalDetailsProps } from '../types';

const PersonalDetails = ({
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
}: PersonalDetailsProps) => {
  return (
    <View>
      <Input
        value={nameVal}
        onChangeText={value => handleOnChange(Labels.onboarding.Name, value)}
        placeholder={Placeholders.ENTER_FIRST_NAME}
        label={Labels.onboarding.Name}
        error={nameError}
      />
      <Input
        value={surNameVal}
        onChangeText={value => handleOnChange(Labels.onboarding.Surname, value)}
        placeholder={Placeholders.ENTER_LAST_NAME}
        label={Labels.onboarding.Surname}
        error={surNameError}
      />
      <Text content={Labels.myAccount.gender} style={globalStyles.header2} />
      <DropdownList
        dataList={genderList}
        firstItem={genderList[0]}
        fromEditProfile={true}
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
  );
};

export default PersonalDetails;
