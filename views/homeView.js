import { html } from "../utils/litHtml.js";


export function homeView(ctx){
    ctx.render(homeTemplate());
}

export function homeTemplate(){
    return html`
    <section>
        <input placeholder="search video">
        <button>Search</button>
        <div>
            <p>Video</p>
            <p>Description</p>
            <a href="/edit/1">Edit</a>
            <button>Delete</button>
        </div>
        <div>
            <p>Video</p>
            <p>Football</p>
            <a href="/edit/2">Edit</a>
            <button>Delete</button>
        </div>
        <div>
            <p>Video</p>
            <p>Basketball</p>
            <a href="/edit/3">Edit</a>
            <button>Delete</button>
        </div>
    </section>`
}