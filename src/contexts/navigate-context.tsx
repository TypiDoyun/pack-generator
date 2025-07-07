import { createContext } from "react";

export const NavigateContext = createContext({
    canNavigate: true,
    setCanNavigate: (canNavigate: boolean) => {}
});