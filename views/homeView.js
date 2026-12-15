import { html } from "../utils/litHtml.js";
import { getAll } from "../data/videos.js";


export function homeView(ctx){
    const showVideos = getAll();
    ctx.render(homeTemplate(showVideos));
}

export function homeTemplate(videos){
    return html`
    <section>
        <input placeholder="search video">
        <button>Search</button>
        ${videos.map((video) => {
            return html`
            <div>
                <p>${video.link}</p>
                <p>${video.description}</p>
                <a href="/edit/${video.id}">Edit</a>
                <button>Delete</button>
            </div>`
        })}

        ${videos.length === 0 ? html`<h2 class="empty">No videos yet</h2> <a href="/add">Add Video</a>` : ''}
    </section>`;
}