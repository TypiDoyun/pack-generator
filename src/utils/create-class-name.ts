export const createClassName = (...classNames: (string | undefined)[]) => {
    return classNames.filter(Boolean).join(" ");
};