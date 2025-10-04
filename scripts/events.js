import { titleEl, typeEl, searchBtn, renderMovies, setMovies, showDetails, hideDetails, detailsCloseBtn, renderDetails, moviesListEl } from "./dom.js";
import { fetchMoviesList } from "./api.js";

export let title = titleEl.value.toLowerCase();
export let type = typeEl.value;


titleEl.addEventListener('input', (e) => {
    title = e.target.value.toLowerCase();
    console.log('Title:', title);
});

typeEl.addEventListener('change', (e) => {
    type = e.target.value;
    console.log('Type:', type);
});

searchBtn.addEventListener('click', () => {
    fetchMoviesList({ s: title, type })
        .then(moviesObject => setMovies(moviesObject))
        .then(() => {
            renderMovies();
        });
});

moviesListEl.addEventListener('click', (event) => {
    const detailsButton = event.target.closest('.movies__list-button');
    if (detailsButton) {
        const index = detailsButton.dataset.index;
        showDetails();
        renderDetails(index);
        console.log('Details button clicked for index:', index);
    }
});


detailsCloseBtn.addEventListener('click', () => {
    hideDetails();
});