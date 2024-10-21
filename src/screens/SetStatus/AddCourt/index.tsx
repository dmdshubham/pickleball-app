import { View, ScrollView, SectionList } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import ListItem from './ListItem';
import { CourtListingProps } from './Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { Color } from '@constants/common';
import { useEffect, useState, useMemo } from 'react';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import { setShowSignupModal } from '@redux/reducers/bottomTabActionSlice';
import { navigate } from '@utils/navUtils';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT } from '@constants/screens';
import { isGuestUser } from '@utils/authRoles';

const AddCourt = ({ handleClose, listData, favcourts }: CourtListingProps) => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const isGuestLogin = isGuestUser();

  // creating a section list for fav courts and nearby courts
  const SelectCourtsList = useMemo(
    () => [
      {
        title: Labels.setStatus.Your_Fav_Courts,
        data: favcourts?.map(court => ({
          name: court.court_name,
          isChecked: false,
        })),
      },
      {
        title: Labels.setStatus.All_Nearby_Courts,
        data: listData?.map(court => ({
          name: court.court_name,
          isChecked: false,
        })),
      },
    ],
    [favcourts, listData],
  );

  const handleSearch = (value: string) => setSearchText(value);

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredData(SelectCourtsList);
    } else {
      const courtsFilteredData = SelectCourtsList.map(section => ({
        ...section,
        data: section.data.filter(court =>
          court.name.toLowerCase().includes(searchText.toLowerCase()),
        ),
      }));
      setFilteredData(courtsFilteredData);
    }
  }, [searchText, SelectCourtsList]);

  const isEmpty = favcourts?.length === 0 && listData?.length === 0;

  const addCourtPress = () => {
    if (isGuestLogin) {
      setShowSignupModal(true);
    } else {
      handleClose();
      navigate(ADD_COURT_NAVIGATOR, {
        screen: ADD_NEW_COURT,
      });
    }
  };

  return (
    <ModalView>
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
              content={'Labels.onboarding.Cant_Find_Court'}
              links={[
                {
                  text: Labels.onboarding.Add_Court,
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
              <SectionList
                sections={filteredData}
                scrollEnabled={false}
                keyExtractor={(item, index) => item.name + index}
                renderItem={({ item, section: { title } }) => (
                  <ListItem item={item} screen={title} />
                )}
                renderSectionHeader={({ section: { title } }) => (
                  <View style={styles.sectionTitleView}>
                    <Text
                      content={title}
                      fontFamily={Fonts.workSansSemiBold}
                      fontSize={FontSizes.fontMedium5}
                    />
                    <View style={styles.horizontalLine} />
                  </View>
                )}
              />
            )}
          </View>
        </ScrollView>
        <View style={styles.bottomSpace}>
          <OnboardingFooter
            backTitle={'Buttons.CANCEL'}
            nextTitle={'Buttons.SAVE'}
            onBackPress={handleClose}
            onNextPress={() => {}}
          />
        </View>
      </View>
    </ModalView>
  );
};

export default AddCourt;
