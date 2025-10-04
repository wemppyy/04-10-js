const apiKey = "";
const endpoint = `https://www.omdbapi.com/?apikey=${apiKey}`;

export function fetchMoviesList({ s, type = '' }) {
    return new Promise((resolve, reject) => {
        const correctSearch = s.trim().split(/\s+/).join('+');
        const correctType = type.trim().split(/\s+/).join('+');
        const url = `${endpoint}&s=${correctSearch}&type=${correctType}&r=json`;

        console.log('Requesting URL:', url);

        const xhr = new XMLHttpRequest();
        xhr.open('GET', url);

        xhr.onload = function () {
            console.log('Response received with status:', xhr.status);
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    const data = JSON.parse(xhr.responseText);
                    console.log('Data parsed successfully.');
                    resolve(data);
                } catch (e) {
                    console.error('JSON parsing error:', e.message);
                    reject(new Error('JSON parsing error: ' + e.message));
                }
            } else {
                console.error('Server Error:', xhr.status, xhr.statusText);
                reject(new Error('Server Error: ' + xhr.statusText));
            }
        };

        xhr.onerror = function () {
            console.error('Network Error');
            reject(new Error('Network Error'));
        };

        xhr.send();
    });
}