import { html } from "../utils/litHtml.js";
import { getById } from "../data/videos.js";

export function editTemplate(ctx){
    const video = getById(ctx.params.id);

    console.log(video);
} 