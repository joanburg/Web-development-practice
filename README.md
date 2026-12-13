# Web Development Practice

Five course-guided websites tracing my progress from responsive HTML and CSS layouts to JavaScript interactions, Sass, and automated asset processing with Gulp.

Each project introduces a different kind of website and another layer of frontend development: layout, reusable styles, multipage structure, interactive components, and build tooling.

## Projects

| Project | Main focus | Project link |
| --- | --- | --- |
| Freelancer landing page | Responsive service sections, navigation, and contact-form layout | [View site](https://proyecto1freelancerjbr.netlify.app/) |
| Frontend Store | Product grids, reusable styles, and product-detail layouts | [View site](https://proyecto2frontendstorejbr.netlify.app/) |
| Coffee Blog | A multipage site with articles, courses, and contact pages | [View site](https://proyecto3blogdecafejbr.netlify.app/) |
| Music Festival | Video background, interactive gallery, smooth navigation, and Sass/Gulp tooling | [View site](https://proyecto4festivalmusicajbr.netlify.app/) |
| Real Estate — unfinished | Property listings, mobile navigation, and persistent dark-mode preferences | [View site](https://proyecto5bienesraicesjbr.netlify.app/) |

## Skills practiced

- Semantic HTML and reusable CSS.
- Responsive layouts with Flexbox, Grid, and media queries.
- JavaScript event handling and DOM manipulation.
- Image galleries, modal interactions, and navigation behavior.
- Sass organization and Gulp build/watch workflows.
- JavaScript minification and image-format generation.
- Static-site deployment through Netlify.

## Exploring the source

Each numbered directory contains a separate website with its own `index.html` entry point.

The first three projects use static HTML and CSS. The festival and real-estate projects also contain source assets and build tooling, with generated output in `dist` and `build`, respectively.

To preview a project, serve its directory with a local static web server. For the later projects, the `npm run dev` script starts Gulp asset-processing and watch tasks; it does not start a web server.

## Scope and learning context

These projects were developed with the guidance of a web development course and are presented as learning exercises. The fifth project remains unfinished.

Storefront controls, ticket information, and contact forms demonstrate frontend layouts and interactions. The repository does not include payment processing or a form-submission backend.

## License and credits

My original contributions are licensed under the [ISC License](LICENSE), consistent with the license declared in the later projects' package metadata.

This grant applies only to original contributions I have the right to license. Course-derived material, external libraries, fonts, media, and other third-party content retain their respective ownership and terms.

The real-estate project's package metadata retains the author credit to Juan De La Torre and the course description “Curso Desarrollo Web Completo.”

See [Third-party notices](THIRD_PARTY_NOTICES.md) for the attributions identified in this collection.
