# Raja Cinematics

The public edition is server rendered by an ES module Worker. D1 stores articles, indexes, settings, media metadata, subscriptions, revisions, roles and aggregate daily view counts. R2 stores uploaded files. Built-in editorial photographs and original source-linked explainers ship with the project.

## Run and deploy

Use Node 24 with SQLite FTS5 support. Run `npm run build`, then `npm run dev`. The development server uses an ephemeral database and has no hosted identity or R2 service. Deploy the Worker entry at dist/server/index.js using the tracked hosting manifest. Apply the SQL in drizzle/0000_newsroom.sql through the Sites migration workflow. Production requires the DB and BUCKET bindings and Sites authenticated identity headers. Other hosting environments must replace this identity integration with a trusted authentication provider and strip client-supplied identity headers at ingress.

## Activate the newsroom

Open the owner activation link supplied separately while signed in to the private Site. Press **Activate newsroom**. The link works once and only its hash is stored in source. Keep the Site private until access and content are ready. A reader can find their Site account ID on Saved articles. The super admin assigns a role in Newsroom → Users. Contributors and journalists can draft and submit for review. Editors can publish. Administrators manage content and settings. Only the super admin grants roles.

## Publish

Open Newsroom → Write. Add a headline, category, source and body. Separate paragraphs with blank lines. Use the formatting toolbar for headings, quotations and emphasis. Preview a draft before saving. Upload credited photos in Media and copy the returned path into the image field. Use a YouTube embed URL or an uploaded MP4 path for video. Dates use UTC. Scheduled articles enter every public result, feed and sitemap at their release time through server-side date filtering. Changing a published story to archived removes it from public retrieval. Revisions retain previous content.

Settings controls the masthead, logo, accent, slogan, live title and ticker. Advertising accepts a sponsor name, HTTPS link and ads.txt content. Pages lets the publisher review and edit policy templates. Subscriber collection is enabled. Outbound newsletter delivery requires a separately configured email service.

## Automation API

Configure AUTOMATION_API_KEY as a server-side runtime secret. Send it as an Authorization Bearer token from n8n or your source importer. Private Sites additionally require authorized platform service access. Imports always enter the editorial queue as drafts. Use licensed source material.

| Method | Endpoint | Action |
| --- | --- | --- |
| GET | /api/v1/articles | Published articles |
| GET | /api/v1/categories or /api/v1/countries | Available navigation values |
| POST | /api/v1/articles/check-duplicate | Check a title or slug |
| POST | /api/v1/articles | Create a draft |
| PATCH | /api/v1/articles/{slug} | Update owned draft fields |
| POST | /api/v1/media | Multipart file, caption and credit |

Article JSON requires title, category and body (paragraph array or blank-line separated text). Supply slug, deck, author, region, country, image, source and url when available. A duplicate slug returns HTTP 409. Invalid fields return 400 and unauthorized writes return 403. Browser dashboard writes require a matching Origin. Machine access uses the configured bearer token. The API rate limit is 60 write requests per minute per client. Review publication history in Audit and Revisions.

Public outputs include /rss.xml, /section/{category}/rss.xml, /sitemap.xml, /news-sitemap.xml, /image-sitemap.xml and /robots.txt. Search uses the D1 full-text index. Categories and countries without reporting have explicit empty states. Source links accompany individual stories. The bundled media credits are in media/credits.json.
