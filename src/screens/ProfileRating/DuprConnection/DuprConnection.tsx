import React from 'react';
import Header from '@components/Header';
import CommonWebView from '@components/WebView';
import { View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import { DUPR_SUCCESS, FINAL_RATINGS, MY_ACCOUNT } from '@constants/screens';
import { goBack, replace } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { styles } from '../styles';

const DuprConnection = ({ route }) => {
  const {
    params: { title, rightText, from },
  } = route;

  const navigateToDuprSuccess = () => {
    from !== MY_ACCOUNT
      ? replace(DUPR_SUCCESS)
      : replace(FINAL_RATINGS, { from: MY_ACCOUNT });
  };

  return (
    <View style={globalStyles.flex1}>
      <CommonSafeAreaView>
        <Header
          title={title}
          //rightText={rightText} //Time being disabling HELP
          goBack={goBack}
        />
        <View style={styles.duprWebviewContainer}>
          <CommonWebView navigateToDuprSuccess={navigateToDuprSuccess} />
        </View>
      </CommonSafeAreaView>
    </View>
  );
};

export default DuprConnection;
