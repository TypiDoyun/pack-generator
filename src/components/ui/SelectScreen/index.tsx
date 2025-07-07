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
                        .then(folders => {
                            const addonItems = folders.map(folder => {
                                const packImagePath = path.join(folder, "behavior_pack", "pack_icon.png");
                                console.log("Pack Image Path:", packImagePath);
                                return (
                                    <Pack
                                        key={folder}
                                        packName={path.basename(folder.replace(/\\/g, "/"))}
                                        packImagePath={packImagePath}
                                        createdAt={Date.now()}
                                        onClick={packName => {
                                            if (props.onClick) {
                                                props.onClick(tabIndex, packName); // Assuming 0 is the pack type for Addons
                                            }
                                        }}
                                    />
                                );
                            });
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
                        .then(folders => {
                            const resourcePackItems = folders.map(folder => {
                                const packImagePath = path.join(folder, "pack_icon.png");
                                return (
                                    <Pack
                                        key={folder}
                                        packName={path.basename(folder.replace(/\\/g, "/"))}
                                        packImagePath={packImagePath}
                                        createdAt={Date.now()}
                                        onClick={packName => {
                                            if (props.onClick) {
                                                props.onClick(tabIndex, packName); // Assuming 1 is the pack type for Resource Packs
                                            }
                                        }}
                                    />
                                );
                            });
                            setItems(resourcePackItems);
                        })
                })
        } else if (tabIndex === 2) { // Behavior Packs
            window.electronAPI.getComMojangPath()
                .then(mojangPath => {
                    const devPacksPath = path.join(mojangPath, "development_packs");
                    const behaviorPacksPath = path.join(devPacksPath, "behavior_packs");
                    window.electronAPI.list(behaviorPacksPath, "folders")
                        .then(folders => {
                            const behaviorPackItems = folders.map(folder => {
                                const packImagePath = path.join(folder, "pack_icon.png");
                                return (
                                    <Pack
                                        key={folder}
                                        packName={path.basename(folder.replace(/\\/g, "/"))}
                                        packImagePath={packImagePath}
                                        createdAt={Date.now()}
                                        onClick={packName => {
                                            if (props.onClick) {
                                                props.onClick(tabIndex, packName); // Assuming 2 is the pack type for Behavior Packs
                                            }
                                        }}
                                    />
                                );
                            });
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