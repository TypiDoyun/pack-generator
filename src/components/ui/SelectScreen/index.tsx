import { Props } from "@/components/props";
import DarkButtonRadio from "../DarkButtonRadio";

import "./select-screen.scss";
import { Pack } from "../Pack";
import { ReactElement, useEffect, useState } from "react";
import path from "path-browserify";

interface SelectScreenProps extends Props {
    tabIndex: number;
    onTabChange: (index: number) => void;
    onClick?: (packType: number, packName: string) => void;
    reloadKey: boolean;
}

export const SelectScreen = (props: SelectScreenProps) => {
    const {
        className,
        id,
        tabIndex,
        onTabChange,
        reloadKey
    } = props;

    const [ items, setItems ] = useState<ReactElement[]>([]);

    useEffect(() => {
        if (tabIndex === 0) { // Addons
            window.electronAPI.getComMojangPath()
                .then(mojangPath => {
                    const devPacksPath = path.join(mojangPath, "development_packs");
                    const addonsPath = path.join(devPacksPath, "addons");
                    window.electronAPI.list(addonsPath, "folders")
                        .then(async folders => {
                            const packInfos = await Promise.all(folders.map(folder => {
                                return window.electronAPI.getPackInfo(folder, "addon");
                            }));
                            const addonItems = packInfos
                            .map((packInfo, index) => {
                                const folder = folders[index];
                                if (!packInfo) return null;
                                const packImageData = packInfo.image;
                                if (packInfo.packType !== "addon") return null; // Ensure it's an addon pack
                                const languageType = packInfo.languageType;
                                return (
                                    <Pack
                                    key={index}
                                    packName={path.basename(folder.replace(/\\/g, "/"))}
                                    packImageDataUrl={packImageData}
                                    createdAt={packInfo.createdAt}
                                    languageType={languageType}
                                    onClick={packName => {
                                        if (props.onClick) {
                                            props.onClick(tabIndex, packName);
                                        }
                                    }}
                                        />
                                    );
                                })
                                .filter(packInfo => packInfo !== null) as ReactElement[];
                            setItems(addonItems);
                        })
                })
        }
        else if (tabIndex === 1) { // Resource Packs
            window.electronAPI.getComMojangPath()
                .then(mojangPath => {
                    const devPacksPath = path.join(mojangPath, "development_packs");
                    const resourcePacksPath = path.join(devPacksPath, "resource_packs");
                    window.electronAPI.list(resourcePacksPath, "folders")
                        .then(async folders => {
                            const packInfos = await Promise.all(folders.map(folder => {
                                return window.electronAPI.getPackInfo(folder, "resource");
                            }));
                            const resourcePackItems = packInfos.map((packInfo, index) => {
                                const folder = folders[index];
                                if (!packInfo) return null;
                                const packImageData = packInfo.image;
                                if (packInfo.packType !== "resource") return null; // Ensure it's a resource pack
                                return (
                                    <Pack
                                        key={folder}
                                        packName={path.basename(folder.replace(/\\/g, "/"))}
                                        packImageDataUrl={packImageData}
                                        createdAt={Date.now()}
                                        onClick={packName => {
                                            if (props.onClick) {
                                                props.onClick(tabIndex, packName); // Assuming 1 is the pack type for Resource Packs
                                            }
                                        }}
                                    />
                                );
                            })
                            .filter(packInfo => packInfo !== null) as ReactElement[];
                            setItems(resourcePackItems);
                        })
                })
        } else if (tabIndex === 2) { // Behavior Packs
            window.electronAPI.getComMojangPath()
                .then(mojangPath => {
                    const devPacksPath = path.join(mojangPath, "development_packs");
                    const behaviorPacksPath = path.join(devPacksPath, "behavior_packs");
                    window.electronAPI.list(behaviorPacksPath, "folders")
                        .then(async folders => {
                            const packInfos = await Promise.all(folders.map(folder => {
                                return window.electronAPI.getPackInfo(folder, "behavior");
                            }));
                            const behaviorPackItems = packInfos.map((packInfo, index) => {
                                const folder = folders[index];
                                if (!packInfo) return null;
                                const packImageData = packInfo.image;
                                if (packInfo.packType !== "behavior") return null; // Ensure it's a behavior pack
                                const languageType = packInfo.languageType;
                                return (
                                    <Pack
                                        key={folder}
                                        packName={path.basename(folder.replace(/\\/g, "/"))}
                                        packImageDataUrl={packImageData}
                                        createdAt={Date.now()}
                                        languageType={languageType}
                                        onClick={packName => {
                                            if (props.onClick) {
                                                props.onClick(tabIndex, packName); // Assuming 2 is the pack type for Behavior Packs
                                            }
                                        }}
                                    />
                                );
                            })
                            .filter(packInfo => packInfo !== null) as ReactElement[];
                            setItems(behaviorPackItems);
                        })
                })
        }

    }, [tabIndex, reloadKey]);

    return (
        <div className="select-screen">
            <div className="select-screen-content">
                <DarkButtonRadio
                    selectedIndex={tabIndex}
                    onChange={onTabChange}
                    width="100%"
                    height="60px"
                >{[
                    {
                        name: "Addons",
                    },
                    {
                        name: "Resource Packs",
                    },
                    {
                        name: "Behavior Packs",
                    }
                ]}</DarkButtonRadio>
                {/* <Pack
                    packName="Example Pack"
                    packImagePath="C:\Users\typid\AppData\Local\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang\development_behavior_packs\HyungSeok Seo [BP]\pack_icon.png"
                    createdAt={Date.now()}
                ></Pack> */}
                <div className="select-screen-packs">
                    <div className="select-screen-grid">
                        {items}
                    </div>
                </div>
            </div>
        </div>
    )
};