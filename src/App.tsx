import { AnimatePresence, motion, Variants } from "framer-motion";
import "./App.scss";
import Panorama from "./components/common/Panorama";
import { AudioProvider } from "./contexts/audio-context";
import { NavigateContext } from "./contexts/navigate-context";
import { usePageTransitions } from "./hooks/use-page-transition";
import { useState } from "react";
import { MainPage } from "./pages/main";
import { CreateSettingsPage } from "./pages/create-settings";

const App = () => {
    const variants: Variants = {
        // custom: direction 값을 받습니다.
        enter: (direction: "forward" | "back") => {
            return {
                x: direction === "forward" ? "100%" : "-100%", // 넘어가기: 오른쪽에서, 돌아가기: 왼쪽에서
                opacity: 1,
                transition: {
                    ease: "easeOut"
                }
            }
        },
        center: () => {
            return {
                x: 0,
                opacity: 1,
                transition: {
                    duration: 0.3,
                    // duration: 1,
                    ease: "easeOut"
                }
            }
        },
        exit: (direction: "forward" | "back") => {
            return {
                x: direction === "forward" ? "-100%" : "100%", // 넘어가기: 왼쪽으로, 돌아가기: 오른쪽으로
                opacity: 1,
                transition: {
                    duration: 0.25,
                    // duration: 1,
                    ease: "easeOut"
                }
            }
        }
    };
    const { currentPage, navigateForward, navigateBack, direction } = usePageTransitions("MainMenu"); // setCurrentPage 추가
    const [canNavigate, setCanNavigate] = useState<boolean>(true); // 페이지 이동 가능 여부를 관리합니다.
    return (
        <NavigateContext.Provider value={{
            canNavigate,
            setCanNavigate,
        }}>
            <AudioProvider>
                <div className="app">
                    <Panorama></Panorama>
                    <AnimatePresence initial={false} custom={direction} onExitComplete={() => {
                        setCanNavigate(true);
                    }}>
                        {/* key가 바뀌면 AnimatePresence는 다른 컴포넌트로 인식하여 애니메이션을 실행합니다. */}
                        {currentPage === "MainMenu" && (
                            <motion.div
                                key="mainMenu"
                                className="page-wrapper"
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                            >
                                <MainPage onNavigate={navigateForward} />
                            </motion.div>
                        )}

                        {currentPage === "CreateSettings" && (
                            <motion.div
                                key="settings"
                                className="page-wrapper"
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                            >
                                <CreateSettingsPage
                                    onNavigate={navigateForward}
                                    onNavigateBack={navigateBack}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </AudioProvider>
        </NavigateContext.Provider>
    );
}

export default App;
