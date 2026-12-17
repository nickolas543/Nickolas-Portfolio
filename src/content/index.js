import { createContext, useContext } from 'react';
import es from './es.js';
import en from './en.js';

export const CONTENT = { es, en };
export const ContentContext = createContext(es);
export const useContent = () => useContext(ContentContext);
