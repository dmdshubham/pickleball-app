import { View, ImageBackground, FlatList, SafeAreaView } from 'react-native';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { styles } from './styles';
import { courtItems } from '../../../data/DummyDataList';
import { Buttons } from '@constants/labels';
import { ReactNode } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { VIEW_COURT } from '@constants/screens';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Color } from '@constants/common';

interface AmenitiesListProps {
  icon: ReactNode;
  title: string;
}

const AddCourtSuccess = () => {
  const navigation = useNavigation<NavigationProp>();

  const renderAmenities = (item: AmenitiesListProps) => (
    <View style={styles.listItem}>
      <View style={styles.amenitiesListIconContainer}>{item.icon}</View>
      <Text content={item.title} style={styles.itemText} />
    </View>
  );

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.container}>
        <ImageBackground
          source={require('../../../assets/images/bgSavedGames.png')} // should be from prev pages or API
          style={styles.image}>
          <LinearGradient
            colors={[Color.lightBlack, Color.black]}
            style={styles.linearGradient}>
            <View style={styles.courtContainer}>
              <Text
                style={styles.title}
                content={'Camilla’s Home Court was added'} // should be from prev pages or API
              />

              <View style={styles.courtInfo}>
                <Text
                  style={styles.courtsCount}
                  content="2 Courts • Private" // should be from prev pages or API
                />
              </View>

              <View>
                <FlatList
                  data={courtItems}
                  numColumns={2}
                  keyExtractor={item => item.id}
                  renderItem={({ item }) => renderAmenities(item)}
                />
              </View>

              <Text
                style={styles.facilitiesStyle}
                content="Restrooms • Water • Amenity 4 • Amenity 5" // should be from prev pages or API
              />

              <View style={styles.bottomSpace}>
                <OnboardingFooter
                  backTitle={Buttons.VIEW_COURT}
                  nextTitle={Buttons.NEXT}
                  onBackPress={() => {}}
                  onNextPress={() => navigation.navigate(VIEW_COURT)}
                />
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default AddCourtSuccess;
