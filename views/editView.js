import { html } from "../utils/litHtml.js";
import { getById } from "../data/videos.js";
import { update } from "../data/videos.js";
import page from '//unpkg.com/page/page.mjs';
import { getVideoId } from "../utils/getIdVideo.js";

export function editView(ctx){
    const video = getById(ctx.params.id);

    if(!video){
        page.redirect('/');

        return;
    }

    ctx.render(editTemplate(video, onEdit));

    function onEdit(event){
        event.preventDefault();

        const data = new FormData(event.target);
        let link = data.get('link');
        const description = data.get('description');

        if(link === '' || description === ''){
            alert('Error -> Empty Input!');

            return;
        }

        if(!link.startsWith('http')){
            link = 'https://' + link;
        }

        update(video.id, link, description);

        page.redirect('/');
    }
} 

export function editTemplate(video, onEdit){
    return html`
    <form @submit=${onEdit} class="addForm">
        ${getVideoId(video.link) ? html`<img @click=${() => onPlay(video.id)} src="https://img.youtube.com/vi/${getVideoId(video.link)}/hqdefault.jpg">` : ''}
        <h2>Edit Video</h2>
        <input placeholder="Paste your link" name="link" .value="${video.link}">
        <input placeholder="description" name="description" .value="${video.description}">
        <button>Save</button>
    </form>`
}