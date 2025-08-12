
export const increaseFontSize = (fontSize: any, setFontSize: any, webViewRef: any) => {
    setFontSize(fontSize + 2);
    const jsCode = `
        document.body.style.fontSize = '${fontSize + 2}px';
        true;
    `;
    webViewRef.current.injectJavaScript(jsCode);
};

export const decreaseFontSize = (fontSize: any, setFontSize: any, webViewRef: any) => {
    setFontSize(fontSize - 2);
    const jsCode = `
        document.body.style.fontSize = '${fontSize - 2}px';
        true;
    `;
    webViewRef.current.injectJavaScript(jsCode);
};