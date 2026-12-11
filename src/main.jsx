import {createRoot} from 'react-dom/client';import App from './App.jsx';import './styles.css';
import {loadStats} from './stats';
loadStats();
createRoot(document.getElementById('root')).render(<App/>);
