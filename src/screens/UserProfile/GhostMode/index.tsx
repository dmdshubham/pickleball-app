import CommonSafeAreaView from '@components/CommonSafeareaView';
import Header from '@components/Header';
import Text from '@components/Text';
import ToggleSwitch from '@components/ToggleSwitch';
import {
  Color,
  Fonts,
  FontSizes,
  Spacing,
  ToastEnumType,
} from '@constants/common';
import { goBack } from '@utils/navUtils';
import { t } from 'i18next';
import { StatusBar, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { useEffect, useRef, useState } from 'react';
import { ShowGlobalToast } from '@utils/toastProvider';
import { Clipboard } from '@react-native-clipboard/clipboard/dist/Clipboard';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const GhostMode = ({route}) => {
  const [isGhostMode, setIsGhostMode] = useState<boolean>(route?.params?.ghostMode);
    const { updateUserDetailAPI, loading } = useUpdateUserDetails();
    const isFirstRun = useRef(true);

  const copyLink = () => {
    Clipboard.setString('link');
    ShowGlobalToast('Copied!', ToastEnumType.success);
  };
  useEffect(() => {
    if (isFirstRun.current) {
        isFirstRun.current = false;
        return;
   
} else {
    const params = {
        ghost_mode: isGhostMode
    }
    updateUserDetailAPI(params);
}

  },[isFirstRun, isGhostMode]);

  return (
    <CommonSafeAreaView style={{ flex: 1, backgroundColor: 'black' }}>
      <StatusBar backgroundColor={Color.chineseBlack} />

      <Header
        goBack={goBack}
        title={t('Buttons.BACK')}
        containerStyle={{ backgroundColor: Color.chineseBlack }}
      />
      <ActivityIndicatorComponent visible={loading} />
      <View style={{ marginHorizontal: Spacing.medium4 }}>
        <View style={styles.container}>
          <Text
            content={'Labels.myAccount.ghostMode'}
            style={styles.toggleTxt}
          />
          <ToggleSwitch
            isToggled={isGhostMode}
            onChangeToggle={setIsGhostMode}
          />
        </View>
    
        <Text content="Labels.myAccount.ghostModeMsg" style={styles.msg} />
        {isGhostMode ? 
        <>
        <Text
          content="Labels.myAccount.ghostModeOnMsg"
          style={styles.ghostModeOnmsg}
        />
        <View style={styles.linkView}>
          <Text content="Labels.myAccount.maskLink" style={styles.link} />
          <TouchableOpacity onPress={copyLink} style={styles.copyTxtView}>
            <Text content="Copy" style={styles.copyTxt} />
          </TouchableOpacity>
        </View>
        <Text content="Labels.myAccount.expireLink" style={styles.msg} /></>
:null}
      </View>
    </CommonSafeAreaView>
  );
};

export default GhostMode;
