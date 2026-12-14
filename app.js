import { homeView } from "./views/homeView.js";
import { render } from "./utils/litHtml.js";
import page from '//unpkg.com/page/page.mjs';

const main = document.querySelector('main');

function addRender(ctx, next){
    ctx.render = (content) => render(content, main);

    console.log(ctx);

    next();
}

page(addRender);
page('/', homeView);
page.start();