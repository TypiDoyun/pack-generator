import React, { createContext, useContext, useRef, useEffect, useState, useCallback } from 'react';

interface AudioContextType {
    isReady: boolean;
    playSound: (audioSrc: string) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider = ({ children }: { children: React.ReactNode }) => {
    const audioContextRef = useRef<AudioContext | null>(null);
    const audioBuffersCache = useRef<Map<string, AudioBuffer>>(new Map());
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const context = new window.AudioContext();
        audioContextRef.current = context;
        setIsReady(true);

        // 사용자의 첫 상호작용 시 AudioContext를 resume
        const resumeAudioContext = async () => {
            if (context.state === 'suspended') {
                await context.resume();
            }
            // 컨텍스트가 running 상태가 되면 이벤트 리스너 제거
            if (context.state === 'running') {
                window.removeEventListener('click', resumeAudioContext);
                window.removeEventListener('touchstart', resumeAudioContext);
            }
        };

        // 초기 로드 시 컨텍스트가 suspended 상태일 수 있으므로 이벤트 리스너 추가
        window.addEventListener('click', resumeAudioContext);
        window.addEventListener('touchstart', resumeAudioContext);

        return () => {
            audioContextRef.current?.close();
            window.removeEventListener('click', resumeAudioContext);
            window.removeEventListener('touchstart', resumeAudioContext);
        };
    }, []);

    const playSound = useCallback(async (audioSrc: string) => {
        const context = audioContextRef.current;
        if (!context) return;

        // playSound가 호출될 때마다 컨텍스트를 resume 시도
        if (context.state === 'suspended') {
            await context.resume();
        }

        let audioBuffer: AudioBuffer | undefined;

        if (audioBuffersCache.current.has(audioSrc)) {
            audioBuffer = audioBuffersCache.current.get(audioSrc);
        } else {
            try {
                const response = await fetch(audioSrc);
                const arrayBuffer = await response.arrayBuffer();
                const decodedSound = await context.decodeAudioData(arrayBuffer);
                audioBuffersCache.current.set(audioSrc, decodedSound);
                audioBuffer = decodedSound;
            } catch (error) {
                console.error(`${audioSrc} 파일 로딩 또는 디코딩 오류:`, error);
                return;
            }
        }

        if (audioBuffer) {
            const sourceNode = context.createBufferSource();
            sourceNode.buffer = audioBuffer;
            sourceNode.connect(context.destination);
            sourceNode.start(0);
        }
    }, []);

    const value = { isReady, playSound };

    return (
        <AudioContext.Provider value={value}>
            {children}
        </AudioContext.Provider>
    );
};

export const useAudio = () => {
    const context = useContext(AudioContext);
    if (context === undefined) {
        throw new Error('useAudio must be used within an AudioProvider');
    }
    return context;
};