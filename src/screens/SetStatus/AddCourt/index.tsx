import { View, ScrollView, SectionList } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import ListItem from './ListItem';
import { CourtListingProps } from './Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Buttons, Labels } from '@constants/labels';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { Color } from '@constants/common';
import { SelectCourtsList } from '../../../data/DummyDataList';

const AddCourt = ({
  handleClose,
  listData
}: CourtListingProps) => {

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
            <SectionList
              sections={SelectCourtsList}
              scrollEnabled={false}
              keyExtractor={(item, index) => index}
              renderItem={({ item, section: { title } }) => <ListItem item={item} screen={title} />}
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
