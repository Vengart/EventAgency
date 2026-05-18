import React, { createContext } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import UserStore from './store/UserStore';
import GlobalEventStore from './store/GlobalEventStore';

export const Context = createContext(null) 

const root = ReactDOM.createRoot(document.getElementById('root'));
console.log("2")


root.render(
    <Context.Provider value = {{
      user: new UserStore(),
      event: new GlobalEventStore()
    }
  }>
  <App />
  </Context.Provider>
);
