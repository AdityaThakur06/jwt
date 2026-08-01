import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './redux/store';
import App from './App';
import './index.css';

/**
 * index.js
 * ------------------------------------------------------------------
 * PURPOSE
 * The app's entry point. Wraps App in two providers:
 *   - <Provider store={store}> makes Redux state/dispatch available
 *     to every component via useSelector/useDispatch.
 *   - <BrowserRouter> enables React Router's client-side routing
 *     (Routes/Route/Link/Navigate/useNavigate all require this
 *     ancestor to function).
 */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
