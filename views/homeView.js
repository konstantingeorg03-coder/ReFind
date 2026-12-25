import { html } from "../utils/litHtml.js";
import { getAll } from "../data/videos.js";
import { getVideoId } from "../utils/getIdVideo.js";
import { deleteVideo } from "../data/videos.js";
import page from '//unpkg.com/page/page.mjs';

export function homeView(ctx){
    const params = new URLSearchParams(ctx.querystring);
    const search = params.get('search') || '';
    const showVideos = getAll();
    const searchVideos = showVideos.filter((video) => video.description.toLowerCase().includes(search.toLowerCase()));

    ctx.render(homeTemplate(searchVideos, onDelete, onPlay, search));

    function onDelete(id){
        const question = confirm('Are you sure?');

        if(question){
            deleteVideo(id);
        }

        page.redirect('/');
    }

    function onPlay(id){
        ctx.render(homeTemplate(searchVideos, onDelete, onPlay, search, id));
    }
}

export function homeTemplate(videos, onDelete, onPlay, searchInput, playingId){
    return html`
    <section>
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

        ${videos.length === 0 && !searchInput ? html`
            <div class="empty">
                <p>🎬</p>
                <h2>No videos yet</h2>
                <a href="/add" class="addBtn">Add Video</a>
            </div>` 
            : ''}
        ${videos.length === 0 && searchInput ? html`
            <div class="empty">
                <p>🔍</p>
                <h2>No results for "${searchInput}"</h2>
                <a href="/" class="addBtn">All Videos</a>
            </div>` 
            : ''}
    </section>`;
}