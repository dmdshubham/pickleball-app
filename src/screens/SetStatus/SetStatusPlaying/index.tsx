import Text from '@components/Text';
import {
  Fonts,
  FontSizes,
  Length,
  MapRadius,
  PointValue,
  Timeout,
} from '@constants/common';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { LocBlack, RadioSelected, RadioUnseleted } from '@assets/images';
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

const SetStatusPlaying = ({ onCourtSelect }: SetStatusPlayingProps) => {
  const { courts } = useSelector((state: RootState) => state?.reducer?.courts);
  const [selectedCourt, setSelectedCourt] = useState(null);
  const { status } = useSelector(
    (state: RootState) => state?.reducer?.userStatus,
  );
  const dispatch = useDispatch();

  const isGuestLogin = isGuestUser();

  const { courtsData, loading, loadMoreData } = useFetchCourts(MapRadius);
  const [isLoadMore, setIsLoadMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (courtsData?.length > 0) {
      setFilteredData(prev => {
        const newCourtsData =
          currentPage === 1 ? courtsData : [...prev, ...courtsData];
        const uniqueData = Array.from(
          new Map(
            newCourtsData.map(item => [item?.location_id, item]),
          ).values(),
        );
        return uniqueData;
      });

      if (currentPage === 1) {
        dispatch(setCourts(courtsData));
      }
    }
    setIsLoadMore(false);
  }, [courtsData, currentPage, dispatch]);

  useEffect(() => {
    if (
      status?.status === Labels.setStatus.playingAt &&
      status?.playing_location_id
    ) {
      const courtFromStore = courtsData.find(
        court => status.playing_location_id === court.location_id,
      );
      if (courtFromStore) {
        setSelectedCourt(courtFromStore);
        onCourtSelect && onCourtSelect(courtFromStore);
      }
    }
  }, [status?.playing_location_id, courtsData]);

  const renderCourtTimeListItem = ({ item, index }) => {
    const isSelected = selectedCourt?.location_id === item?.location_id;

    return (
      <TouchableOpacity onPress={() => handleCourtSelection(item)}>
        <View key={index} style={styles.courtListViewItem}>
          <View style={styles.courtNameContainer}>
            <LocBlack />
            <Text
              content={item?.court_name}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.courtName}
            />
          </View>
          {isSelected ? <RadioSelected /> : <RadioUnseleted />}
        </View>
      </TouchableOpacity>
    );
  };

  const handleCourtSelection = court => {
    if (selectedCourt?.location_id === court.location_id) {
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
    const pageValue =
      filteredData && filteredData?.length / Length.length10 + Length.length1;
    if (Number.isInteger(pageValue)) {
      if (pageValue > 1) setIsLoadMore(true);
      setCurrentPage(pageValue);
      loadMoreData(pageValue);
    }
  };

  return (
    <View style={styles.mainContainer}>
      {loading && !isLoadMore && (
        <ActivityIndicatorComponent visible={loading} />
      )}
      {/* <Text
        content={Labels.setStatus.Location}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        style={styles.locTxt}
      />
      <Text
        content={Labels.setStatus.Based_On_Location}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontSmall2}
      /> */}
      <View style={styles.locationContainer}>
        {filteredData.length === 0 && !loading ? (
          <NoCourtData addCourtPress={addCourtPress} />
        ) : (
          <FlatList
            data={filteredData}
            keyExtractor={(item, index) => `${item.location_id}_${index}`}
            renderItem={renderCourtTimeListItem}
            contentContainerStyle={styles.flatlistStyle}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={PointValue.point5}
            showsVerticalScrollIndicator={false}
            scrollEnabled
            scrollEventThrottle={isiOS ? Timeout.Timeout700 : 0}
            ListFooterComponent={() =>
              isLoadMore ? <PaginationFooter /> : null
            }
          />
        )}
      </View>
    </View>
  );
};

export default SetStatusPlaying;
