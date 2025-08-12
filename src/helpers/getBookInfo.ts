import bookTitles from '../const/book_titles.json';
import { bookList } from '../const/books-list';

// Получение аббревиатуры книги из айдишника
export function getBookName(paragraphId: string) {
    const bookCode = paragraphId.split('-ch')[0];
    if (bookTitles[bookCode]) {
        return bookTitles[bookCode].ru;
    }
    return null;
}

// Извлеение номера главы из абзаца
export function extractDigitsBetweenChAndP(input: any) {
    const regex = /ch-(\d+)-p/;
    const match = input.match(regex);
    if (match) {
        return match[1];
    }
    return null;
}


// Получение первых символов до -ch из ID параграфа
export const getBookSource = (paragraphId: string) => {
    console.log('getBookSource id', paragraphId)
    const bookCode = paragraphId.split('-')[0];
    console.log('bookList[bookCode]', bookList[bookCode])
    
    return bookList[bookCode] || null;
};
