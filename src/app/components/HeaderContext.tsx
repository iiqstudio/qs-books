import { createContext } from 'react';
export const HeaderContext = createContext({
    titleHeader: 'Holy Book App',
    setTitleHeader: (title: any) => { title; },
    backBtn: false,
    setBackBtn: (visible: boolean) => { visible; },
});