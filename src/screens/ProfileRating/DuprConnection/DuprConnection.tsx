import React, { useState } from 'react';
import Header from '@components/Header';
import CommonWebView from '@components/WebView';
import { View } from 'react-native';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { createStyle } from '../styles';
import DuprSuccessPopup from '../DuprSuccessPopup';
import { Timeout } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const DuprConnection = ({ route }) => {
  const {
    params: { title, rightText, from, onPressRightText = () => {} },
  } = route;

  const [alertModal, setAlertModal] = useState(false);
  const { theme } = useTheme();
  const styles = createStyle(theme);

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
    <CommonSafeAreaView>
      <Header
        title={title}
        goBack={goBack}
        rightText={rightText}
        rightTextStyle={styles.headerRightText}
        onPressRightText={onPressRightText}
      />
      <View style={[styles.container, globalStyles.flex1]}>
        <View style={styles.duprWebviewContainer}>
          <CommonWebView navigateToDuprSuccess={navigateToDuprSuccess} />
        </View>
        {alertModal ? <DuprSuccessPopup /> : null}
      </View>
    </CommonSafeAreaView>
  );
};

export default DuprConnection;
