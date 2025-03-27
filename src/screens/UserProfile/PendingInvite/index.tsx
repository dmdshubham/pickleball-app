import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { SafeAreaView, View } from 'react-native';
import { styles } from './styles';
import { FlatList } from 'react-native-gesture-handler';
import ListComponent from '../component/ListComponent';
import CommonAlertModal from '@components/CommonAlertModal';
import { useState } from 'react';

const dummyData = [
  { name: 'Dwaine Wright', address: 'New York, NY US', date: '3d', image: '' },
  { name: 'John Jones', address: 'New Hampton, NH', date: '4d', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
];

const PendingInvite = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeAreaStyle}>
      <Header goBack={goBack} title="Buttons.BACK" />
      <FlatList
        data={dummyData}
        style={styles.marginBottom200}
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
