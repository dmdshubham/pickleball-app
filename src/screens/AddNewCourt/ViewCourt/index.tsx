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
import { Spacing } from '@constants/common';
import { NavigationProp, useNavigation } from '@react-navigation/native';

interface AmenitiesListProps {
  icon: ReactNode;
  title: string;
}

const ViewCourt = () => {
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
          <TouchableOpacity style={styles.favoriteIcon}>
            <FavouriteUnselected />
          </TouchableOpacity>
        </ImageBackground>

        <View style={styles.courtContainer}>
          <View style={styles.titleContainer}>
            <Text
              style={styles.title}
              content={'Camilla’s Home Court'} // should be from prev pages or API
            />
            <TouchableOpacity style={[globalStyles.editPencil, styles.pencilIcon]}>
              <ProfileEdit />
            </TouchableOpacity>
          </View>

          <View style={styles.courtInfo}>
            <Text
              style={styles.courtsCount}
              content="2 Courts • Private" // should be from prev pages or API
            />
          </View>

          <View>
            <FlatList
              data={courtItems}
              keyExtractor={item => item.id}
              renderItem={({ item }) => renderAmenities(item)}
            />
          </View>

          <View style={styles.horizontalRule} />
        </View>
      </View>
      <View style={styles.bottomSpace}>
        <OnboardingFooter
          backTitle={Buttons.BACK}
          nextTitle={Buttons.DIRECTIONS}
          onBackPress={() => navigation.goBack()}
          onNextPress={() => {}}
        />
      </View>
    </SafeAreaView>
  );
};

export default ViewCourt;
