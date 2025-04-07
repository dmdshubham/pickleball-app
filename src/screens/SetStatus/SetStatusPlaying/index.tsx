import Text from '@components/Text';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Length,
  MapRadius,
  PointValue,
  Spacing,
  Timeout,
} from '@constants/common';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import {
  FavouriteSelected,
  LocBlack,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import { SetStatusPlayingProps } from './types';
import { RootState } from '@redux/store';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import { isGuestUser } from '@utils/authRoles';
import { setShowSignupModal } from '@redux/reducers/bottomTabActionSlice';
import { navigate } from '@utils/navUtils';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT } from '@constants/screens';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { setCourts } from '@redux/reducers/courtsSlice';
import PaginationFooter from '@components/PaginationFooter';
import { isiOS } from '@constants/platform';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Card from '@components/Card';
import SetStatusToggle from '@components/SetStatusToggle';
import globalStyles from '@styles/globalStyles';
import SearchBar from '@components/NewSearchBar';
import { t } from 'i18next';
import { useFetchCombinedCourts } from '@redux/hooks/useFetchCombinedCourts';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';

const SetStatusPlaying = ({
  onCourtSelect,
  setVisibility,
  visibility,
}: SetStatusPlayingProps) => {
  const [selectedCourt, setSelectedCourt] = useState(null);
  const { status } = useSelector(
    (state: RootState) => state?.reducer?.userStatus,
  );
  const dispatch = useDispatch();
  const isGuestLogin = isGuestUser();
  const [isLoadMore, setIsLoadMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [courtData, setcourtData] = useState([]);
  const [totalCourts, setTotalCourts] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [filteredData, setfilteredData] = useState([]);

  const { courtsData, loading, loadMoreCourts, loadingMore, hasMoreData } =
    useFetchCombinedCourts();
  const listData = courtsData?.locations;

  useEffect(() => {
    if (status?.playing_location_id) {
      const courtFromStore = courtsData?.Data?.find(
        court => status.playing_location_id === court.location_id,
      );
      if (courtFromStore) {
        setSelectedCourt(courtFromStore);
        onCourtSelect && onCourtSelect(courtFromStore);
      }
    }
  }, [status?.playing_location_id, courtsData?.Data]);

  useEffect(() => {
    if (searchText.trim() === '') {
      setfilteredData(listData);
    } else {
      const filtered = listData?.filter(court => {
        return court?.court_name
          .toLowerCase()
          .includes(searchText.toLowerCase());
      });
      setfilteredData(filtered);
    }
  }, [searchText, listData]);
  const handleSearch = value => setSearchText(value);

  const renderCourtTimeListItem = ({ item, index }) => {
    const isSelected = selectedCourt?.location_id === item?.location_id;
    const isFavorite = item?.flags?.includes('favorite');

    return (
      <TouchableOpacity onPress={() => handleCourtSelection(item)}>
        <Card>
          <View style={styles.listItemView}>
            <View style={styles.listFirstItemView}>
              {isFavorite ? <FavouriteSelected /> : <LocBlack />}
              <View style={styles.width100}>
                <Text
                  content={item?.court_name?.trim()}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontSmall4}
                  lineHeight={Spacing.large2}
                  style={styles.textStyle}
                />
                <Text
                  content={item?.full_address}
                  fontFamily={Fonts.sfProRegular}
                  fontSize={FontSizes.fontSmall4}
                  style={styles.textStyle}
                  color={Color.aquaMarine1}
                />
                <Text
                  content={
                    item?.count_friends_playing > CountInt.count0
                      ? `${item?.count_friends_playing} ${t('Labels.exploreScreen.FriendsPlaying')}`
                      : item?.count_friends_playing +
                        ` ${t('Labels.exploreScreen.friend')} ${t('Labels.exploreScreen.Playing')}`
                  }
                  fontFamily={Fonts.sfProRegular}
                  fontSize={FontSizes.fontSmall4}
                  style={styles.textStyle}
                  color={Color.white}
                />
              </View>
            </View>
            {isSelected ? (
              <RadioSelected
                strokColor={Color.black}
                fillColor={Color.arcticLime}
              />
            ) : (
              <RadioUnseleted fillColor={Color.lightGrey} />
            )}
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  const handleCourtSelection = court => {
    if (selectedCourt?.location_id === court?.location_id) {
      setSelectedCourt(null);
      onCourtSelect && onCourtSelect(null);
    } else {
      setSelectedCourt(court);
      onCourtSelect && onCourtSelect(court);
    }
  };

  const addCourtPress = () => {
    if (isGuestLogin) {
      dispatch(setShowSignupModal(true));
    } else {
      navigate(ADD_COURT_NAVIGATOR, {
        screen: ADD_NEW_COURT,
      });
    }
  };

  const handleLoadMore = () => {
    if (
      totalCourts > listData?.length &&
      currentPage < totalCourts / Length.length20
    ) {
      setIsLoadMore(true);
      setCurrentPage(currentPage + 1);
      loadMoreData(currentPage + 1);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <KeyboardAvoidView>
        {loading && !isLoadMore && (
          <ActivityIndicatorComponent visible={loading} withModal={false} />
        )}
        <View style={styles.locationContainer}>
          <>
            {listData.length > CountInt.count0 ? (
              <SetStatusToggle
                setVisibility={setVisibility}
                visibility={visibility}
              />
            ) : null}

            <View style={globalStyles.marginTop24} />
            {listData.length > CountInt.count0 ? (
              <Text
                content="Labels.setStatus.Select_Courts"
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium3}
                color={Color.white}
                lineHeight={Spacing.large3}
                style={globalStyles.marginBottom11}
              />
            ) : null}
            {listData.length > CountInt.count0 ? (
              <SearchBar
                searchText={searchText}
                handleSearch={handleSearch}
                placeHolder={'Placeholders.SEARCH_COURT'}
              />
            ) : null}
            <FlatList
              data={searchText ? filteredData : listData}
              keyExtractor={(item, index) => `${item.location_id}_${index}`}
              renderItem={renderCourtTimeListItem}
              contentContainerStyle={styles.flatlistStyle}
              onEndReached={handleLoadMore}
              onEndReachedThreshold={PointValue.point5}
              showsVerticalScrollIndicator={false}
              scrollEnabled
              scrollEventThrottle={isiOS ? Timeout.Timeout700 : CountInt.count0}
              ListEmptyComponent={() => {
                !loading &&
                  filteredData.length === 0 &&
                  listData?.length > CountInt.count0 && (
                    <NoCourtData addCourtPress={addCourtPress} />
                  );
              }}
              ListFooterComponent={() =>
                isLoadMore ? <PaginationFooter /> : null
              }
            />
          </>
        </View>
      </KeyboardAvoidView>
    </View>
  );
};

export default SetStatusPlaying;
