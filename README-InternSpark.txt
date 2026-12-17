InternSpark | Website handover
19 December 2026

This production package contains all 73 HTML routes, shared CSS, scripts, local fonts, icons and images. It uses the existing Internship and Assessment APIs. It does not include or replace the Cloudflare Worker, Razorpay account or Google Apps Script projects.

Upload to your existing GitHub website
1. Extract this archive. Save a backup of the current published commit.
2. Copy the contents beside the existing index.html. Keep the folders together. Merge existing folders and overwrite matching files. Keep other repository files and assets in place.
3. Commit the update in a branch for review. Publish through your existing GitHub and Cloudflare setup when ready. No npm install or build command is needed.
4. If you publish the HTML on GitHub Pages, retain CNAME and .nojekyll. The supplied .htaccess is the existing Apache rule set and can be omitted on other hosts.
5. If the old styling remains visible, refresh the HTML and spark/ files in your hosting cache.

Preview
Open index.html for a direct look. For accurate routing you can serve this folder over HTTP. On Windows with Python installed, use py -m http.server 8080 and visit http://localhost:8080/. The separate private design preview contains no live checkout. The files in this archive have production endpoints. Use no real student details or payments during local review.

Updates
- Update the batch date in internship.html at id="batch". Keep the datetime value in YYYY-MM-DD format as well as the displayed date. Once the listed date passes in India, visitors see a link to ask about the next intake.
- Global layout, navigation and animation styles are in spark/site.css. Form and task styles are in spark/pages.css. Common search, menu and help interactions are in spark/site.js.
- The black and yellow header mark is img/logo1.webp. The white version is used on the footer, where spark/alfido.webp identifies the parent brand.
- The current Privacy Policy text matches the GitHub revision dated 16 December 2026. The application and certificate sections continue to distinguish registration from confirmed project completion.
- The 20 standalone practice quizzes use local session state. The official assessment and paid certificate flow use certificate.internspark.in. Keep the production origin and server-managed prices in place.
- The Google Apps Script registration and submission endpoints use opaque cross-origin responses. The site therefore asks the student to confirm receipt before retrying.

Before a public release
Check the live domain for allowed API origins, the correct fee and duration options, registration receipt, admin access and PDF delivery using authorized test records. Verify payment recovery using a known existing paid record. No real application, document issue or transaction was performed in the design review.

Source snapshot
https://github.com/bhanu-pratap-biswas/Om_Ganapati_Padma_Kubera/tree/cc5bafea77e936fa3e97db3f3738e6c4409386bb
Includes the earlier InternSpark fixes for the local libraries, forms, quizzes and PDF tools, with a new design and the current privacy policy. Third-party notices are in spark/ and spark/vendor/.
