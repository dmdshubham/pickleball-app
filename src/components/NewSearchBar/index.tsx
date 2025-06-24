import { LimeGreenCrossIcon, Search } from '@assets/images';
import Input from '@components/TextInput';
import { Color, Fonts, Percentages, Spacing } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, TextStyle, ViewStyle } from 'react-native';
import { createStyle } from './styles';
interface SearchBarProps {
  searchText: string;
  handleSearch: (text: string) => void;
  placeHolder: string;
  autoFocus?: boolean;
  isNumberAccept?: boolean;
  style?: ViewStyle;
  titleStyle?: TextStyle;
  isLeftIcon?: boolean;
}

const SearchBar = ({
  searchText,
  handleSearch,
  placeHolder,
  autoFocus = false,
  isNumberAccept,
  style = {},
  titleStyle = {},
  isLeftIcon = false,
}: SearchBarProps) => {
  const searchInputRef = useRef(null);
  const [searchVal, setSearchVal] = useState(searchText);
  useEffect(() => {
    if (searchInputRef.current && autoFocus) {
      searchInputRef.current.focus();
    }
  }, [searchText]);

  const clearSearch = () => {
    setSearchVal('');
    handleSearch('');
  };

  const onChangeText = (text: string) => {
    const q = text.replace(/[.*+?^!-@~_${}()|[\]\\]/g, '');
    if (isNumberAccept) {
      setSearchVal(text);
    } else {
      setSearchVal(q);
    }
    handleSearch(q?.trim());
  };

  const onSearchComplete = () => {
    const trimmedText = searchVal?.replace(/^\s+|\s+$/g, '');
    handleSearch(trimmedText);
  };
  const { theme } = useTheme();
  const styles = createStyle(theme);

  return (
    <Input
      ref={searchInputRef}
      placeholder={placeHolder}
      value={searchVal}
      onChangeText={onChangeText}
      onSubmitEditing={onSearchComplete}
      placeholderTextColor={theme.colors.tabIconColor}
      inputStyle={[styles.inputTxt, { color: Color.white }, titleStyle]}
      rightImageComponent={
        searchVal ? (
          <Pressable onPress={clearSearch}>
            <LimeGreenCrossIcon color={theme.colors.linkColor} />
          </Pressable>
        ) : !isLeftIcon ? (
          <Pressable onPress={() => searchInputRef?.current?.focus()}>
            <Search color={theme.colors.linkColor} />
          </Pressable>
        ) : null
      }
      leftImageComponent={
        isLeftIcon ? (
          <Pressable onPress={() => searchInputRef?.current?.focus()}>
            <Search color={theme.colors.linkColor} />
          </Pressable>
        ) : null
      }
      style={[
        styles.borderWidth0,
        { color: theme.colors.textActive, width: Percentages.hundred },
      ]}
      containerStyle={[styles.containerStyle, style]}
      hitSlop={{
        right: Spacing.large2,
        top: Spacing.large2,
        left: Spacing.large2,
        bottom: Spacing.large2,
      }}
    />
  );
};

export default SearchBar;
