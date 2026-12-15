import { useEffect } from 'react';
import { AudioPlayer, setAudioModeAsync, useAudioPlayer } from 'expo-audio';

const DING_SOUND = require('../../assets/sounds/ding.wav');
const BUZZER_SOUND = require('../../assets/sounds/buzzer.wav');

// Plays a cheerful ding for a right answer and a buzzer for a wrong one, only while isEnabled is on.
export function useSoundEffects(isEnabled: boolean) {
  const dingPlayer = useAudioPlayer(DING_SOUND);
  const buzzerPlayer = useAudioPlayer(BUZZER_SOUND);

  useEffect(() => {
    // Short effects mix with other audio, and the phone's silent switch mutes them.
    setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' }).catch(() => {});
  }, []);

  // Restart from the beginning so quick taps each get their sound.
  const play = (player: AudioPlayer) => {
    if (!isEnabled) return;
    player
      .seekTo(0)
      .then(() => player.play())
      .catch(() => {});
  };

  return { playDing: () => play(dingPlayer), playBuzzer: () => play(buzzerPlayer) };
}
