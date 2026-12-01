# AM Consultancy BD website

A static website (HTML, CSS and JavaScript) in a royal blue and gold theme. It needs no build step and runs free on GitHub Pages.

```
website/
├── index.html      the whole page
├── css/style.css   colours, fonts and layout
├── js/main.js      mobile menu and contact form
└── README.md
```

## 1. Change the placeholder details

The company name is set to "AM Consultancy BD". Phone/WhatsApp (+880 1764-739306), email (contact.amconsultancy@gmail.com) and the Facebook page are also set. The items below are still placeholders. Use your editor's find-and-replace across the files:

| Placeholder | Where | Replace with |
|---|---|---|
| `House 00, Road 00, Gulshan 2, Dhaka 1212` | index.html (contact) | Your office address |
| `10+ years`, `200+ clients` | index.html (facts strip) | Your real numbers, or remove them |
| More social links (LinkedIn, YouTube…) | index.html (footer, "Follow us") | Add them as new list items |
| Office hours | index.html (top bar, contact) | Your hours |

Every place to edit is also marked with an `EDIT:` comment in the code.

To change the colours, edit the variables at the top of `css/style.css` (`--royal-700` is the main blue, `--gold-500` the main gold).

## 2. Preview on your computer

Double-click `index.html` to open it in your browser.

## 3. Push to GitHub

1. Create a new repository on https://github.com/new (for example `my-consultancy-site`). Make it **Public** if you are on a free GitHub plan, since free accounts only get Pages on public repositories.
2. In a terminal, inside the `website` folder:

```bash
git init
git add .
git commit -m "First version of website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/my-consultancy-site.git
git push -u origin main
```

No terminal? On the new repository page, click **uploading an existing file**, drag in `index.html`, `README.md`, and the `css` and `js` folders, then click **Commit changes**.

## 4. Turn on GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/my-consultancy-site/`.

## 5. Use your own domain (optional)

1. In **Settings → Pages → Custom domain**, enter your domain (for example `www.yourcompany.com.bd`) and save.
2. At your domain provider, add a `CNAME` record for `www` pointing to `YOUR-USERNAME.github.io`.
3. Once it verifies, tick **Enforce HTTPS**.

## Contact form

GitHub Pages cannot run server code, so the form opens the visitor's email app with the message filled in. If you would rather receive submissions directly, sign up for a form service such as Formspree, then change the `<form>` tag in `index.html` to `<form class="form" action="https://formspree.io/f/YOUR-ID" method="POST">` and delete the form block in `js/main.js`.

## Getting found on Google

The page already has a search title and description, social sharing tags, business details for Google (JSON-LD), `sitemap.xml` and `robots.txt`.

1. Open [Google Search Console](https://search.google.com/search-console) and add a **URL prefix** property: `https://amconsultancycontact-debug.github.io/`.
2. Choose the **HTML tag** method, copy the `<meta name="google-site-verification" …>` tag, and paste it into `index.html` where the comment says so. Push, then click **Verify**.
3. Under **Sitemaps**, submit `sitemap.xml`.
4. Under **URL inspection**, enter the site URL and click **Request indexing**.

New sites usually take a few days to a few weeks to show up. A custom domain (such as `amconsultancybd.com`) and links from your Facebook page help people find it faster.
