import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { CloseYellow } from '@assets/images';
import ModalView from '@components/ModalView';
import globalStyles from '@styles/globalStyles';
import { GamePermissionPopupProps } from './types';
import Text from '@components/Text';
import { GameRepeateOptions, HitSlop, InviteOtherOption, MsgAdminOption } from '@constants/common';
import SelectorWithRadio from '@components/SelectorWithRadio';
import ToggleSwitch from '@components/ToggleSwitch';
import { FlatList } from 'react-native-gesture-handler';

const GamePermissionPopup = ({ handleClose, canInviteOther, canMsgToAdmin, setCanInviteOther, setCanMsgToAdmin } : GamePermissionPopupProps) => {
  const [gameRepeateOptions, setGameRepeateOptions] = useState(GameRepeateOptions)
  const [selectedGameRepeateOption, setSelectedGameRepeateOption] = useState("")
  const [isGameRepeate, setIsGameRepeate] = useState(false)
  const selectRepeateOption = (item: any) => {
    setSelectedGameRepeateOption(item.label)
  }
  const renderGameRepeateOption = ({ item, index }: { item: any, index: number }) => {
    return <SelectorWithRadio
      isSelected={selectedGameRepeateOption === item.label}
      item={item}
      radioButtonClick={selectRepeateOption} />
  }

  const onChangeToggle = (isOn: boolean) => {
    setIsGameRepeate(isOn)
  }

  return (
    <ModalView onRequestClose={handleClose}>
      <View style={globalStyles.centeredView}>
        <View style={styles.modalView} >
          <View style={styles.permissionHeader}>
            <Text
              content={'Labels.gameScreen.GameOptions'}
              style={globalStyles.topTabText}
            />
            <TouchableOpacity  hitSlop={{
                        top: HitSlop.hitSlop30,
                        bottom: HitSlop.hitSlop30,
                        left: HitSlop.hitSlop50,
                        right: HitSlop.hitSlop50,
                      }} onPress={handleClose}>
              <CloseYellow />
            </TouchableOpacity>
          </View>
          <View style={styles.permissionBody}>
            <Text
              content={'Labels.gameScreen.allowPlayerTo'}
              style={globalStyles.subHeading}
            />
            <View style={styles.optionView}>
              <SelectorWithRadio
                isSelected={canInviteOther}
                item={InviteOtherOption}
                radioButtonClick={()=>setCanInviteOther(prev=> !prev)} />
              {/* <View style={styles.optionSeperator} /> */}
              {/* commented below code as not required for UAT build  */}
              {/* <SelectorWithRadio
                isSelected={canMsgToAdmin}
                item={MsgAdminOption}
                radioButtonClick={()=>setCanMsgToAdmin(prev=> !prev)} /> */}
            </View>
            <View style={styles.toggleContainer}>
              <Text 
                content={'Labels.gameScreen.gameRepeate'} 
                style={globalStyles.subHeading}
              />
              <ToggleSwitch isToggled={isGameRepeate} onChangeToggle={onChangeToggle} />
            </View>
            {isGameRepeate &&
              <FlatList
                data={gameRepeateOptions}
                renderItem={renderGameRepeateOption}
                extraData={gameRepeateOptions}
                keyExtractor={(item) => item.label}
                contentContainerStyle={styles.optionsList}
              />
            }
          </View>
        </View>
      </View>
    </ModalView>
  );
};
export default GamePermissionPopup;
