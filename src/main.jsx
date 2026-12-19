import React from 'react';
import {createRoot} from 'react-dom/client';
import MainNL from './MainNL.jsx';
import MainEN from './MainEN.jsx';
const english = /^\/en(?:\/|$)/.test(window.location.pathname);
document.documentElement.lang = english ? 'en' : 'nl';
createRoot(document.getElementById('root')).render(english ? <MainEN/> : <MainNL/>);
