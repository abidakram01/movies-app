export default function () {
  if (process.client) {
    if (window.location.hostname !== 'flixmovies.abidakram.com') {
      window.location.replace('https://flixmovies.abidakram.com');
    }
  }
}
