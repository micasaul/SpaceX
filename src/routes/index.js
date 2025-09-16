import Header from '../templates/Header.js';
import Home from '../pages/Home.js';
import Rocket from '../pages/Rocket.js';
import Error404 from '../pages/Error.js';

const routes = {
    '/': Home,
    '/:id': Rocket,
}

const router = async () => {
    const header = document.getElementById('header');
    const content = document.getElementById('content');

    header.innerHTML = await Header();

    const hash = location.hash.slice(1).toLowerCase() || '/';

    let render;
    if (hash === '/') {
        render = routes['/'];
    } else if (hash.match(/^\/[A-Za-z0-9]+$/)){
        render = routes['/:id'];
    } else {
        render = Error404;
    }

    content.innerHTML = await render();
}

export default router;
