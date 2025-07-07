// .png 파일을 모듈로 인식하도록 선언합니다.
declare module '*.png' {
    const value: string;
    export default value;
}

// 다른 이미지 확장자도 같은 방식으로 선언해 줄 수 있습니다.
declare module '*.jpg' {
    const value: string;
    export default value;
}

declare module '*.jpeg' {
    const value: string;
    export default value;
}

declare module '*.gif' {
    const value: string;
    export default value;
}

declare module '*.svg' {
    const value: string;
    export default value;
}