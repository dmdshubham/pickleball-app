import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ListItem from '@components/CourtsList/ListItem';
import EmptyCourt from '@components/EmptyCourt';
import Header from '@components/Header';
import SearchBar from '@components/NewSearchBar';
import PaginationFooter from '@components/PaginationFooter';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Height,
  PAYWALL_OFFERINGS,
  PointValue,
  Timeout,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import * as screens from '@constants/screens';
import { usePaywall } from '@hooks/usePaywall';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { useFetchManageCourts } from '@redux/hooks/useFetchManageCourts';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { Court } from '@types/common';
import { goBack, navigate } from '@utils/navUtils';
import { t } from 'i18next';
import { useEffect, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import { createStyles } from './styles';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const ManageCourt = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [filteredData, setFilteredData] = useState<null | Court[]>(null);
  const [currentSearchText, setCurrentSearchText] = useState('');

  const { courtsData, loading, loadMoreCourts, loadingMore, hasMoreData } =
    useFetchManageCourts();
  const userProps = useUserTrackingProps();

  const { checkAlreadyCreatedCourt, isCourtCountChecking } = useFetchCourts();

  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );

  const hasUnlimitedAccess =
    !!userData?.role_permissions?.PBGO_UNLIMITED_ACCESS ||
    !!userData?.role_permissions?.PBGO_ADMIN;

  const onEndReachedCalledDuringMomentum = useRef(false);

  const { triggerPaywall, isSubscribed } = usePaywall();
  const openPaywall = () => {
    triggerPaywall({
      offeringKey: PAYWALL_OFFERINGS.ADD_COURT,
      onAlreadySubscribed: () => {
        navigate(screens.ADD_COURT_NAVIGATOR, {
          screen: screens.ADD_NEW_COURT,
          params: {
            routeFrom: screens.MANAGE_COURT,
          },
        });
      },
      onClose: () => {},
    });
  };

  const handleBack = () => {
    goBack();
  };

  useEffect(() => {
    if (currentSearchText.trim() === '') {
      setFilteredData(courtsData);
    } else {
      const filtered = courtsData?.filter(item =>
        item?.court_name
          ?.toLowerCase()
          ?.includes(currentSearchText.toLowerCase()),
      );
      setFilteredData(filtered);
    }
  }, [currentSearchText, courtsData]);

  const addCourtPress = async () => {
    const courtCount = await checkAlreadyCreatedCourt();
    if (hasUnlimitedAccess) {
      navigate(screens.ADD_COURT_NAVIGATOR, {
        screen: screens.ADD_NEW_COURT,
        params: {
          routeFrom: screens.MANAGE_COURT,
        },
      });
    } else if (
      courtCount?.owned_courts_count >= CountInt.count1 &&
      !isSubscribed
    ) {
      setTimeout(() => {
        openPaywall();
      }, Timeout.timeout100);
    } else {
      navigate(screens.ADD_COURT_NAVIGATOR, {
        screen: screens.ADD_NEW_COURT,
        params: {
          routeFrom: screens.MANAGE_COURT,
        },
      });
    }
    amplitudeTrackEvent(amplitudeEvents.ADD_COURT, userProps, {
      screenName: screens.EXPLORE_FEED,
    });
  };

  const handleLoadMore = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedCalledDuringMomentum.current = true;
      loadMoreCourts();
    }
  };

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };
  return (
    <CommonSafeAreaView style={styles.mainContainer}>
      <ActivityIndicatorComponent visible={loading || isCourtCountChecking} />
      <Header
        goBack={handleBack}
        title={'Buttons.BACK'}
        containerStyle={globalStyles.backgroundColorChineseBlack}
      />
      <View style={[globalStyles.backgroundColorJetBlack, globalStyles.flex1]}>
        <View style={styles.subContainer}>
          <SearchBar
            searchText={currentSearchText}
            handleSearch={setCurrentSearchText}
            placeHolder={t('Labels.addCourt.search')}
            autoFocus={false}
            isNumberAccept={true}
            style={{ height: Height.height48 }}
          />
        </View>
        <View style={styles.TextRowWrapper}>
          <Text
            content={t('Labels.myAccount.managedCourt')}
            color={theme.colors.text}
            fontSize={FontSizes.fontMedium3}
            fontFamily={Fonts.workSansSemiBold}
          />
          <Text
            content={t('Labels.exploreScreen.AddCourt')}
            links={[
              {
                text: t('Labels.exploreScreen.AddCourt'),
                onPress: addCourtPress,
                style: {
                  color: Color.arcticLime,
                }}
            
          ]}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          style={globalStyles.header3}
        />
      </View>
      <View style={styles.listView}>
        <FlatList
          data={filteredData ?? []}
          onEndReachedThreshold={PointValue.point5}
          onEndReached={handleLoadMore}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => `${item?.court_id}-${index}`}
          scrollEnabled
          nestedScrollEnabled
          scrollEventThrottle={isiOS ? Timeout.Timeout700 : CountInt.count0}
          onMomentumScrollBegin={resetMomentumFlag}
          ListEmptyComponent={
            <View>
              {!loading && (
                <EmptyCourt title={t('Labels.exploreScreen.EmptyCourt')} />
              )}
            </View>
          }
          renderItem={({ item }) => (
            <ListItem
              item={item}
              routeFrom={screens.MANAGE_COURT}
              isBack={false}
              isEditIcon={true}
            />
          )}
          ListFooterComponent={loadingMore ? <PaginationFooter /> : null}
        />
      </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default ManageCourt;
