import Mail from '@assets/images/mail';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import Header from '@components/Header';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import Text from '@components/Text';
import Input from '@components/TextInput';
import { ButtonRole, Color } from '@constants/common';
import { Labels, Placeholders } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import { styles } from './styles';
import { ChangeEmailProps } from '../types';
import { goBack } from '@utils/navUtils';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const ChangeEmail = () => {
  const [newEmail, setNewEmail] = useState('');
  const [universityEmail, setUniversityEmail] = useState('');
  const [newEmailError, setNewEmailError] = useState('');
  const [universityEmailError, setUniversityEmailError] = useState('');
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  console.log('userData', userData);

  const handleSetNewEmail = (val: string) => {
    setNewEmail(val);
  };

  const handleSetUniversityEmail = (val: string) => {
    setUniversityEmail(val);
  };

  return (
    <SafeAreaView style={globalStyles.safeAreaView}>
      <View>
        <Header title={Labels.myAccount.emailAddress} goBack={goBack} />
        <ActivityIndicatorComponent
          size="large"
          color={Color.white}
          visible={false}
        />
        <View style={globalStyles.imgBgContainer}>
          <Text
            content={Labels.myAccount.currentEmail}
            style={[globalStyles.primaryText, globalStyles.marginBottom24]}
          />
          <View style={[styles.subContainer, globalStyles.marginBottom24]}>
            <Mail />
            <Text
              content={userData?.email}
              style={[globalStyles.subHeading, styles.txtStyle]}
            />
          </View>
          <KeyboardAvoidView>
            <Input
              value={newEmail}
              onChangeText={value => handleSetNewEmail(value)}
              placeholder={Placeholders.ENTER_NEW_EMAIL}
              error={newEmailError}
              hasLink={true}
            />
            <Text
              style={globalStyles.secondaryText}
              content={Labels.myAccount.egEmail}
            />
            <View style={styles.dividerLine} />
            <Text
              content={Labels.myAccount.university}
              style={globalStyles.primaryText}
            />
            <Text
              content={Labels.myAccount.addStudentNote}
              style={[globalStyles.secondaryText, globalStyles.marginBottom24]}
            />
            <Input
              value={universityEmail}
              onChangeText={value => handleSetUniversityEmail(value)}
              placeholder={Placeholders.ENTER_UNIVERSITY_EMAIL}
              error={universityEmailError}
              hasLink={true}
            />
            <Text
              style={globalStyles.secondaryText}
              content={Labels.myAccount.egEmail}
            />
          </KeyboardAvoidView>
        </View>
      </View>
      <View style={styles.btnStyle}>
        <Button
          title={Labels.myAccount.changeMyEmail}
          role={ButtonRole.primary}
          onPress={() => {}}
        />
      </View>
    </SafeAreaView>
  );
};

export default ChangeEmail;
