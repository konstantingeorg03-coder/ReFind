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

export function getById(id){
    const videos = getAll();

    return videos.find((video) => video.id === Number(id));
}