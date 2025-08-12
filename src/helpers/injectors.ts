export const injectScrollListener = `
let lastHeading = '';
let lastParagraphId = '';

window.addEventListener('scroll', function() {
    const headings = document.getElementsByTagName('h1');
    let currentHeading = '';
    for (let heading of headings) {
        const rect = heading.getBoundingClientRect();
        if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            currentHeading = heading.innerText;
            break;
        }
    }
    if (currentHeading && currentHeading !== lastHeading) {
        lastHeading = currentHeading;
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'currentHeading', data: currentHeading }));
    }

    // Определение позиции прокрутки
    const scrollPosition = window.scrollY || document.documentElement.scrollTop;
    window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'scroll', data: scrollPosition }));

    // Определение текущего видимого параграфа
    const paragraphs = document.getElementsByTagName('p');
    let currentParagraphId = '';
    for (let paragraph of paragraphs) {
        const rect = paragraph.getBoundingClientRect();
        if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            currentParagraphId = paragraph.id;
            break;
        }
    }
    if (currentParagraphId && currentParagraphId !== lastParagraphId) {
        lastParagraphId = currentParagraphId;
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'pageId', data: currentParagraphId }));
    }
});
true;
`;

export const injectSelectionListener = `
document.addEventListener('selectionchange', function() {
    var selectedText = window.getSelection().toString();
    if (selectedText) {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'selection', data: selectedText }));
    }
});
true;
`;

export const injectClickListener = `
document.addEventListener('click', function(event) {
    if (event.target.tagName === 'P') {
        var paragraphText = event.target.innerText;
        event.target.style.backgroundColor = '#2F80ED';
        window.ReactNativeWebView.postMessage(JSON.stringify({
            type: 'click', 
            tag: event.target.tagName, 
            id: event.target.id,
            text: paragraphText
        }));
    }
});
true;
`;