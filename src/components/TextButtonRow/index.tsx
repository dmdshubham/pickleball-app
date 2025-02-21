import React from 'react';
import Button from '@components/Button';
import Card from '@components/Card';
import Text from '@components/Text';
import { ButtonRole, Color, Percentages } from '@constants/common';
import { View } from 'react-native';
import { styles } from './styles';
import { TextButtonRowProps } from './types';
import { useTheme } from '@styles/theme/ThemeProvider';

const TextButtonRow = ({
  note,
  buttonName,
  onButtonPress = () => {},
}: TextButtonRowProps) => {
  const { theme } = useTheme();
  return (
    <Card cardStyle={{ backgroundColor: theme.colors.searchInputBackground }}>
      <View style={styles.cardView}>
        <Text content={note} style={styles.textWidth} color={Color.dimGray} />
        <Button
          title={buttonName}
          role={ButtonRole.transparentContainerYellow}
          color={theme.colors.text}
          onPress={onButtonPress}
          style={styles.btnStyle}
        />
      </View>
    </Card>
  );
};

export default TextButtonRow;
