import { html } from "../utils/litHtml.js";
import { getById } from "../data/videos.js";

export function editView(ctx){
    const video = getById(ctx.params.id);

    ctx.render(editTemplate(video));
} 

export function editTemplate(video, onEdit){
    return html`
    <form @submit=${onEdit}>
        <h2>Edit Video</h2>
        <input placeholder="Paste your link" name="link" .value="${video.link}">
        <input placeholder="description" name="description" .value="${video.description}">
        <button>Save</button>
    </form>`
}