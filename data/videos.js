export function getAll(){
    const data = localStorage.getItem('videos');
    if(!data){
        return [];
    }
    
    return JSON.parse(data);
}

export function create(video){
    const videos = getAll();

    videos.push(video);

    localStorage.setItem('videos', JSON.stringify(videos));
}