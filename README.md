# Reader

> **AI assistance disclaimer:** This project was developed with AI assistance. 
> im sorry man :) i need to read some epub and pdf


A personal, browser-based EPUB, PDF, and saved-web-article reader. Built with plain HTML, CSS, and JavaScript, using EPUB.js, PDF.js, and JSZip from CDNs. There is no build step or backend.

**Live site:** https://peeratsss.github.io/epub/

## Contents

- [Features](#features)
- [Getting started](#getting-started)
- [Library and storage](#library-and-storage)
- [Reading EPUBs](#reading-epubs)
- [Reading PDFs](#reading-pdfs)
- [PDF annotation tools](#pdf-annotation-tools)
- [Reading Helper](#reading-helper)
- [Word lookup](#word-lookup)
- [Bookmarks, highlights, and notes](#bookmarks-highlights-and-notes)
- [Search and navigation](#search-and-navigation)
- [Reading statistics](#reading-statistics)
- [Web articles and HTML files](#web-articles-and-html-files)
- [Backup and restore](#backup-and-restore)
- [Keyboard and mouse controls](#keyboard-and-mouse-controls)
- [Privacy, compatibility, and limitations](#privacy-compatibility-and-limitations)
- [Run locally](#run-locally)
- [Deploy with GitHub Pages](#deploy-with-github-pages)
- [Project files](#project-files)

## Features

- Read **EPUB** books and **PDF** documents.
- Save books and imported articles in a local browser library.
- Keep reading positions, bookmarks, highlights, notes, PDF ink, settings, and reading statistics on the device.
- Import a webpage by URL, a saved HTML file, or a complete saved webpage folder.
- Customize reading appearance, including font, text size, line spacing, document theme, and app background.
- Search book text and filter the table of contents.
- Use a word-by-word Reading Helper and category-aware reference lookup.
- Annotate PDFs with a pen, erasers, lasso selection and transform, a separate lasso-cut mode, undo, and adjustable stroke smoothing.
- Export and restore a portable annotation backup.

## Android app (APK)

The Android app is a Capacitor wrapper around the same HTML, CSS, and JavaScript used by the GitHub Pages website. Reader features are shared; mobile-specific layout rules adapt the interface for touch screens. The Android project is generated during the GitHub Actions build, so there is no separate Android copy of the reader logic to maintain.

To build an installable debug APK, open the repository on GitHub, go to **Actions**, run **Build Android APK**, and download the `reader-debug-apk` artifact after the workflow completes. The APK is built from the current repository contents. It requires internet access for the external EPUB.js, PDF.js, JSZip, font, and online lookup resources currently loaded by the reader. Books and annotations remain in the app's local storage; uninstalling the app or clearing its data can erase them, so use annotation backups and keep original book files. The debug APK is for direct testing/sideloading; a Play Store release would need a separately signed release build.

## Getting started

1. Open the [live Reader](https://peeratsss.github.io/epub/).
2. Select **Add book** to import one or more EPUB or PDF files.
3. Select a book on the Library page to open it.
4. Use the controls in the top bar and the **Aa** settings panel while reading.

No account or sign-in is required by the reader itself.

## Library and storage

The Library is stored in the browser on the device where books are added.

- **Add book** imports EPUB and PDF files.
- Books can be opened from the Library after import.
- **Add URL** imports an article from a webpage address.
- **Add HTML File** imports a saved HTML page.
- **Add HTML Folder** imports a saved webpage together with its companion resource folder when the browser provides the folder contents.
- Drag and drop can also be used to add supported book files.
- **Statistics** opens the reading activity breakdown.
- **Backup** exports portable bookmarks, highlights, notes, and PDF ink annotations.
- **Restore** imports a previously exported annotation backup.

Book files are stored in IndexedDB. Small app data and reading information are stored in browser local storage. The reader does not upload your library to a server.

The library is browser-specific: another browser, browser profile, or device has a separate library. Clearing browser site data can delete locally stored books and reading data. Export backups regularly and keep the original EPUB/PDF files.

## Reading EPUBs

The EPUB reader includes:

- Book layout and page navigation.
- Table of contents panel, including a chapter search field.
- Reading progress indicator and slider.
- Font family selection, font size, and line spacing controls.
- Light, sepia, and dark document reading themes.
- A fixed US Letter-shaped reading sheet with margins around the EPUB reading area.
- Bookmarks, text highlights, and attached notes.
- Reading Helper and word lookup controls.
- In-book text search with **Ctrl + F**.

EPUB appearance depends partly on the structure and styling of the book itself. Some publisher layouts, embedded fonts, fixed-layout EPUBs, or unusual CSS may not respond to every reader setting.

## Reading PDFs

PDFs use PDF.js and support:

- Continuous scrolling through document pages.
- Zoom control in the **Aa** settings panel.
- **Ctrl + mouse wheel** over the PDF to zoom in and out. The zoom percentage and slider update together, and the zoom level is saved.
- Text selection where the PDF contains a usable text layer.
- Search within the PDF.
- PDF bookmarks and text highlights.
- Clickable PDF links.
- Detected printed page references that can link to corresponding PDF pages when recognized.
- Freehand ink annotations on top of PDF pages.

PDF zoom changes the rendered view; it does not modify the original PDF file.

Scanned PDFs that contain only page images may not have selectable or searchable text. This reader does not perform OCR.

## PDF annotation tools

Open a PDF, select **Aa**, find **PDF annotations**, and enable **Enable annotation tools**. Choose a tool from the **Tool** selector.

### Pen

- Draw freehand strokes over PDF pages.
- Choose black, red, blue, or green.
- Set pen width from 1 to 10 px.
- Set the **Pen stabilizer** from 0 to 10. Higher values smooth the stroke more; lower values follow the pointer more directly.
- The active stroke is previewed while drawing.

### Stroke eraser

Removes an entire stroke when you erase it. Use this when you want to delete a complete pen mark rather than rub out only part of it.

### Normal eraser

Removes portions of strokes where the eraser passes. Adjust **Eraser size** to change its working radius.

### Lasso select and transform

Choose **Lasso select + transform**, then draw a lasso around the strokes you want to select. A transform box appears around the selected ink.\n\n### Lasso cut\n\nChoose **Lasso cut (remove ink inside)** and draw a closed loop around the part of the drawing to remove. Ink inside the lasso is cut away; portions of strokes outside the loop remain as separate stroke segments. This can split a continuous stroke into multiple pieces. The operation is undoable with **Ctrl + Z**.

- Drag inside the box to move the selected strokes.
- Drag a corner handle to resize the selection.
- Press **Delete** to remove the selected strokes.
- Use **Ctrl + Z** to undo the last annotation action.

Annotation changes are saved automatically in the browser for the current book. They are stored separately from the PDF: they do **not** get embedded into or permanently alter the original PDF file. Use **Backup** to export them for safekeeping.

## Reading Helper

The **◎ Helper** button in the reader's top bar turns the Reading Helper on or off. Configure it in **Aa → Reading Helper**.

- The main word receives the selected emphasis.
- Choose **Underline** or **Highlight**.
- Set the number of neighboring words to include on the left independently from the number on the right (0–3 each).
- Customize underline color.
- In Highlight mode, customize both the highlight background and highlighted text color.
- Click an emphasized word to open word lookup.

The helper works with the text the reader can access. Complex page layouts and unusual text markup can affect word segmentation.

## Word lookup

The **⌕ Lookup** button independently enables or disables lookup from the reader.

- Select an emphasized word in Reading Helper to look it up.
- The lookup panel has an editable word/phrase field and a **Look up** button.
- Results are grouped by a detected topic/category.
- General terms use Wikipedia reference summaries.
- Medical and life-science terminology can use specialist dictionary/reference sources, including DictionaryAPI and medical reference search links.
- The panel displays source links when available.
- Results may be cached locally to make repeat lookups faster.

An internet connection is required for online reference lookups. The lookup feature is reference-based and is not an AI assistant or a substitute for professional medical advice.

## Bookmarks, highlights, and notes

- Use the star (**☆**) button to bookmark the current reading location.
- Select text to open the highlight toolbar.
- Choose a highlight color.
- Select **Note** to attach a written note to the selected text.
- Open **📝** to browse bookmarks and highlights.
- Select an item to return to its location.
- Export the bookmarks/highlights list as Markdown from the notes panel.

PDF text highlighting depends on the PDF's available text layer. Freehand PDF ink is managed separately in the PDF annotation tools.

## Search and navigation

- **Ctrl + F** opens in-book search.
- Search results can be selected to jump to matching text when the format and text layer support it.
- Use the table of contents button (**☰**) to browse chapters.
- Search within the table of contents to filter chapter entries.
- Use the previous/next page controls, keyboard arrows, or swipe gestures where supported.
- Use the progress slider at the bottom of the reader to move through the book.

## Reading statistics

The Library page displays a reading overview. The **Statistics** button opens a more detailed view.

Statistics include:

- Total reading time.
- Unique pages read.
- Reading time today.
- Pages read today.
- A seven-day activity breakdown.
- Reading time grouped by book.

Reading time is counted while the reader tab is visible and active. Pages are counted once per book rather than every time the same page is revisited. Statistics are stored locally in the browser and are not synced between devices.

## Web articles and HTML files

The Library can import articles in three ways:

1. **Add URL** — enter a webpage address. The reader fetches the page and converts its content into a readable article.
2. **Add HTML File** — choose a saved `.html` or `.htm` file.
3. **Add HTML Folder** — choose a complete saved webpage folder, such as a browser's **Webpage, Complete** download containing the HTML file and its companion resource directory.

When importing a saved folder, select the folder that contains the HTML document and its related assets. The importer uses available local image assets when it can match them to references in the HTML.

Webpage imports are best-effort conversions, not full browser reproductions. Some websites rely on scripts, login sessions, external stylesheets, dynamic content, lazy-loaded images, or resources that are unavailable after saving. Those elements may not be retained. A URL import may also fail if the website blocks cross-origin requests or requires authentication. For the most complete offline copy, use a browser's complete webpage save option and import the resulting folder.

Imported articles can be read from the same Library as EPUBs and PDFs. Where available, use the article's **PDF** export control to save a PDF copy.

## Backup and restore

Use **↓ Backup** in the Library to export a JSON file containing supported annotations for your books, including:

- Bookmarks.
- Text highlights and their notes.
- PDF freehand ink strokes.

The backup format is named `papertrail-annotations`. Use **↑ Restore** to import a compatible backup.

The backup is for annotations and reading marks; it is not a copy of your EPUB/PDF files or a complete export of the Library. Keep the original book files separately. Restore works best when the corresponding books are already present in the library and their identities match the backup.

## Keyboard and mouse controls

| Control | Action |
| --- | --- |
| **Ctrl + F** | Open in-book search |
| **Ctrl + Z** | Undo the last PDF ink annotation action while PDF annotation tools are enabled |
| **Delete** | Delete the current lasso-selected PDF ink |
| **B** | Switch to the PDF pen tool |
| **E** | Switch to the PDF eraser tool |
| **Ctrl + mouse wheel up** | Zoom in on a PDF |
| **Ctrl + mouse wheel down** | Zoom out on a PDF |
| **Arrow keys** | Turn pages where supported |
| **Mouse / touch swipe** | Navigate pages where supported |

The PDF eraser shortcut selects the normal eraser. Use the Tool selector in PDF settings to choose the stroke eraser or lasso tool.

## Privacy, compatibility, and limitations

- The reader is a static website. It has no reader account or application server.
- Your imported books and local reading data stay in the browser's local storage/IndexedDB; they are not uploaded by the reader.
- Online libraries (EPUB.js, PDF.js, JSZip), Google Fonts, and word-reference services are loaded from external services. Those services may receive normal network requests from your browser.
- Internet access is needed to load external libraries on first use and to use online word lookup or URL import.
- Local browser storage can be cleared by browser settings, privacy tools, or site-data cleanup.
- Browser storage limits vary. Very large libraries may exceed available storage.
- A different browser profile or device does not automatically share the library.
- PDF ink annotations are overlays stored separately; they are not written into the PDF itself.
- Search, selection, and text highlights require accessible text. Image-only/scanned PDF pages are not OCR-processed.
- HTML import cannot guarantee preservation of every webpage layout, script, font, image, or embedded resource.
- The app depends on modern browser features including IndexedDB, localStorage, File APIs, and PDF/EPUB rendering support.

## Run locally

The project has no build step. Download or clone the repository, then serve the files from a local web server.

For example, with Python installed:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

Opening `index.html` directly with a `file://` URL may work for some features, but a local server is recommended because browser security restrictions can affect file access and module/resource loading.

## Deploy with GitHub Pages

1. Create or use a GitHub repository.
2. Place `index.html`, `style.css`, `app.js`, and `README.md` in the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/(root)`, then save.
6. Wait for GitHub Pages to publish the site.

For this repository, the published site is:

https://peeratsss.github.io/epub/

There is no npm install, bundler, compilation, or build command.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | App structure, controls, external library loading, and app entry point |
| `style.css` | Layout, themes, reader appearance, dialogs, and responsive styling |
| `app.js` | Library management, EPUB/PDF reading, annotations, search, lookup, statistics, and import/export logic |
| `README.md` | Project documentation |

## Credits

- [EPUB.js](https://github.com/futurepress/epub.js) — EPUB rendering.
- [PDF.js](https://github.com/mozilla/pdf.js) — PDF rendering and text layers.
- [JSZip](https://stuk.github.io/jszip/) — ZIP archive handling used by EPUB support.
- [Wikipedia](https://www.wikipedia.org/) and other linked dictionary/reference services — word lookup content.

---

This is a personal reading project. Keep backups of important books and annotations; browser-local data is not a substitute for a separate backup.
