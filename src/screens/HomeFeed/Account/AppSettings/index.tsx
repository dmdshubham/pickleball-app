import Header from '@components/Header';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { goBack, navigate } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { Color, Keys, Spacing } from '@constants/common';
import ToggleSwitch from '@components/ToggleSwitch';
import { Automatic, RightArrow, Theme } from '@assets/images';
import { SELECT_LANGUAGE } from '@constants/screens';
import { useEffect } from 'react';
import { retrieveData } from '@utils/authUtils';

const AppSettings = () => {
  //TODO: need to display launguage selected
  useEffect(() => {
    const fetchSelectedLanguage = async () => {
      const storedLang = await retrieveData(Keys.LANGUAGE);
    };
    fetchSelectedLanguage();
  }, []);

  return (
    <CommonSafeAreaView>
      <View style={styles.viewContainer}>
        <Header title={'Labels.myAccount.appSettings'} goBack={goBack} />
        <View
          style={styles.mainView}>
          <Text
            content='Labels.myAccount.appearance'
            color={Color.white}
            style={globalStyles.header2}
          />
          <View
            style={styles.subView}>
            <View style={styles.rowItems}>
              <Automatic />
              <Text
                content='Labels.myAccount.automatic'
                color={Color.white}
                style={[globalStyles.header2, styles.marginL]}
              />
            </View>
            <ToggleSwitch onChangeToggle={() => {}} />
          </View>
          <View
            style={[styles.subView, styles.paddingV]}>
            <View style={styles.rowItems}>
              <Theme />
              <Text
                content='Labels.myAccount.darkMode'
                color={Color.white}
                style={[globalStyles.header2, styles.marginL]}
              />
            </View>
            <ToggleSwitch onChangeToggle={() => {}} />
          </View>
        </View>
        <View
          style={styles.mainView}>
          <TouchableOpacity
            onPress={() => {
              navigate(SELECT_LANGUAGE);
            }}>
            <View
              style={[styles.subView, styles.paddingV]}>
              <Text
                content='Labels.myAccount.selectLanguage'
                color={Color.white}
                style={globalStyles.header2}
              />
              <RightArrow size={Spacing.xLarge2} color={Color.white} />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default AppSettings;
