export function getVideoId(link){
    if(!link.includes('v=')){
        return null;
    }

    return link.split('v=')[1].split('&')[0];
}