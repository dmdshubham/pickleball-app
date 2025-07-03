import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TouchableOpacity, View } from 'react-native';
import Header from '@components/Header';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import ToggleSwitch from '@components/ToggleSwitch';
import { Automatic, RightArrow, Theme } from '@assets/images';
import { SELECT_LANGUAGE } from '@constants/screens';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack, navigate } from '@utils/navUtils';
import { createStyles } from './styles';
import { Color, Spacing } from '@constants/common';
import { STORAGE_KEYS, Themes } from '@enums/ENUM';
import { sentryEvents } from '@analytics/sentryEvents';
import { sentryCaptureException } from '@analytics/sentryAnalytics';

const AppSettings = () => {
  const [isAutomatic, setIsAutomatic] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { themeMode, setThemeMode, theme } = useTheme();

  const styles = createStyles(theme);

  useEffect(() => {
    const loadStoredPreferences = async () => {
      try {
        const storedIsAutomatic = await AsyncStorage.getItem(
          STORAGE_KEYS.IS_AUTOMATIC,
        );
        const storedDarkMode = await AsyncStorage.getItem(STORAGE_KEYS.IS_DARK);

        if (storedIsAutomatic !== null) {
          const parsedIsAutomatic = JSON.parse(storedIsAutomatic);
          setIsAutomatic(parsedIsAutomatic);
        }

        if (storedDarkMode !== null) {
          const parsedIsDarkMode = JSON.parse(storedDarkMode);
          setIsDarkMode(parsedIsDarkMode);
        }

        // Update ThemeProvider's mode
        if (storedIsAutomatic !== null && JSON.parse(storedIsAutomatic)) {
          setThemeMode(Themes.SYSTEM);
        } else if (storedDarkMode !== null) {
          setThemeMode(JSON.parse(storedDarkMode) ? Themes.DARK : Themes.LIGHT);
        }
      } catch (error) {
        sentryCaptureException(error, sentryEvents.THEME_UPDATE);
      }
    };

    loadStoredPreferences();
  }, [setThemeMode]);

  const handleToggleAutomatic = async (value: boolean) => {
    try {
      setIsAutomatic(value);
      await AsyncStorage.setItem(
        STORAGE_KEYS.IS_AUTOMATIC,
        JSON.stringify(value),
      );

      if (value) {
        setThemeMode(Themes.SYSTEM);
      } else {
        setThemeMode(isDarkMode ? Themes.DARK : Themes.LIGHT);
      }
    } catch (error) {
      sentryCaptureException(error, sentryEvents.THEME_UPDATE);
    }
  };

  const handleToggleDarkMode = async (value: boolean) => {
    try {
      setIsDarkMode(value);
      await AsyncStorage.setItem(STORAGE_KEYS.IS_DARK, JSON.stringify(value));

      setThemeMode(value ? Themes.DARK : Themes.LIGHT);
    } catch (error) {
      sentryCaptureException(error, sentryEvents.THEME_UPDATE);
    }
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.viewContainer}>
        <Header title="Labels.myAccount.appSettings" goBack={goBack} />
        <View style={styles.mainView}>
          <Text
            content="Labels.myAccount.appearance"
            style={styles.textStyle}
          />
          <View style={styles.subView}>
            <View style={styles.rowItems}>
              <Automatic />
              <Text
                content="Labels.myAccount.automatic"
                style={[styles.textStyle, styles.marginL]}
              />
            </View>
            <ToggleSwitch
              isToggled={isAutomatic}
              onChangeToggle={handleToggleAutomatic}
            />
          </View>
          {!isAutomatic && (
            <View style={[styles.subView, styles.paddingV]}>
              <View style={styles.rowItems}>
                <Theme />
                <Text
                  content="Labels.myAccount.darkMode"
                  style={[styles.textStyle, styles.marginL]}
                />
              </View>
              <ToggleSwitch
                isToggled={isDarkMode}
                onChangeToggle={handleToggleDarkMode}
              />
            </View>
          )}
        </View>
        <View style={styles.mainView}>
          <TouchableOpacity onPress={() => navigate(SELECT_LANGUAGE)}>
            <View style={[styles.subView, styles.paddingV]}>
              <Text
                content="Labels.myAccount.selectLanguage"
                style={styles.textStyle}
              />
              <RightArrow size={Spacing.xLarge2} color={theme.colors.text} />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default AppSettings;
