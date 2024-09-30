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
import CommonSafeAreaView from '@components/CommonSafeareaView';

const AddNewCourt = () => {
  const navigation = useNavigation<NavigationProp>();
  const [showMap, setShowMap] = useState(true);
  const [autoSuggestLocation, setAutoSuggestLocation] = useState(null);
  const { getAmenitiesData } = useAmenities();
  const { getNetlinesData } = useNetlines();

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

  return (
    <CommonSafeAreaView>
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
          <AddCourtDetails autoSuggestLocation={autoSuggestLocation} />
        )}
        <OnboardingFooter
          backTitle={Buttons.CANCEL}
          nextTitle={Buttons.NEXT}
          onBackPress={handleBackPress}
          onNextPress={handleNext}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default AddNewCourt;
