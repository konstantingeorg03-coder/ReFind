import { homeView } from "./views/homeView.js";
import { render } from "./utils/litHtml.js";
import page from '//unpkg.com/page/page.mjs';
import { addView } from "./views/addView.js";
import { editTemplate } from "./views/editView.js";

const main = document.querySelector('main');

function addRender(ctx, next){
    ctx.render = (content) => render(content, main);

    console.log(ctx);

    next();
}

page(addRender);
page('/edit/:id', editTemplate);
page('/add', addView);
page('/', homeView);
page.start();