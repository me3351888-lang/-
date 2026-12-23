# UrbanWear — Clothing Store

A responsive clothing-store front end made with HTML, CSS and vanilla JavaScript. No database, build tools or backend are required.

## Run
1. Extract the ZIP.
2. Open `index.html` in your browser (or use VS Code Live Server).

## Features
- Responsive fashion storefront
- Women, Men and Accessories collections
- Product search and category filtering
- Shopping bag with quantity controls and subtotal
- Cart persists in browser localStorage
- Newsletter demo interaction
- Mobile navigation

## Publish on GitHub Pages
1. Create a **Public** repository, for example `urbanwear`.
2. Upload the contents of this `UrbanWear` folder to the repository root. Do not upload only the ZIP file. Ensure `index.html` is at the root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
5. After publishing, open the URL shown by GitHub Pages. It will look like `https://YOUR-USERNAME.github.io/urbanwear/`.

## Edit products
Change the `PRODUCTS` array in `js/products.js`. Each item uses `id`, `name`, `category`, `price`, `image` and optional `tag`.

## Important
This is a front-end demo: cart contents are stored in each visitor's browser. It does not include shared customer accounts, an order database, admin dashboard or real payment processing. Images and web fonts load from external services and need an internet connection.
