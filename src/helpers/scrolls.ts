export const scrollToParagraphOrChapter = (id: string, webViewRef: any) => {
  if (id && webViewRef.current) {
      const jsCode = `
        (function() {
          var element = document.getElementById('${id}');
          if (element) {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'elementFound', element: element.outerHTML }));
            element.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'elementNotFound' }));
          }
          true;
        })();
      `;
      webViewRef.current.injectJavaScript(jsCode);
  }
};