import Header from '@components/Header';
import {
  Keyboard,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import Text from '@components/Text';
import { ButtonRole, Color, CountInt } from '@constants/common';
import { Labels, Placeholders } from '@constants/labels';
import { styles } from './styles';
import { useEffect, useState } from 'react';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Button from '@components/Button';
import Input from '@components/TextInput';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import { useTranslation } from 'react-i18next';
import { useContactSupport } from '@redux/hooks/useContactSupport';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useRoute } from '@react-navigation/native';
import useReportUser from '@screens/UserProfile/hooks/useReportUser';

const HelpAndSupport = () => {
  const [supportVal, setSupportVal] = useState('');
  const [supportError, setSupportError] = useState('');
  const [alertModal, setAlertModal] = useState(false);
  const { t } = useTranslation();
  const route = useRoute();
  const { isForReportUser = false, userDetail } = route?.params;
  const { callContactSupport, loading, contactSupportData, error } =
    useContactSupport();
    const {
      handleReportUser,
      reportUserData,
      clearReportUserStateData,
    } = useReportUser();
  const state = useSelector((state: RootState) => state);
  const { userData } = state?.reducer?.getUserDetails;

  const handleOnChange = (val: string) => {
    setSupportError('');
    setSupportVal(val);
  };

  useEffect(() => {
    if (contactSupportData?.success) {
      setAlertModal(true);
    }
  }, [contactSupportData]);

  useEffect(() => {
    if (reportUserData?.success) {
      setAlertModal(true);
    }
    clearReportUserStateData();
  }, [reportUserData]);

  const handleSubmit = () => {
    if (isForReportUser) {
      const params = {
        email: userDetail.email,
        description: supportVal ?? "",
        abuser_id: userDetail.uuid
      }
      handleReportUser(params);
    } else {
      callContactSupport({
        email: userData?.email ?? '',
        description: supportVal ?? '',
      });
    }
  };

  return (
    <CommonSafeAreaView>
      <Header title={'Buttons.BACK'} goBack={goBack} />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.mainContainer}>
          {isForReportUser ? (
            <Text
              content={`${t('Labels.myAccount.report')} ${userDetail?.name} ${t('Labels.myAccount.forAbuse')} `}
              style={styles.abuseTitle}
            />
          ) : null}
          <Input
            value={isForReportUser ? userDetail?.email : userData?.email}
            onChangeText={() => {}}
            editable={false}
            label={'Labels.common.Email'}
            containerStyle={[styles.containerStyle, styles.normalInput]}
            style={[styles.inputConatiner, styles.normalInput]}
            parentStyle={styles.normalInputParentStyle}
          />
          <Input
            value={supportVal}
            onChangeText={value => handleOnChange(value)}
            placeholder={Placeholders.HELP_AND_SUPPORT}
            placeholderTextColor={Color.dimGray}
            label={'Labels.gameScreen.description'}
            multiline={true}
            containerStyle={styles.containerStyle}
            style={styles.inputConatiner}
            parentStyle={styles.inputParentStyle}
            error={supportError}
          />
          <Text
            style={styles.bottomLabel}
            content={
              isForReportUser
                ? Labels.myAccount.reportAbuse
                : Labels.myAccount.supportHandle
            }
          />
          <View style={styles.saveStyle}>
            <Button
              title={'Buttons.SUBMIT'}
              role={ButtonRole.primary}
              color={Color.white}
              onPress={() =>
                supportVal?.trim()?.length > CountInt.count1
                  ? handleSubmit()
                  : setSupportError(Labels.myAccount.supportError)
              }
            />
          </View>
          <AlertModal
            isSheetVisible={alertModal}
            setSheetVisible={setAlertModal}
            title={Labels.myAccount.submissionSuccessful}
            subTitle={Labels.myAccount.submissionSuccessfulDesc}
            titleStyle={styles.alertTitle}
            subTitleStyle={styles.alertDesc}
            btnTitle={t('Buttons.OK')}
            btnStyle={styles.btnConatiner}
            onPressBtn={() => {
              setAlertModal(false);
              goBack();
            }}
            isCancel={false}
          />
        </View>
      </TouchableWithoutFeedback>
      <ActivityIndicatorComponent
        style={{
          ...StyleSheet.absoluteFillObject,
          backgroundColor: Color.transparentBlack80Percent,
        }}
        visible={loading}
        withModal={false}
      />
    </CommonSafeAreaView>
  );
};

export default HelpAndSupport;
