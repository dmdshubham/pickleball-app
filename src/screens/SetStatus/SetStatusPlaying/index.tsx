import Text from '@components/Text';
import { Fonts, FontSizes, Length, MapRadius } from '@constants/common';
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

const SetStatusPlaying = ({ onCourtSelect }: SetStatusPlayingProps) => {
  const { courts } = useSelector((state: RootState) => state?.reducer?.courts);
  const [selectedCourt, setSelectedCourt] = useState(null);
  const { status } = useSelector(
    (state: RootState) => state?.reducer?.userStatus,
  );
  const dispatch = useDispatch();

  const isGuestLogin = isGuestUser();

  const { courtsData, loading, refetch } = useFetchCourts(MapRadius);
  const [isLoadMore, setIsLoadMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (courtsData?.length > 0) {
      setFilteredData((prev) => (currentPage === 1 ? courtsData : [...prev, ...courtsData]));
      if (currentPage === 1) {
        dispatch(setCourts(courtsData));
      }
    }
    setIsLoadMore(false);
  }, [courtsData, dispatch, currentPage]);

  useEffect(() => {
    if (
      status?.status === Labels.setStatus.playing &&
      status?.playing_location_id
    ) {
      const courtFromStore = courtsData.find(
        (court) => status.playing_location_id === court.location_id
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

  const handleCourtSelection = (court) => {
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
    if (!isLoadMore && courtsData?.length === Length.length10) {
      setIsLoadMore(true);
      setCurrentPage((prev) => prev + 1);
      refetch(currentPage + 1);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <Text
        content={Labels.setStatus.Location}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        style={styles.locTxt}
      />
      <Text
        content={Labels.setStatus.Based_On_Location}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontSmall2}
      />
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
            onEndReachedThreshold={0.5}
            ListFooterComponent={() => (isLoadMore ? <PaginationFooter /> : null)}
          />
        )}
      </View>
    </View>
  );
};

export default SetStatusPlaying;
