export function getVideoId(link){
    return link.split('v=')[1].split('&')[0];
}