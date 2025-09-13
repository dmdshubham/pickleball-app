import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { CrossIcon, Search } from '@assets/images';
import { Color, Dimension, Length } from '@constants/common';
import { t } from 'i18next';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createSearchBarStyles } from './InviteSearchBarStyles';
import { InviteSearchBarProps } from './types';

const InviteSearchBar: React.FC<InviteSearchBarProps> = ({
  searchText,
  onChangeText,
  onClearSearch,
  placeholder = `${t('Placeholders.SEARCH')}`,
  autoFocus = false,
}) => {
  const { theme } = useTheme();
  const styles = createSearchBarStyles(theme);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        styles.searchContainer,
        isFocused && { borderColor: theme.colors.focusBorderColor },
      ]}>
      <View style={styles.inputContainer}>
        <TextInput
          allowFontScaling={false}
          onChangeText={onChangeText}
          value={searchText}
          placeholder={placeholder}
          placeholderTextColor={Color.aquaMarine1}
          style={styles.searchInput}
          autoFocus={autoFocus}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </View>
      {searchText?.length > Length.length0 ? (
        <TouchableOpacity onPress={onClearSearch}>
          <CrossIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
        </TouchableOpacity>
      ) : (
        <Search />
      )}
    </View>
  );
};

export default InviteSearchBar;
