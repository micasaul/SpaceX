import getData from "../utils/getData.js";

const Home = async () => {
    const data = await getData();
    console.log(data);

    const rockets = data || [];

    const view = `
        <div class="Rockets">
            ${
                rockets.map(rocket => `
                <article class="Rockets-card">
                    <a href="#/${rocket.id}">
                        <img src="${rocket.links?.patch?.small || ''}" alt="${rocket.name || 'Rocket image'}">
                        <h2>${rocket.name}</h2>
                    </a>
                </article>
                `).join('')
            }
        </div>
    `;
    return view;   
};

export default Home;