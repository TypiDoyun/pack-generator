import { AnimatePresence, motion, Variants } from "framer-motion";
import "./App.scss";
import Panorama from "./components/common/Panorama";
import { AudioProvider } from "./contexts/audio-context";
import { NavigateContext } from "./contexts/navigate-context";
import { usePageTransitions } from "./hooks/use-page-transition";
import { useState } from "react";
import { MainPage } from "./pages/main";
import { CreateSettingsPage } from "./pages/create-settings";
import { PackContext } from "./contexts/pack-context";
import { ResourcePackSettingsPage } from "./pages/resource-pack-settings";
import { BehaviorPackSettingsPage } from "./pages/behavior-pack-settings";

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
    const [ canNavigate, setCanNavigate ] = useState<boolean>(true); // 페이지 이동 가능 여부를 관리합니다.

    const [ packName, setPackName ] = useState<string>("");
    const [ packDescription, setPackDescription ] = useState<string>("");
    const [ packType, setPackType ] = useState<number>(2); // 0: Resource Pack Only, 1: Behavior Pack Only, 2: Both
    const [ isCreating, setIsCreating ] = useState<boolean>(false);
    const [ useWebpack, setUseWebpack ] = useState<boolean>(true);
    const [ languageType, setLanguageType ] = useState<number>(1); // 0: JavaScript, 1: TypeScript
    const [ useVecsTs, setUseVecsTs ] = useState<boolean>(false);
    const [ serverLibVersion, setServerLibVersion ] = useState<string>("1.0.0");
    const [ serverLibVersionType, setServerLibVersionType ] = useState<number>(2); // 0: default, 1: beta, 2: alpha
    const [ serverUILibVersion, setServerUILibVersion ] = useState<string>("1.0.0");
    const [ serverUILibVersionType, setServerUILibVersionType ] = useState<number>(2); // 0: default, 1: beta, 2: alpha
    const [ openVSCode, setOpenVSCode ] = useState<boolean>(false);

    const createPack = () => {
        setIsCreating(true);
        console.log("Creating pack with the following details:");
        console.log("Name:", packName);
        console.log("Description:", packDescription);
        console.log("Type:", packType === 0 ? "Resource Pack Only" : packType === 1 ? "Behavior Pack Only" : "Both");
        // 여기에 팩
    }

    return (
        <PackContext.Provider
            value={{
                packName,
                setPackName,
                packDescription,
                setPackDescription,
                packType,
                setPackType,
                createPack,
                isCreating,
                setIsCreating,
                useWebpack,
                setUseWebpack,
                languageType,
                setLanguageType,
                useVecsTs,
                setUseVecsTs,
                serverLibVersion,
                setServerLibVersion,
                serverLibVersionType,
                setServerLibVersionType,
                serverUILibVersion,
                setServerUILibVersion,
                serverUILibVersionType,
                setServerUILibVersionType,
                openVSCode,
                setOpenVSCode
            }}
        >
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
                                    key="MainMenu"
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
                                    key="CreateSettings"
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

                            {currentPage === "ResourcePackSettings" && (
                                <motion.div
                                    key="ResourcePackSettings"
                                    className="page-wrapper"
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                >
                                    <ResourcePackSettingsPage
                                        onNavigate={navigateForward}
                                        onNavigateBack={navigateBack}
                                    />
                                </motion.div>
                            )}

                            {currentPage === "BehaviorPackSettings" && (
                                <motion.div
                                    key="BehaviorPackSettings"
                                    className="page-wrapper"
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                >
                                    <BehaviorPackSettingsPage
                                        onNavigate={navigateForward}
                                        onNavigateBack={navigateBack}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </AudioProvider>
            </NavigateContext.Provider>
        </PackContext.Provider>
    );
}

export default App;
