import { create } from "../data/videos.js";
import { html } from "../utils/litHtml.js";
import page from '//unpkg.com/page/page.mjs';

export function addView(ctx){
    ctx.render(addTemplate(onAdd));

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
}

export function addTemplate(onAdd){
    return html`
    <form @submit=${onAdd} class="addForm">
        <h2>Add Videos</h2>
        <input placeholder="Paste your link" name="link">
        <input placeholder="description" name="description">
        <button>Add</button>
    </form>`
}