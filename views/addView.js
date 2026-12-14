import { html } from "../utils/litHtml.js";

export function addView(ctx){
    ctx.render(addTemplate());
}

export function addTemplate(){
    return html`
    <form>
        <h2>Add Videos</h2>
        <input placeholder="Paste your link" name="link">
        <input placeholder="description" name="description">
        <button>Add</button>
    </form>`
}