import { View, FlatList, ScrollView } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { ButtonRole, FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import ListItem from './ListItem';
import { CourtListingProps } from './Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { Color } from '@constants/common';
import { useEffect, useState } from 'react';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import { setShowSignupModal } from '@redux/reducers/bottomTabActionSlice';
import { navigate } from '@utils/navUtils';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT } from '@constants/screens';
import { isGuestUser } from '@utils/authRoles';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

const AddCourt = ({
  handleClose,
  listData,
  onSaveCourts,
}: CourtListingProps) => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const isGuestLogin = isGuestUser();
  const [selectedCourts, setSelectedCourts] = useState([]);
  const { t } = useTranslation();
  const { preferred_locations } = useSelector(
    state => state?.reducer?.userStatus?.status,
  );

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
    // Pre-select courts from preferred_locations if present in listData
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
      const exists = prevSelected.some(selectedCourt => selectedCourt?.court_id === court?.court_id);
      if (exists) {
        return prevSelected?.filter(
          selectedCourt => selectedCourt?.court_id !== court?.court_id,
        );
      }
      return [
        ...prevSelected,
        { court_id: court?.court_id, court_name: court?.court_name, location_id: court?.location_id },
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

  /** TODO: pagination changes yet to be done from BE */
  const loadMoreCourts = () => {
    if (!loadingMore) {
      setLoadingMore(true);
      setTimeout(() => {
        const newPage = currentPage + 1;
        const moreCourts = listData?.slice(0, newPage * 10);
        setFilteredData(moreCourts);
        setCurrentPage(newPage);
        setLoadingMore(false);
      }, 1500);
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

  return (
    <ModalView onRequestClose={handleClose}>
      <View style={styles.centeredView}>
        <ScrollView style={styles.modalView}>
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
                // onEndReached={loadMoreCourts}
                // onEndReachedThreshold={0.5}
              />
            )}
          </View>
        </ScrollView>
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
    </ModalView>
  );
};

export default AddCourt;
