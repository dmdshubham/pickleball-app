import { View, FlatList, ScrollView } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import ListItem from './ListItem';
import { CourtListingProps, ListItemProps } from './Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Buttons, Labels } from '@constants/labels';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { Color } from '@constants/common';

const AddCourt = ({
  handleClose,
  listData
}: CourtListingProps) => {

  const CourtListing = (listHeading: string) => {
    return (
      <View>
        <Text
          content={listHeading}
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontMedium5}
        />
        <View style={styles.horizontalLine} />
        <FlatList
          data={listData}
          extraData={listData}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.flatlistStyle}
          style={styles.listMainStyle}
          renderItem={({ item }: ListItemProps) => <ListItem item={item} screen={listHeading} />} />
      </View>
    );
  };

  return (
    <ModalView>
      <View style={styles.centeredView}>
        <ScrollView style={styles.modalView}>
          <View style={styles.textView}>
            <Text
              content={Labels.setStatus.Select_Courts}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontLarge4}
              style={styles.topHeadingText}
            />
            <SearchBar />
            <Text
              content={Labels.onboarding.Cant_Find_Court}
              links={[
                {
                  text: Labels.onboarding.Add_Court,
                  onPress: () => { },
                  style: { color: Color.arcticLime },
                },
              ]}
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontSmall2}
              style={styles.textBottomSpace}
            />
            {CourtListing(Labels.setStatus.Your_Fav_Courts)}
            {CourtListing(Labels.setStatus.Recent_Courts)}
            {CourtListing(Labels.setStatus.All_Nearby_Courts)}
          </View>
          <OnboardingFooter
            backTitle={Buttons.CANCEL}
            nextTitle={Buttons.SAVE}
            onBackPress={handleClose}
            onNextPress={() => { }}
          />
        </ScrollView>
      </View>
    </ModalView>
  );
};
export default AddCourt;
