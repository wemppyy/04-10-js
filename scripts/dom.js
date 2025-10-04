export const titleEl = document.getElementById('titleInput');
export const typeEl = document.getElementById('typeSelect');
export const searchBtn = document.getElementById('searchBtn');
export const detailsBtns = document.getElementsByClassName('movies__list-button');
export const detailsCloseBtn = document.getElementById('detailsCloseBtn');

const paginationBlockEl = document.getElementById('paginationBlock');
export const moviesListEl = document.getElementById('moviesList');
const detailsEl = document.querySelector('.details');
const mainEl = document.querySelector('main');

const moviesOnPage = 3;
const movies = [];

export function setMovies(moviesObject = {}) {
    try {
        if (moviesObject.Response === 'False') {
            renderError(moviesObject.Error);
        } else {
            movies.length = 0;
            movies.push(...(moviesObject.Search || []));
        }
    } catch (error) {
        console.error('Error setting movies:', error);
        throw error;
    }
}

export function renderDetails(index) {
    const detailsTitleEl = document.getElementById('detailsTitle');
    const detailsYearEl = document.getElementById('detailsYear');
    const detailsTypeEl = document.getElementById('detailsType');
    const detailsImdbIDEl = document.getElementById('detailsImdbID');
    const detailsPosterEl = document.getElementById('detailsPoster');
    const movie = movies[index];
    if (!movie) {
        console.error('Invalid movie index:', index);
        return;
    }
    detailsTitleEl.textContent = movie.Title;
    detailsYearEl.textContent = movie.Year;
    detailsTypeEl.textContent = movie.Type;
    detailsImdbIDEl.textContent = movie.imdbID;
    detailsPosterEl.src = movie.Poster !== 'N/A' ? movie.Poster : '';
    detailsPosterEl.alt = movie.Title;
}
export function renderMovies() {
    if (movies.length === 0) return
    moviesListEl.innerHTML = ''
    const page = moviesListEl.getAttribute('page') || 1;

    const currentPage = Number(page);
    const startIndex = (currentPage - 1) * moviesOnPage;
    const endIndex = startIndex + moviesOnPage;
    const pageMovies = movies.slice(startIndex, endIndex);

    pageMovies.forEach((movie, index) => {
        const globalIndex = startIndex + index;
        const movieEl = document.createElement('div');
        movieEl.className = 'movies__list-item';
        movieEl.innerHTML = `
            <img src="${movie.Poster !== 'N/A' ? movie.Poster : ''}" alt="${movie.Title}" class="movies__list-img" />
            <div class="movies__list-inner">
                <p class="movies__list-title">${movie.Title}</p>
                <p class="movies__list-description">
                    Type: ${movie.Type}
                </p>
                <p class="movies__list-year">${movie.Year}</p>
                <button class="movies__list-button" data-index="${globalIndex}">Details</button>
            </div>
        `;
        moviesListEl.appendChild(movieEl);
    });
    renderPageButtons();
}

function renderError(message) {
    moviesListEl.innerHTML = `<p class="error">${message}</p>`;
}

function renderPageButtons() {
    paginationBlockEl.innerHTML = '';
    const totalPages = Math.ceil(movies.length / moviesOnPage);
    if (totalPages <= 1) return;

    renderPageButton('<<');
    for (let i = 1; i <= totalPages; i++) {
        renderPageButton(i);
    }
    renderPageButton('>>');
}

function renderPageButton(text) {
    const button = document.createElement('button');
    button.innerText = text;
    button.className = 'pagination__btn';
    const totalPages = Math.ceil(movies.length / moviesOnPage);

    if (!isNaN(Number(text))) {
        button.addEventListener('click', () => {
            moviesListEl.setAttribute('page', text);
            renderMovies();
        });
    } else if (text === '<<' || text === '>>') {
        button.addEventListener('click', () => {
            const currentPage = Number(moviesListEl.getAttribute('page') || 1);
            let newPage = text === '>>' ? currentPage + 1 : currentPage - 1;
            if (newPage < 1) newPage = 1;
            if (newPage > totalPages) newPage = totalPages;
            moviesListEl.setAttribute('page', newPage);
            renderMovies();
        });
    } else {
        throw new Error('Invalid button text');
    }
    paginationBlockEl.appendChild(button);
}

export function showDetails() {
    detailsEl.classList.add('active');
    mainEl.classList.add('block');
}
export function hideDetails() {
    detailsEl.classList.remove('active');
    mainEl.classList.remove('block');
}