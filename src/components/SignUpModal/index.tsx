import { View, FlatList } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import ListItem from './ListItem';
import { SignUpModalListProps, ListItemProps } from './Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Buttons, Labels } from '@constants/labels';
import { SignUpModalList } from '../../data/DummyDataList';

const SignUpModal = ({ handleClose, handleSignUp }: SignUpModalListProps) => {
  return (
    <ModalView fromSignup={true}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.textView}>
            <Text
              content={Labels.homeFeed.Sign_Up_To_Access}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontLarge6}
            />
            <Text
              content={Labels.homeFeed.Sign_Up_To_Get_Access_To}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.subHead}
            />
            <FlatList
              data={SignUpModalList}
              extraData={SignUpModalList}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.flatlistStyle}
              style={styles.listMainStyle}
              renderItem={({ item }: ListItemProps) => <ListItem item={item} />}
            />
          </View>
          <OnboardingFooter
            backTitle={Buttons.BACK}
            nextTitle={Buttons.SIGN_UP}
            onBackPress={handleClose}
            onNextPress={handleSignUp}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default SignUpModal;
