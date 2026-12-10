import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import { Provider } from 'react-redux'
import store from './home/store'
import Home from './home'

const App = (
  <Provider store={store}>
    <Home></Home>
  </Provider>
)

createRoot(document.getElementById('root')).render(App);
