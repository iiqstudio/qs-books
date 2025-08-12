export const handleChangeStyle = (backgroundColor: string, setBackgroundColor: any, filter: any, webViewRef: any) => {
    setBackgroundColor(backgroundColor);
    const jsCode = `
        document.body.style.backgroundColor = '${backgroundColor}';
        document.body.style.filter = '${filter}';
        true;
    `;
    webViewRef.current.injectJavaScript(jsCode);
};