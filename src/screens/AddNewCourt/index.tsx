import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { Buttons, Labels } from '@constants/labels';
import OnboardingFooter from '@components/Footer/Onboarding';
import AddCourtAddress from './AddCourtAddress';
import AddCourtDetails from './AddCourtDetails';
import StepHeader from '@components/StepHeader';
import globalStyles from '@styles/globalStyles';

const AddNewCourt = () => {
  const navigation = useNavigation<NavigationProp>();
  const [screenName, setScreenName] = useState(Labels.addCourt.Add_Address);

  const handleNext = () =>{
    if(screenName === Labels.addCourt.Add_Address) {
      setScreenName(Labels.addCourt.Add_Court_Detail);
    }
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StepHeader
        heading={Labels.addCourt.Add_New_Court}
        subHeading={Labels.addCourt.Fill_Court_Details}
        styles={globalStyles.width80}
      />
      {screenName === Labels.addCourt.Add_Address ?
        <AddCourtAddress />
        :
        <AddCourtDetails />
      }
      <OnboardingFooter
        backTitle={Buttons.CANCEL}
        nextTitle={Buttons.NEXT}
        onBackPress={handleBackPress}
        onNextPress={handleNext}
      /> 
    </SafeAreaView>
  );
};
export default AddNewCourt;
