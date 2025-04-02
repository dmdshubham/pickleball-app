import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { SafeAreaView, View } from 'react-native';
import { styles } from './styles';
import { FlatList } from 'react-native-gesture-handler';
import ListComponent from '../component/ListComponent';
import CommonAlertModal from '@components/CommonAlertModal';
import { useEffect, useState } from 'react';
import { dummyData } from '../../../data/DummyDataList';
import globalStyles from '@styles/globalStyles';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { getPendingInviteList } from '@screens/Friends/reducers/pendingInviteSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import NoDataComponent from '@components/NoDataComponent';
import useFollowUser from '@redux/hooks/useFollowUser';

const PendingInvite = () => {
  const [isVisible, setIsVisible] = useState(false);
  const dispatch = useDispatch();

  const { pendingInviteData, loading } = useSelector(
    (state: RootState) => state.reducer.pendingInviteSlice,
  );
  const { data, loading: resendrequestLoading, followUser } = useFollowUser();

  useEffect(() => {
    dispatch(getPendingInviteList());
  }, []);

  console.log('==============================');

  console.log(data);
  console.log('==============================');
  const resendRequest = (id: string) => {
    followUser(id);
  };
  return (
    <SafeAreaView style={styles.safeAreaStyle}>
      <ActivityIndicatorComponent visible={loading} />

      <Header
        goBack={goBack}
        titleStyle={globalStyles.headerTitle}
        containerStyle={globalStyles.headerContainer}
        title="Buttons.BACK"
      />
      <FlatList
        data={pendingInviteData?.data}
        style={styles.marginBottom100}
        renderItem={({ item }) => (
          <ListComponent
            item={item}
            button1Title={'Buttons.RESEND'}
            button2Title={'Buttons.DELETE'}
            onPressButton1={() => resendRequest(item?.uuid)}
            onPressButton2={() => setIsVisible(true)}
          />
        )}
        ListEmptyComponent={() => (
          <NoDataComponent noDataText={'Labels.myAccount.noInviteFound'} />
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
