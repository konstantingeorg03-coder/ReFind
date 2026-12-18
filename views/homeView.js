import { html } from "../utils/litHtml.js";
import { getAll } from "../data/videos.js";
import { getVideoId } from "../utils/getIdVideo.js";
import { deleteVideo } from "../data/videos.js";
import page from '//unpkg.com/page/page.mjs';

export function homeView(ctx){
    const showVideos = getAll();
    ctx.render(homeTemplate(showVideos, onDelete));

    function onDelete(id){
        const question = confirm('Are you sure?');

        if(question){
            deleteVideo(id);
        }

        page.redirect('/');
    }
}

export function homeTemplate(videos, onDelete){
    return html`
    <section>
        <input placeholder="search video">
        <button>Search</button>
        ${videos.map((video) => {
            return html`
            <div>
                ${getVideoId(video.link)
                ? html`<a href="${video.link}"><img src="https://img.youtube.com/vi/${getVideoId(video.link)}/hqdefault.jpg"></a>`
                : html`<a class="video-card" href=${video.link}>▶ TikTok</a>`}
                <p>${video.description}</p>
                <a href="/edit/${video.id}">Edit</a>
                <button @click=${() => onDelete(video.id)}>Delete</button>
            </div>`
        })}

        ${videos.length === 0 ? html`<h2 class="empty">No videos yet</h2> <a href="/add">Add Video</a>` : ''}
    </section>`;
}