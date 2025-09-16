import Header from '@components/Header';
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import Text from '@components/Text';
import { ButtonRole, Color, CountInt } from '@constants/common';
import { Labels, Placeholders } from '@constants/labels';
import { createStyles } from './styles';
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
import { useTheme } from '@styles/theme/ThemeProvider';
import globalStyles from '@styles/globalStyles';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';

const HelpAndSupport = () => {
  const [supportVal, setSupportVal] = useState<string>('');
  const [supportError, setSupportError] = useState<string>('');
  const [alertModal, setAlertModal] = useState<boolean>(false);

  const { t } = useTranslation();
  const route = useRoute();
  const { isForReportUser = false, userDetail } = route?.params;
  const {
    callContactSupport,
    loading,
    contactSupportData,
    callResetContactSupport,
  } = useContactSupport();
  const { handleReportUser, reportUserData, clearReportUserStateData } =
    useReportUser();
  const state = useSelector((state: RootState) => state);
  const { userData } = state?.reducer?.getUserDetails;
  const [emailVal, setEmailVal] = useState<boolean>(
    isForReportUser ? userDetail?.email : userData?.email,
  );

  const { theme } = useTheme();

  const styles = createStyles(theme);

  const handleOnChange = (val: string) => {
    setSupportError('');
    setSupportVal(val);
  };

  useEffect(() => {
    if (contactSupportData?.success) {
      setAlertModal(true);
    }

    callResetContactSupport();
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
        description: supportVal ?? '',
        abuser_id: userDetail.uuid,
      };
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
      <KeyboardAvoidView styles={globalStyles.flex1}>
        <Header title={'Buttons.BACK'} goBack={goBack} />
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView style={styles.innerContainer}>
            <View style={styles.mainContainer}>
              <View>
                <Text
                  content={
                    isForReportUser
                      ? `${t('Labels.myAccount.report')} ${userDetail?.name} ${t('Labels.myAccount.forAbuse')} `
                      : `${t('Labels.myAccount.help&Support')}`
                  }
                  style={styles.abuseTitle}
                />
                {!isForReportUser ? (
                  <Input
                    value={emailVal}
                    onChangeText={setEmailVal}
                    label={'Labels.common.Email'}
                    containerStyle={[styles.containerStyle, styles.normalInput]}
                    style={[styles.inputConatiner, styles.normalInput]}
                    parentStyle={styles.normalInputParentStyle}
                  />
                ) : (
                  <View style={globalStyles.marginTop24} />
                )}
              </View>
              <Input
                value={supportVal}
                onChangeText={value => handleOnChange(value)}
                placeholder={Placeholders.HELP_AND_SUPPORT}
                placeholderTextColor={Color.dimGray}
                label={'Labels.gameScreen.description'}
                subLabel={isForReportUser ? Labels.myAccount.reportAbuse : null}
                multiline={true}
                containerStyle={styles.containerStyle}
                style={styles.inputConatiner}
                parentStyle={styles.inputParentStyle}
                error={supportError}
              />
              {isForReportUser ? null : (
                <Text
                  style={styles.bottomLabel}
                  content={
                    isForReportUser
                      ? Labels.myAccount.reportAbuse
                      : Labels.myAccount.supportHandle
                  }
                />
              )}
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
          </ScrollView>
        </TouchableWithoutFeedback>
        <View style={styles.saveStyle}>
          <Button
            title={'Buttons.SUBMIT'}
            role={ButtonRole.primary}
            color={Color.white}
            onPress={() =>
              supportVal?.trim()?.length > CountInt.count1
                ? handleSubmit()
                : setSupportError(t('Labels.myAccount.supportError'))
            }
          />
        </View>
        <ActivityIndicatorComponent
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: Color.transparentGrey,
          }}
          visible={loading}
          withModal={false}
        />
      </KeyboardAvoidView>
    </CommonSafeAreaView>
  );
};

export default HelpAndSupport;
