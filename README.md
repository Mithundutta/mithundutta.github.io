# mithundutta.github.io

The personal website of Mithun Dutta. GitHub builds it automatically, so there is nothing to install.

## Change text

1. Open the `_data` folder and choose the file from the table below.
2. Select the pencil (**Edit this file**).
3. Change the words, then select **Commit changes** twice.
4. The site updates in one or two minutes. Reload the page to see it.

## Replace a photo

The easiest way is to keep the same file name.

1. Rename your new photo to the old name, for example `portrait.jpg`.
2. Open the folder where the old photo is. The main photo is in `assets`, the gallery is in `assets/photos`, maps are in `assets/maps`, and the project pictures are in `assets/cards`.
3. Select **Add file > Upload files**, drop the photo in and select **Commit changes**. It replaces the old one.

If the old photo still shows, press Ctrl+F5 (on a phone, open the site in a private tab).

## Add a photo to the gallery

1. Upload it to `assets/photos`. Use a short name without spaces, such as `gaibandha-visit.jpg`, and keep it under about 1 MB.
2. Open `_data/photos.yml` and add a line: `- {file: gaibandha-visit.jpg, group: field, title: Field visit, caption: "Meeting families in Gaibandha"}`
3. `group` decides the filter: `field`, `talks`, `met` or `meetings`.

To remove a photo, delete its line.

## Add a photo to a reference

1. Upload it to `assets/photos`, for example as `sonia.jpg`.
2. Open `_data/references.yml` and write the name between the quotes: `photo: "sonia.jpg"`

## Which file holds what

| What you want to change | File |
| --- | --- |
| Name, About me, headline numbers, email, links | `_data/profile.yml` |
| Education | `_data/education.yml` |
| Grants, amounts and awards | `_data/grants.yml` |
| Jobs and responsibilities | `_data/experience.yml` |
| Research projects and their pictures | `_data/projects.yml` (`pic` is the picture) |
| Publications | `_data/publications.yml` |
| Knowledge products | picture in `assets/knowledge`, then a line in `_data/knowledge.yml` |
| Technical capabilities and training | `_data/capabilities.yml` |
| References | `_data/references.yml` |
| Maps | picture in `assets/maps`, then a line in `_data/maps.yml` |
| Photos | picture in `assets/photos`, then a line in `_data/photos.yml` |
| MET Club and your contributions | `_data/metclub.yml` |
| Research interests | `_data/interests.yml` |
| CV | upload a new `assets/cv/Mithun_Dutta_CV.pdf` with the same name |
| Main photo | upload a new `assets/portrait.jpg` with the same name |
| Colours | the `:root` line in `assets/style.css` |

## Two rules for the `_data` files

- Keep the spaces at the start of each line as they are. To add an item, copy an existing one and change the words.
- If a text contains a colon followed by a space, put it in quotes: `title: "Heatwaves: The Silent Killer"`.

If something is typed wrongly, GitHub keeps the last working version online and shows a red cross next to the commit. Fix the line, or open the file's **History** to go back.

Font: Source Serif 4, SIL Open Font License.
