import CommonSafeAreaView from '@components/CommonSafeareaView';
import Header from '@components/Header';
import Text from '@components/Text';
import ToggleSwitch from '@components/ToggleSwitch';
import {
  Color,
  PAYWALL_OFFERINGS,
  Spacing,
  ToastEnumType,
} from '@constants/common';
import { goBack } from '@utils/navUtils';
import { t } from 'i18next';
import { TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import { useEffect, useRef, useState } from 'react';
import { ShowGlobalToast } from '@utils/toastProvider';
import { Clipboard } from '@react-native-clipboard/clipboard/dist/Clipboard';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { usePaywall } from '@hooks/usePaywall';
import { useDispatch, useSelector } from 'react-redux';
import { ghostModeFriendsRequest } from './reducers/friendRequestSlice';
import { RootState } from '@redux/store';
import { useTheme } from '@styles/theme/ThemeProvider';

interface GhostModeProps {
  route: { params: { ghostMode: boolean } };
}
const GhostMode = ({ route }: GhostModeProps) => {
  const [isGhostMode, setIsGhostMode] = useState<boolean>(
    route?.params?.ghostMode,
  );
  const [toggleState, setToggleState] = useState<boolean>(
    route?.params?.ghostMode,
  );
  const { updateUserDetailAPI, loading } = useUpdateUserDetails();
  const isFirstRun = useRef(true);
  const { triggerPaywall, isSubscribed } = usePaywall();
  const { ghostModeData } = useSelector(
    (state: RootState) => state?.reducer?.ghostModeFriendsRequestSlice,
  );
  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );
  const userName = `${userData?.first_name} ${userData?.last_name}`
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(ghostModeFriendsRequest());
  }, []);

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const copyLink = () => {
    const copyString = `${t('ShareTexts.ghostLinkShare', {userName: userName})} ${ghostModeData?.url}`
    Clipboard.setString(copyString);
    ShowGlobalToast('Alert.copiedToClipboard', ToastEnumType.success);
  };
  
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    } else {
      const params = {
        ghost_mode: isGhostMode,
      };
      updateUserDetailAPI(params);
    }
  }, [isFirstRun, isGhostMode]);

   useEffect(() => {
      if (isSubscribed) {
        setIsGhostMode(true);
      }
    }, [isSubscribed]);

  useEffect(() => {
    const handleToggle = async () => {
      if (toggleState) {
        if (isSubscribed) {
          // if usr already subscribed, enable ghost mode immediately.
          setIsGhostMode(true);
        } else {
          // if not subscribed, trigger the paywall.
          const didSubscribe = await triggerPaywall({
            offeringKey: PAYWALL_OFFERINGS.GHOST_MODE,
            onAlreadySubscribed: () => {
              setIsGhostMode(true);
            },
            onClose: () => {
              setIsGhostMode(false);
              setToggleState(false);
            },
          });
        }
      } else {
        setIsGhostMode(false);
      }
    };

    handleToggle();
  }, [toggleState, isSubscribed, triggerPaywall]);


  return (
    <CommonSafeAreaView>
      <Header
        goBack={goBack}
        title={t('Buttons.BACK')}
        containerStyle={{ backgroundColor: theme.colors.background }}
      />
      <ActivityIndicatorComponent visible={loading} />
      <View style={styles.subView}>
        <View style={styles.container}>
          <Text
            content={'Labels.myAccount.ghostMode'}
            style={styles.toggleTxt}
          />
          <ToggleSwitch
            isToggled={toggleState}
            onChangeToggle={setToggleState}
          />
        </View>

        <Text content="Labels.myAccount.ghostModeMsg" style={styles.msg} />
        {isGhostMode ? (
          <View>
            <Text
              content="Labels.myAccount.ghostModeOnMsg"
              style={styles.ghostModeOnmsg}
            />
            <View style={styles.linkView}>
              <Text content="Labels.myAccount.maskLink" style={styles.link} />
              <TouchableOpacity onPress={copyLink} style={styles.copyTxtView}>
                <Text content="Labels.myAccount.copy" style={styles.copyTxt} />
              </TouchableOpacity>
            </View>
            <Text content="Labels.myAccount.expireLink" style={styles.msg} />
          </View>
        ) : null}
      </View>
    </CommonSafeAreaView>
  );
};

export default GhostMode;

