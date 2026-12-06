import { useCallback, useEffect, useRef, useState } from 'react';

const GREETING_SCRIPT =
  "Hi, I'm Abinaya. Welcome to my portfolio. Let's explore my journey, projects and ideas.";

const SECTION_CHORDS = {
  about: [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
  ],
  journey: [
    [293.66, 349.23, 440.0, 523.25],
    [246.94, 293.66, 392.0, 493.88],
  ],
  skills: [
    [220.0, 261.63, 329.63, 440.0],
    [196.0, 246.94, 293.66, 392.0],
  ],
  projects: [
    [261.63, 329.63, 392.0, 493.88],
    [174.61, 220.0, 261.63, 349.23],
  ],
  internships: [
    [246.94, 293.66, 369.99, 440.0],
    [220.0, 261.63, 329.63, 392.0],
  ],
  achievements: [
    [261.63, 329.63, 392.0, 523.25],
    [293.66, 369.99, 440.0, 587.33],
  ],
  certificates: [
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 329.63],
  ],
  education: [
    [261.63, 329.63, 392.0, 493.88],
    [196.0, 246.94, 293.66, 392.0],
  ],
  contact: [
    [174.61, 220.0, 261.63, 349.23],
    [261.63, 329.63, 392.0, 493.88],
  ],
};

export function useParisAudioEngine(activeSection) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const greetingPlayedRef = useRef(false);
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const chordStepRef = useRef(0);
  const activeSectionRef = useRef(activeSection);
  const utteranceRef = useRef(null);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  const pickFemaleVoice = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const preferred = [
      'microsoft aria',
      'microsoft jenny',
      'microsoft neera',
      'google uk english female',
      'google us english',
      'samantha',
      'victoria',
      'microsoft zira',
      'karen',
      'female',
    ];
    for (const p of preferred) {
      const match = voices.find((v) => v.name.toLowerCase().includes(p) && v.lang.startsWith('en'));
      if (match) return match;
    }
    return voices.find((v) => v.lang.startsWith('en')) || voices[0];
  }, []);

  const stopSectionMusic = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current && ctxRef.current.state === 'running') {
      ctxRef.current.suspend().catch(() => {});
    }
  }, []);

  const playSectionChord = useCallback((ctx, sectionKey) => {
    const chords = SECTION_CHORDS[sectionKey] || SECTION_CHORDS.about;
    const chord = chords[chordStepRef.current % chords.length];
    chordStepRef.current += 1;
    const now = ctx.currentTime;

    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.16);
      gain.gain.linearRampToValueAtTime(0.015, now + idx * 0.16 + 0.45);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 3.0);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + 3.2);
    });
  }, []);

  const startSectionMusic = useCallback(async () => {
    if (
      activeSectionRef.current === 'home' ||
      activeSectionRef.current === 'resume' ||
      (typeof window !== 'undefined' && window.speechSynthesis?.speaking)
    ) {
      stopSectionMusic();
      return;
    }

    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }

    try {
      if (ctxRef.current.state === 'suspended') {
        await ctxRef.current.resume();
      }
      if (ctxRef.current.state !== 'running') return;

      if (!timerRef.current) {
        playSectionChord(ctxRef.current, activeSectionRef.current);
        timerRef.current = setInterval(() => {
          if (
            ctxRef.current?.state === 'running' &&
            activeSectionRef.current !== 'home' &&
            activeSectionRef.current !== 'resume'
          ) {
            playSectionChord(ctxRef.current, activeSectionRef.current);
          }
        }, 3400);
      }
    } catch {
      // Autoplay suspended until user gesture
    }
  }, [playSectionChord, stopSectionMusic]);

  const speakGreeting = useCallback(
    (forceReplay = false) => {
      if (!forceReplay && greetingPlayedRef.current) return;
      if (!forceReplay && activeSectionRef.current !== 'home') return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

      try {
        stopSectionMusic();
        window.speechSynthesis.cancel();
        window.speechSynthesis.resume();

        const utterance = new SpeechSynthesisUtterance(GREETING_SCRIPT);
        const voice = pickFemaleVoice();
        if (voice) utterance.voice = voice;
        utterance.volume = 1.0;
        utterance.rate = 0.96;
        utterance.pitch = 1.08;

        let started = false;
        utterance.onstart = () => {
          started = true;
          greetingPlayedRef.current = true;
          setIsSpeaking(true);
          setNeedsGesture(false);
        };
        utterance.onend = () => {
          setIsSpeaking(false);
          if (activeSectionRef.current !== 'home' && activeSectionRef.current !== 'resume') {
            startSectionMusic();
          }
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
          if (!started) {
            setNeedsGesture(true);
          }
        };

        // Keep reference alive so Chrome doesn't GC utterance mid-speech
        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);

        // Detect Chrome silent autoplay block (if not started within 450ms)
        setTimeout(() => {
          if (!started && !greetingPlayedRef.current) {
            window.speechSynthesis.cancel();
            setNeedsGesture(true);
          }
        }, 450);
      } catch {
        setNeedsGesture(true);
      }
    },
    [pickFemaleVoice, startSectionMusic, stopSectionMusic]
  );

  // Try initial greeting + trigger cleanly on first user interaction if browser blocked autoplay
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;

    window.speechSynthesis.getVoices();
    const onVoices = () => {
      if (!greetingPlayedRef.current && activeSectionRef.current === 'home') {
        speakGreeting(false);
      }
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);

    const initTimer = setTimeout(() => {
      if (!greetingPlayedRef.current && activeSectionRef.current === 'home') {
        speakGreeting(false);
      }
    }, 300);

    const onFirstGesture = () => {
      if (activeSectionRef.current === 'home' && !greetingPlayedRef.current) {
        speakGreeting(true);
      } else if (activeSectionRef.current !== 'home') {
        startSectionMusic();
      }
    };

    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });

    return () => {
      clearTimeout(initTimer);
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, [speakGreeting, startSectionMusic]);

  useEffect(() => {
    if (activeSection === 'home' || activeSection === 'resume') {
      stopSectionMusic();
    } else {
      startSectionMusic();
    }
  }, [activeSection, startSectionMusic, stopSectionMusic]);

  useEffect(() => {
    return () => {
      stopSectionMusic();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, [stopSectionMusic]);

  return {
    isSpeaking,
    needsGesture,
    playGreeting: () => speakGreeting(true),
  };
}
