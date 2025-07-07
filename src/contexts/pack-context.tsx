import { createContext } from "react";

export const PackContext = createContext({
    packName: "",
    setPackName: (name: string) => {},

    packDescription: "",
    setPackDescription: (description: string) => {},

    packType: 2, // 0: Resource Pack Only, 1: Behavior Pack Only, 2: Both
    setPackType: (type: number) => {},

    createPack: () => {},

    isCreating: false,
    setIsCreating: (isCreating: boolean) => {},

    useWebpack: true,
    setUseWebpack: (use: boolean) => {},
    languageType: 1, // 0: JavaScript, 1: TypeScript
    setLanguageType: (type: number) => {},
    useVecsTs: false,
    setUseVecsTs: (use: boolean) => {},
    serverLibVersion: "1.0.0",
    setServerLibVersion: (version: string) => {},
    serverLibVersionType: 2, // 0: default, 1: beta, 2: alpha
    setServerLibVersionType: (type: number) => {},
    serverUILibVersion: "1.0.0",
    setServerUILibVersion: (version: string) => {},
    serverUILibVersionType: 2, // 0: default, 1: beta, 2: alpha
    setServerUILibVersionType: (type: number) => {},
    openVSCode: false,
    setOpenVSCode: (open: boolean) => {},
});