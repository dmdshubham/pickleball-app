import React from 'react';
import Header from '@components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import CommonWebView from '@components/WebView';
import { View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import { DUPR_SUCCESS } from '@constants/screens';
import { goBack, replace } from '@utils/navUtils';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { Steps } from '@constants/common';

const DuprConnection = ({ route }) => {
  const {
    params: { title, rightText },
  } = route;
  const { updateUserDetailAPI } = useUpdateUserDetails();

  const navigateToDuprSuccess = () => {
    replace(DUPR_SUCCESS);
    const params = {
      profile_step: Steps.Step5,
    };
    updateUserDetailAPI(params);
  };

  return (
    <SafeAreaView style={globalStyles.flex1}>
      <Header title={title} rightText={rightText} goBack={goBack} />
      <View style={globalStyles.flex1}>
        <CommonWebView navigateToDuprSuccess={navigateToDuprSuccess} />
      </View>
    </SafeAreaView>
  );
};

export default DuprConnection;
