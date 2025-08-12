import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }: any) => {
    const [isClickOnBookImg, setIsClickOnBookImg] = useState(false);
    const [clickedBookName, setClickedBookName] = useState('');
    const [bookChapterId, setBookChapterId] = useState('');
    const [quoteOfAdayId, setQuoteOfAdayId] = useState('');
    const [currentRoute, setCurrentRoute] = useState('');
    const [clickedFrom, setIsclickedFrom] = useState('');
    const [deviceCurrentInfo, setDeviceCurrentInfo] = useState({});
    const [promptSamples, setPromptSamples] = useState([]);
    const [clickedFromChatId, setClickedFromChatId] = useState('');
    console.log('deviceCurrentInfo', deviceCurrentInfo)
    // console.log('clickedIdFromChat', clickedIdFromChat)

    const contextValue = {
        isClickOnBookImg,
        setIsClickOnBookImg,
        setClickedBookName,
        clickedBookName,
        setBookChapterId,
        bookChapterId,
        setQuoteOfAdayId,
        quoteOfAdayId,
        setCurrentRoute,
        currentRoute,
        setIsclickedFrom,
        clickedFrom,
        setDeviceCurrentInfo,
        deviceCurrentInfo,
        setPromptSamples,
        setClickedFromChatId,
        clickedFromChatId
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
}   