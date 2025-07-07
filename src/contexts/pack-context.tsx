import { createContext } from "react";

export const NavigateContext = createContext({
    packName: "",
    setPackName: (name: string) => {},

    packDescription: "",
    setPackDescription: (description: string) => {},

    packIconPath: "",
    setPackIconPath: (path: string) => {},
});