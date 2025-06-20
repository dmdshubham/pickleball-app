import Button from '@components/Button';
import Text from '@components/Text';
import { Color, Height, Width } from '@constants/common';
import React from 'react';
import { View, Text as RNText } from 'react-native';
import { createStyles } from './styles';
import PluCircleIcon from '@assets/images/plusCircleIcon';
import { useTheme } from '@styles/theme/ThemeProvider';

const CreateNewGameView = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
     <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text content={'Labels.common.createNewGame'} style={styles.title} />
        <Text content={'Labels.common.getReadyForMatch'} style={styles.subtitle} />
      </View>
      <View style={styles.iconContainer}>
        <PluCircleIcon 
          height={Height.height28} 
          width={Width.width28} 
          color={Color.purpleLogo}/>
      </View>
    </View>
  );
};

export default CreateNewGameView;
