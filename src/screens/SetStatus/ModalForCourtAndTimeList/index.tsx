import { View, TouchableOpacity, ImageBackground } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Color, Dimension, FontSizes, Fonts, Opacity } from '@constants/common';
import ModalView from '@components/ModalView';
import ListItem from './ListItem';
import { CourtAndTimeListProps, ListItemProps } from './Types/types';
import OnboardingFooter from '@components/Footer/Onboarding';
import { CourtAndTimeListType } from '@enums/ENUM';
import { ANIMATION_TYPE } from '@constants/enum';
import { CrossIcon, TRANSPARENT_BG } from '@assets/images';
import { FlatList } from 'react-native-gesture-handler';

const ModalForCourtAndTimeList = ({
  handleClose,
  handleEdit,
  heading,
  listData,
  type,
}: CourtAndTimeListProps) => {
  return (
    <ModalView onRequestClose={handleClose} animationType={ANIMATION_TYPE.FADE}>
      <ImageBackground source={TRANSPARENT_BG} style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.textView}>
            <View style={styles.headingRowText}>
            <Text
              content={heading}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontLarge4}
            />
              <TouchableOpacity style={styles.closeIconButton} activeOpacity={Opacity.opacity7} onPress={handleClose}>
              <CrossIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
              </TouchableOpacity>
            </View>
            {type === CourtAndTimeListType.COURTS && listData.length === 0 ? (
              <View style={styles.noCourts}>
                <Text
                  content='Labels.setStatus.No_Fav_Courts'
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontMedium1}
                  style={styles.noteText}
                />
              </View>
            ) : type === CourtAndTimeListType.TIMES && listData.length === 0 ? (
              <View style={styles.noTimes}>
                <Text
                  content='Labels.setStatus.No_Availibilities'
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontMedium1}
                  style={styles.noteText}
                />
              </View>
            ) : (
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
            )}
          </View>
          <OnboardingFooter
            style={{backgroundColor:Color.chineseBlack}}
            backTitle={'Buttons.BACK'}
            nextTitle={'Buttons.EDIT'}
            onBackPress={handleClose}
            onNextPress={handleEdit}
          />
        </View>
      </ImageBackground>
    </ModalView>
  );
};
export default ModalForCourtAndTimeList;
