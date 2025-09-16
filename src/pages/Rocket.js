import getData from "../utils/getData.js";

const Rocket = async () => {
    const hash = location.hash;
    const id = hash.startsWith("#/") ? hash.slice(2) : hash.replace(/^#/, '');
    
    const rocket = await getData(id);
    if (!rocket) {
        return `<div class="Error">rocket not found</div>`;
    }

    const view = `
        <div class="Rockets-inner">
            <article class="Rockets-card">
                <img src="${rocket.links?.patch?.small || ''}" alt="${rocket.name}">
                <h2>${rocket.name}</h2>
            </article>
            <article class="Rockets-card">
                <h3>Fallas: <span>${(rocket.failures && rocket.failures.length > 0) ? rocket.failures.map(f => f.reason).join(', ') : 'Ninguna'}</span></h3>
                <h3>Detalle: <span>${rocket.details || 'Sin detalles'}</span></h3>
                <h3>Número de vuelo: <span>${rocket.flight_number}</span></h3>
                <h3>Fecha y hora de despegue: <span>${rocket.date_utc}</span></h3>
            </article>
        </div>
    `;
    return view;
};
export default Rocket;