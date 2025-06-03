import React, { useState } from 'react';
import Header from '@components/Header';
import CommonWebView from '@components/WebView';
import { View } from 'react-native';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { styles } from '../styles';
import DuprSuccessPopup from '../DuprSuccessPopup';
import { Timeout } from '@constants/common';
import globalStyles from '@styles/globalStyles';

const DuprConnection = ({ route }) => {
  const {
    params: { title, rightText, from, onPressRightText = () => {} },
  } = route;

  const [alertModal, setAlertModal] = useState(false);

  const navigateToDuprSuccess = () => {
    setAlertModal(true);
    setTimeout(() => {
      closePopup();
    }, Timeout.timeout2Sec);
  };

  const closePopup = () => {
    setAlertModal(false);
    goBack();
  };

  return (
    <CommonSafeAreaView style={styles.container}>
      <Header
        title={title}
        goBack={goBack}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
        rightText={rightText}
        onPressRightText={onPressRightText}
      />
      <View style={[globalStyles.backgroundColorJetBlack, globalStyles.flex1]}>
        <View style={styles.duprWebviewContainer}>
          <CommonWebView navigateToDuprSuccess={navigateToDuprSuccess} />
        </View>
        {alertModal ? <DuprSuccessPopup /> : null}
      </View>
    </CommonSafeAreaView>
  );
};

export default DuprConnection;
