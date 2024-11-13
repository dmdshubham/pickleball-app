import { View, FlatList } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FontSizes, Fonts } from '@constants/common';
import ModalView from '@components/ModalView';
import ListItem from './ListItem';
import { CourtAndTimeListProps, ListItemProps } from './Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Buttons } from '@constants/labels';

const ModalForCourtAndTimeList = ({
  handleClose,
  handleEdit,
  heading,
  listData,
  type,
}: CourtAndTimeListProps) => {
  return (
    <ModalView onRequestClose={handleClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.textView}>
            <Text
              content={heading}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontLarge4}
            />
            <FlatList
              data={listData}
              extraData={listData}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.flatlistStyle}
              style={styles.listMainStyle}
              renderItem={({ item }: ListItemProps) => (
                <ListItem item={item} screen={heading} type={type} />
              )}
            />
          </View>
          <OnboardingFooter
            backTitle={'Buttons.BACK'}
            nextTitle={'Buttons.EDIT'}
            onBackPress={handleClose}
            onNextPress={handleEdit}
          />
        </View>
      </View>
    </ModalView>
  );
};
export default ModalForCourtAndTimeList;
