'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useDexStore } from '@/store/useDexStore';

const preferredVoice = (voices: SpeechSynthesisVoice[]) =>
  voices.find((voice) => /uk|google|male|english/i.test(voice.name));

export const usePokedexVoice = (text: string) => {
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const { volume, voicePitch, voiceRate } = useDexStore();

  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speak = useMemo(
    () => () => {
      if (!isSupported || !text) {
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      utterance.voice = preferredVoice(voices) ?? voices[0] ?? null;
      utterance.volume = volume;
      utterance.pitch = voicePitch;
      utterance.rate = voiceRate;
      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [isSupported, text, volume, voicePitch, voiceRate]
  );

  useEffect(() => {
    if (!text || !isSupported) {
      return;
    }

    const syncVoices = () => speak();
    window.speechSynthesis.onvoiceschanged = syncVoices;
    speak();

    return () => {
      window.speechSynthesis.cancel();
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [text, isSupported, speak]);

  return { speak, isSupported };
};
