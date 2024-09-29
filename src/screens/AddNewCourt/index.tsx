import { useEffect, useState } from 'react';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { Buttons, Labels } from '@constants/labels';
import OnboardingFooter from '@components/Footer/Onboarding';
import AddCourtAddress from './AddCourtAddress';
import AddCourtDetails from './AddCourtDetails';
import StepHeader from '@components/StepHeader';
import globalStyles from '@styles/globalStyles';
import { View } from 'react-native';
import { ADD_COURT_SUCCESS } from '@constants/screens';
import { useAmenities } from '@redux/hooks/useAmenities';
import { useNetlines } from '@redux/hooks/useNetlines';
import useAddCourtDetails from '@redux/hooks/useAddCourtDetails';

const AddNewCourt = () => {
  const navigation = useNavigation<NavigationProp>();
  const [showMap, setShowMap] = useState(true);
  const [autoSuggestLocation, setAutoSuggestLocation] = useState(null);
  const { getAmenitiesData } = useAmenities();
  const { getNetlinesData } = useNetlines();
  const [courtDetails, setCourtDetails] = useState({
    courtName: '',
    locationName: '',
    selectedNumber: 0,
    tabTitle: '',
    amenities: [],
  });

  const { loading, sendCourtDetails } = useAddCourtDetails();

  const handleNext = () => {
    if (showMap) {
      setShowMap(false);
    } else {
      navigation.navigate(ADD_COURT_SUCCESS);
    }
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  useEffect(() => {
    getAmenitiesData();
    getNetlinesData();
  }, []);

  const handleAutoSuggestLocation = details => setAutoSuggestLocation(details);

  const handleCourtDetailsChange = (newDetails) => {
    setCourtDetails(prev => ({ ...prev, ...newDetails }));
    sendCourtDetails(newDetails); // TODO: BE API is still not proper will integrate once everything gets ready
  };

  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <StepHeader
          heading={Labels.addCourt.Add_New_Court}
          subHeading={
            showMap
              ? Labels.addCourt.Default_View_Subheading
              : Labels.addCourt.Fill_Court_Details
          }
          styles={globalStyles.width80}
        />
      </View>
      {showMap ? (
        <AddCourtAddress onSelectLocation={handleAutoSuggestLocation} />
      ) : (
        <AddCourtDetails 
          autoSuggestLocation={autoSuggestLocation}
          onDetailsChange={handleCourtDetailsChange}
        />
      )}
      <OnboardingFooter
        backTitle={Buttons.CANCEL}
        nextTitle={Buttons.NEXT}
        onBackPress={handleBackPress}
        onNextPress={handleNext}
      />
    </View>
  );
};

export default AddNewCourt;
