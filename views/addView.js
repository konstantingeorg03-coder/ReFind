import { create } from "../data/videos.js";
import { html } from "../utils/litHtml.js";
import page from '//unpkg.com/page/page.mjs';
import { getVideoId } from "../utils/getIdVideo.js";

export function addView(ctx){
    ctx.render(addTemplate(onAdd, onLinkInput, '', onPlay, false));

    function onAdd(e){
        e.preventDefault();

        const data = new FormData(e.target);
        let link = data.get('link');
        const description = data.get('description');

        if(link === '' || description === ''){
            alert('Error -> Empty Input');

            return;
        }

        if(!link.startsWith('http')){
            link = 'https://' + link;
        }

        create({id: Date.now(), link: link, description: description, createdAt: Date.now()});

        page.redirect('/');
    }

    function onPlay(link){
        ctx.render(addTemplate(onAdd, onLinkInput, link, onPlay, true));
    }

    function onLinkInput(event){
        ctx.render(addTemplate(onAdd, onLinkInput, event.target.value, onPlay, false));
    }
}

export function addTemplate(onAdd, onLinkInput, link, onPlay, isPlaying){
    return html`
    <form @submit=${onAdd} class="addForm">
        ${isPlaying
        ? html`<iframe src="https://www.youtube.com/embed/${getVideoId(link)}?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>`
        : getVideoId(link)
        ? html`<img @click=${() => onPlay(link)} src="https://img.youtube.com/vi/${getVideoId(link)}/hqdefault.jpg">`
        : ''}
        <h2>Add Videos</h2>
        <input @input=${onLinkInput} placeholder="Paste your link" name="link">
        <input placeholder="description" name="description">
        <button>Add</button>
    </form>`
}