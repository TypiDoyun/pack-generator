import { useState } from "react";

// 페이지 이름을 문자열로 관리합니다.
export type PageName =
    "MainMenu" |
    "CreateSettings" |
    "ResourcePackSettings" |
    "BehaviorPackSettings" |
    "DeletePack" |
    "DeployPack";

type Direction = "forward" | "back";

export const usePageTransitions = (initialPage: PageName) => {
    // 페이지 이동 기록을 배열로 관리합니다. 마지막 요소가 현재 페이지입니다.
    const [history, setHistory] = useState<PageName[]>([initialPage]);

    // 애니메이션 방향 ("넘어가기" 또는 "돌아가기")을 상태로 관리합니다.
    const [direction, setDirection] = useState<Direction>("forward");

    // 현재 페이지는 history 배열의 마지막 요소입니다.
    const currentPage = history[history.length - 1];

    // "넘어가기" 함수
    const navigateForward = (page: PageName) => {
        setDirection("forward");
        setHistory(prev => [...prev, page]); // history에 새 페이지 추가
    };

    // "돌아가기" 함수
    const navigateBack = () => {
        if (history.length > 1) {
            setDirection("back");
            setHistory(prev => prev.slice(0, -1)); // history에서 마지막 페이지 제거
        }
    };

    return { currentPage, navigateForward, navigateBack, direction };
};