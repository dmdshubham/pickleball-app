import {
  View,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { FavouriteUnselected, ProfileEdit } from '@assets/images';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import { courtItems } from '../../../data/DummyDataList';
import { Buttons } from '@constants/labels';
import { ReactNode } from 'react';
import { FontSizes, Spacing } from '@constants/common';

interface AmenitiesListProps {
  icon: ReactNode;
  title: string;
}

const AddCourtSuccess = () => {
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
                //   keyExtractor={item => item.id}
                renderItem={({ item }) => renderAmenities(item)}
              />
            </View>

            <Text
              style={{ marginTop: 20 }}
              fontSize={12}
              content="Restrooms • Water • Amenity 4 • Amenity 5" // should be from prev pages or API
            />
          </View>

          {/* <View style={styles.bottomSpace}> */}
            <OnboardingFooter
              backTitle={Buttons.BACK}
              nextTitle={Buttons.DIRECTIONS}
              onBackPress={() => {}}
              onNextPress={() => {}}
            />
          {/* </View> */}
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default AddCourtSuccess;
