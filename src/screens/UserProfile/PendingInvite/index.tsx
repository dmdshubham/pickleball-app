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
import { resendInvite } from '../reducers/handlePendingInviteSlice';
import { deletePendingInvite } from '../reducers/deletePendingInviteSlice';
import { Durations } from '@constants/common';

const PendingInvite = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [userId, setUserId] = useState(null);
  const dispatch = useDispatch();

  const { pendingInviteData, loading } = useSelector(
    (state: RootState) => state.reducer.pendingInviteSlice,
  );

  const { state: deleteInviteData, loading: deletePendingInviteLoading } =
    useSelector((state: RootState) => state.reducer.deletePendingInviteSlice);

  const { state, loading: resendInviteLoading } = useSelector(
    (state: RootState) => state.reducer.resendInvitesSlice,
  );
  useEffect(() => {
    dispatch(getPendingInviteList());
  }, [state, deleteInviteData]);

  const handleResendInvite = (id: string) => {
    const params = {
      friend_user_id: id,
    };
    dispatch(resendInvite(params));
  };

  const handleDeleteInvite = () => {
    setIsVisible(false);
    setTimeout(() => {
      dispatch(deletePendingInvite(userId));
    }, Durations.Low);
  };
  return (
    <SafeAreaView style={styles.safeAreaStyle}>
      <ActivityIndicatorComponent
        visible={loading || resendInviteLoading || deletePendingInviteLoading}
      />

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
            onPressButton1={() => handleResendInvite(item?.uuid)}
            onPressButton2={() => {
              setUserId(item?.uuid);
              setIsVisible(true);
            }}
          />
        )}
        ListEmptyComponent={() => (
          <NoDataComponent noDataText={'Labels.myAccount.noInviteFound'} />
        )}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={isVisible}
        onPressFilledButton={() => handleDeleteInvite()}
        onPressTransparentButton={() => setIsVisible(false)}
        content={'Labels.myAccount.deleteRequestMsg'}
        contentStyle={styles.contentStyle}
      />
    </SafeAreaView>
  );
};

export default PendingInvite;
