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
                <p>Video</p>
                <p>${video.description}</p>
                <a href="/edit/1">Edit</a>
                <button>Delete</button>
            </div>`
        })}
    </section>`
}