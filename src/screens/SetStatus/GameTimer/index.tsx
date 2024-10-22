import { useEffect, useState, useRef } from 'react';
import Text from '@components/Text';
import { Fonts, FontSizes, ButtonRole } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { PauseIcon, PlayIcon } from '@assets/images';
import EndGamePopup from '../EndGamePopup';

const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;

const GameTimer = () => {
  const startTimeRef = useRef<number>(0);
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [showEndGamePopup, setShowEndGamePopup] = useState(false);

  // Pause functionality is not working properly, timer is running in the background.
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (isRunning && !isPaused) {
      intervalId = setInterval(() => {
        setTime(Date.now() - startTimeRef.current);
      }, 1);
    }
    return () => clearInterval(intervalId);
  }, [isRunning, isPaused]);

  const hours = Math.floor(time / HOUR);
  const minutes = Math.floor((time / MINUTE) % 60);
  const seconds = Math.floor((time / SECOND) % 60);

  const start = () => {
    startTimeRef.current = Date.now();
    setIsRunning(true);
  };

  const stop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTime(0);
  };

  const pause = () => {
    setIsPaused(true);
  };

  const resume = () => {
    setIsPaused(false);
  };

  const timerToShow = () => {
    return (
      hours.toString().padStart(2, '0') +
      ':' +
      minutes.toString().padStart(2, '0') +
      ':' +
      seconds.toString().padStart(2, '0')
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.btnView}>
        <Text
          content={'Labels.setStatus.Game_Timer'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
        />
        <Text
          content={timerToShow()}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          style={styles.timerText}
        />
      </View>
      <View style={styles.BtnView}>
        {!isRunning ? null : (
          <TouchableOpacity
            onPress={() => (isPaused ? resume() : pause())}
            style={styles.playBtn}>
            {isPaused ? <PlayIcon /> : <PauseIcon />}
          </TouchableOpacity>
        )}
        <View style={styles.btnView}>
          <Button
            onPress={() => (isRunning ? setShowEndGamePopup(true) : start())}
            title={!isRunning ? Buttons.START : Buttons.End_Game}
            role={ButtonRole.primary}
          />
        </View>
      </View>
      {showEndGamePopup ? (
        <EndGamePopup
          endGame={stop}
          handleClose={() => setShowEndGamePopup(false)}
        />
      ) : null}
    </View>
  );
};

export default GameTimer;
