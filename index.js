import router from './src/routes/index.js';
import './src/styles/style.css';

window.addEventListener('load', router);
window.addEventListener('hashchange', router);