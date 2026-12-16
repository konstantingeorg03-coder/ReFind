import { html } from "../utils/litHtml.js";
import { getById } from "../data/videos.js";

export function editView(ctx){
    const video = getById(ctx.params.id);

    console.log(video);
} 