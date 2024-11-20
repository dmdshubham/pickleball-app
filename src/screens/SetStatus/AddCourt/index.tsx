import { View, FlatList, ActivityIndicator } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { ButtonRole, FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import ListItem from './ListItem';
import { CourtListingProps } from './Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { Color } from '@constants/common';
import { useEffect, useState } from 'react';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import { setShowSignupModal } from '@redux/reducers/bottomTabActionSlice';
import { navigate } from '@utils/navUtils';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT } from '@constants/screens';
import { isGuestUser } from '@utils/authRoles';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useFetchCombinedCourts } from '@redux/hooks/useFetchCombinedCourts';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const AddCourt = ({ handleClose, onSaveCourts }: CourtListingProps) => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [hasScrolled, setHasScrolled] = useState(false);
  const isGuestLogin = isGuestUser();
  const [selectedCourts, setSelectedCourts] = useState([]);
  const { t } = useTranslation();
  const { preferred_locations } = useSelector(
    state => state?.reducer?.userStatus?.status,
  );

  const { courtsData, loading, loadMoreCourts, loadingMore } = useFetchCombinedCourts();
  const listData = courtsData?.locations;

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredData(listData);
    } else {
      const filtered = listData?.filter(court =>
        court?.court_name.toLowerCase().includes(searchText.toLowerCase()),
      );
      setFilteredData(filtered);
    }
  }, [searchText, listData]);

  useEffect(() => {
    const preSelectedCourts = listData?.filter(court =>
      preferred_locations?.some(
        preferred => preferred.court_id === court.court_id,
      ),
    );

    setSelectedCourts(
      preSelectedCourts?.map(court => ({
        court_id: court?.court_id,
        court_name: court?.court_name,
        location_id: court?.location_id,
      })),
    );
  }, [listData, preferred_locations]);

  const handleSearch = value => setSearchText(value);

  const handleSelectCourt = court => {
    setSelectedCourts(prevSelected => {
      const exists = prevSelected.some(
        selectedCourt => selectedCourt?.court_id === court?.court_id,
      );
      if (exists) {
        return prevSelected?.filter(
          selectedCourt => selectedCourt?.court_id !== court?.court_id,
        );
      }
      return [
        ...prevSelected,
        {
          court_id: court?.court_id,
          court_name: court?.court_name,
          location_id: court?.location_id,
        },
      ];
    });
  };

  const isSaveDisabled = !selectedCourts || selectedCourts.length === 0;

  const handleSave = () => {
    if (selectedCourts.length > 0) {
      onSaveCourts(selectedCourts);
      handleClose();
    }
  };

  const addCourtPress = () => {
    if (isGuestLogin) {
      setShowSignupModal(true);
    } else {
      handleClose();
      navigate(ADD_COURT_NAVIGATOR, { screen: ADD_NEW_COURT });
    }
  };

  const isEmpty = listData?.length === 0;

  // Footer loader component to show when loading more data
  const renderFooter = () => {
    return loadingMore ? (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="large" color={Color.arcticLime} />
        <Text content="Loading more..." style={styles.footerText} />
      </View>
    ) : null;
  };

  return (
    <ModalView onRequestClose={handleClose}>
      {loading ? (
        <ActivityIndicatorComponent visible={loading} />
      ) : (
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.textView}>
              <Text
                content={'Labels.setStatus.Select_Courts'}
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontLarge4}
                style={styles.topHeadingText}
              />
              <SearchBar
                searchText={searchText}
                handleSearch={handleSearch}
                placeHolder={'Placeholders.SEARCH_COURT'}
              />
              <Text
                content={t('Labels.onboarding.Cant_Find_Court')}
                links={[
                  {
                    text: t('Labels.onboarding.Add_Court'),
                    onPress: addCourtPress,
                    style: { color: Color.arcticLime },
                  },
                ]}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall2}
                style={styles.textBottomSpace}
              />

              {isEmpty ? (
                <NoCourtData addCourtPress={addCourtPress} />
              ) : (
                <FlatList
                  data={filteredData}
                  keyExtractor={(item, index) => item.location_id + index}
                  renderItem={({ item }) => (
                    <ListItem
                      item={item}
                      handleSelectCourt={() => handleSelectCourt(item)}
                      selectedCourts={selectedCourts}
                    />
                  )}
                  onEndReached={loadMoreCourts}
                  onEndReachedThreshold={0.8}
                  ListFooterComponent={renderFooter} // Add the footer loader here
                  onScrollBeginDrag={() => setHasScrolled(true)} // Track scrolling
                />
              )}
            </View>
          </View>
          <View style={styles.bottomSpace}>
            <OnboardingFooter
              backTitle={'Buttons.CANCEL'}
              nextTitle={'Buttons.SAVE'}
              onBackPress={handleClose}
              onNextPress={handleSave}
              role={isSaveDisabled ? ButtonRole.default : ButtonRole.primary}
            />
          </View>
        </View>
      )}
    </ModalView>
  );
};

export default AddCourt;
