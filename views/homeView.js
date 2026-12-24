import { html } from "../utils/litHtml.js";
import { getAll } from "../data/videos.js";
import { getVideoId } from "../utils/getIdVideo.js";
import { deleteVideo } from "../data/videos.js";
import page from '//unpkg.com/page/page.mjs';

export function homeView(ctx){
    const showVideos = getAll();
    let currentVideos = showVideos; 

    ctx.render(homeTemplate(showVideos, onDelete, onSearch, onPlay));

    function onDelete(id){
        const question = confirm('Are you sure?');

        if(question){
            deleteVideo(id);
        }

        page.redirect('/');
    }

    function onSearch(event){
        event.preventDefault();

        const data = new FormData(event.target);
        const searchInput = data.get('searchVideo');
        const lowerInput = searchInput.toLowerCase();

        const searchVideos = showVideos.filter((video) => video.description.toLowerCase().includes(lowerInput));

        currentVideos = searchVideos; 

        ctx.render(homeTemplate(searchVideos, onDelete, onSearch, onPlay, searchInput));
    }

    function onPlay(id){
        ctx.render(homeTemplate(currentVideos, onDelete, onSearch, onPlay, '', id));
    }
}

export function homeTemplate(videos, onDelete, onSearch, onPlay, searchInput, playingId){
    return html`
    <section>
        <form @submit=${onSearch}>
        <input name="searchVideo" placeholder="search video">
        <button>Search</button>
        </form>
        <div class="videos">
        ${videos.map((video) => {
            return html`
            <div class="card">
                ${video.id === playingId
                ? html`<iframe width="480" height="360" src="https://www.youtube.com/embed/${getVideoId(video.link)}?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>
                <a href=${video.link} target="_blank">Watch with YouTube</a>`
                : getVideoId(video.link)
                ? html`<div class="thumb" @click=${() => onPlay(video.id)}> 
                <img src="https://img.youtube.com/vi/${getVideoId(video.link)}/hqdefault.jpg">
                <span class="playBtn">▶</span>
                </div>`
                : html`<a class="video-card" href=${video.link} target="_blank">▶ TikTok</a>`}
                <p>${video.description}</p>
                <a href="/edit/${video.id}" class="editBtn">Edit</a>
                <button @click=${() => onDelete(video.id)} class="deleteBtn">Delete</button>
            </div>`
        })}
        </div>

        ${videos.length === 0 && !searchInput ? html`<h2 class="empty">No videos yet</h2> <a href="/add">Add Video</a>` : ''}
        ${videos.length === 0 && searchInput ? html`<h2 class="empty">No results</h2>` : ''}
    </section>`;
}