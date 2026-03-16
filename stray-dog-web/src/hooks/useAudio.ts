import { useEffect, useRef, useCallback, useState } from "react";
import kickSound from "@assets/kick.mp3";
import clapSound from "@assets/clap.mp3";

export function useAudio() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const kickBufferRef = useRef<AudioBuffer | null>(null);
  const clapBufferRef = useRef<AudioBuffer | null>(null);
  const [isReady, setIsReady] = useState(false);

  // 초기화 (사용자 상호작용 후 호출되어야 함)
  const initAudio = useCallback(async () => {
    if (audioCtxRef.current) return;

    try {
      const AudioContext =
        window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContext();
      audioCtxRef.current = audioCtx;

      const loadSound = async (url: string) => {
        const response = await fetch(url);
        const arrayBuffer = await response.arrayBuffer();
        return await audioCtx.decodeAudioData(arrayBuffer);
      };

      const [kick, clap] = await Promise.all([
        loadSound(kickSound),
        loadSound(clapSound),
      ]);

      kickBufferRef.current = kick;
      clapBufferRef.current = clap;
      setIsReady(true);
    } catch (err) {
      console.error("Audio Load Error:", err);
    }
  }, []);

  const playKick = useCallback((time?: number) => {
    if (!audioCtxRef.current || !kickBufferRef.current) return;
    const source = audioCtxRef.current.createBufferSource();
    source.buffer = kickBufferRef.current;
    source.connect(audioCtxRef.current.destination);
    source.start(time || 0);
  }, []);

  const playClap = useCallback((time?: number) => {
    if (!audioCtxRef.current || !clapBufferRef.current) return;
    const source = audioCtxRef.current.createBufferSource();
    source.buffer = clapBufferRef.current;
    source.connect(audioCtxRef.current.destination);
    source.start(time || 0);
  }, []);

  const getAudioContext = useCallback(() => audioCtxRef.current, []);

  // 컴포넌트 언마운트 시 컨텍스트 닫기 처리
  useEffect(() => {
    return () => {
      if (audioCtxRef.current?.state !== "closed") {
        audioCtxRef.current?.close();
      }
    };
  }, []);

  return { initAudio, playKick, playClap, getAudioContext, isReady };
}
