import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { SafeAreaView, View } from 'react-native';
import { styles } from './styles';
import { FlatList } from 'react-native-gesture-handler';
import ListComponent from '../component/ListComponent';
import CommonAlertModal from '@components/CommonAlertModal';
import { useState } from 'react';
import { dummyData } from '../../../data/DummyDataList';
import globalStyles from '@styles/globalStyles';

const PendingInvite = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeAreaStyle}>
      <Header
        goBack={goBack}
        titleStyle={globalStyles.headerTitle}
        containerStyle={globalStyles.headerContainer}
        title="Buttons.BACK"
      />
      <FlatList
        data={dummyData}
        style={styles.marginBottom100}
        renderItem={({ item }) => (
          <ListComponent
            item={item}
            button1Title={'Buttons.RESEND'}
            button2Title={'Buttons.DELETE'}
            onPressButton1={() => {}}
            onPressButton2={() => setIsVisible(true)}
          />
        )}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={isVisible}
        onPressFilledButton={() => setIsVisible(false)}
        onPressTransparentButton={() => setIsVisible(false)}
        content={'Labels.myAccount.deleteRequestMsg'}
        contentStyle={styles.contentStyle}
      />
    </SafeAreaView>
  );
};

export default PendingInvite;
