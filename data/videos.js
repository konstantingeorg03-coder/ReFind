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

export function update(id, link, description){
    const videos = getAll();

    const video = videos.find((video) => video.id === Number(id));

    video.description = description;
    video.link = link;

    localStorage.setItem('videos', JSON.stringify(videos));
}

export function deleteVideo(id){
    const videos = getAll();

    const afterDeleteVideos = videos.filter((video) => video.id !== Number(id));

    localStorage.setItem('videos', JSON.stringify(afterDeleteVideos));
}