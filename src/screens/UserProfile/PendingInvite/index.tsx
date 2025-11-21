import React, { Fragment, useEffect, useRef, useState } from 'react';
import { RefreshControl, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { useDispatch, useSelector } from 'react-redux';

import Header from '@components/Header';
import ListComponent from '../component/ListComponent';
import CommonAlertModal from '@components/CommonAlertModal';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import NoDataComponent from '@components/NoDataComponent';

import { goBack } from '@utils/navUtils';
import { createStyles } from './styles';

import { resendInvite } from '../reducers/handlePendingInviteSlice';
import { deletePendingInvite } from '../reducers/deletePendingInviteSlice';

import { Color, CountInt, Durations, Flex } from '@constants/common';
import { RootState } from '@redux/store';
import PaginationFooter from '@components/PaginationFooter';
import { usePendingInvite } from '@screens/Friends/hooks/usePendingInvite';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import HorizontalRule from '@components/HorizontalRule';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const PendingInvite = () => {
  const dispatch = useDispatch();

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const onEndReachedInvitedList = useRef(false);

  const { state: resendStatus, loading: loadingResend } = useSelector(
    (state: RootState) => state.reducer.resendInvitesSlice,
  );

  const { state: deleteStatus, loading: loadingDelete } = useSelector(
    (state: RootState) => state.reducer.deletePendingInviteSlice,
  );

  const {
    invitedList,
    inviteLoading,
    loadMoreInvitedList,
    inviteLoadMore,
    inviteHasMoreData,
    fetchPendingInvite,
  } = usePendingInvite();
  useEffect(() => {
    fetchPendingInvite(CountInt.count1, CountInt.count10);
  }, [resendStatus, deleteStatus]);
  useEffect(() => {
    if (invitedList) {
      setIsProcessing(false);
    }
  }, [invitedList]);
  const handleResendInvite = (userId: string) => {
    setIsProcessing(true);
    dispatch(resendInvite({ friend_user_id: userId }));
  };

  const resetMomentumInvited = () => {
    onEndReachedInvitedList.current = false;
  };

  const confirmDeleteInvite = () => {
    if (selectedUserId) {
      setShowDeleteModal(false);
      setTimeout(() => {
        dispatch(deletePendingInvite(selectedUserId));
      }, Durations.Low);
    }
  };

  const handleLoadMoreInvited = () => {
    if (inviteHasMoreData && !inviteLoadMore) {
      onEndReachedInvitedList.current = true;
      loadMoreInvitedList();
    }
  };

  const onRefresh = async () => {
    setIsRefreshing(true);
    fetchPendingInvite(CountInt.count1, CountInt.count10);
    setIsRefreshing(false);
  };

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent
        visible={inviteLoading || loadingResend || loadingDelete}
      />

      <Header
        goBack={goBack}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
        title="Buttons.BACK"
      />
      {!theme.dark && <HorizontalRule style={styles.horizontalRule} />}
      <View
        style={[
          { backgroundColor: theme.colors.background },
          { flex: Flex.flex1 },
        ]}>
        <Text
          content="Labels.myAccount.pendingInvitesHeading"
          style={styles.headerStyle}
        />
        <FlatList
          data={invitedList?.data || []}
          keyExtractor={item => item?.uuid}
          style={styles.marginBottom100}
          onMomentumScrollBegin={resetMomentumInvited}
          renderItem={({ item }) => (
            <ListComponent
              item={item}
              button1Title="Buttons.RESEND"
              button2Title="Buttons.DELETE"
              onPressButton1={() => handleResendInvite(item.uuid)}
              onPressButton2={() => {
                setSelectedUserId(item.uuid);
                setShowDeleteModal(true);
              }}
              disabled={isProcessing}
            />
          )}
          ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
          ListEmptyComponent={
            inviteLoading || loadingResend || loadingDelete ? null : (
              <NoDataComponent noDataText="Labels.myAccount.noInviteFound" />
            )
          }
          onEndReached={() => handleLoadMoreInvited()}
          ListFooterComponent={() =>
            inviteLoadMore ? <PaginationFooter /> : null
          }
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
            />
          }
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
        />

        <CommonAlertModal
          showBlurBackground
          isSheetVisible={showDeleteModal}
          onPressFilledButton={confirmDeleteInvite}
          onPressTransparentButton={() => setShowDeleteModal(false)}
          content="Labels.myAccount.deleteRequestMsg"
          contentStyle={styles.contentStyle}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default PendingInvite;
