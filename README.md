#Guess the song - Harry Style edition 

** Theme ** A Harry Styles fan site with a song guessing game.

*Live site :  https://226m.github.io/berrocalbarboza-melissa-project/

** How to use it **:** Read each clue, pick the song from each dropdown, enter the year for the bonus question, then click Calculate to see your score and fan level.

#Requirement checklis

| ID | File | Where it is met |
|---|---|---|
| H1 | index.html, tool.html | Doctype, lang, meta charset, unique title, stylesheet link, header, nav, main, footer |
| H2 | index.html, tool.html | One h1 per page, h2 sections, p, strong, em, ol (albums), ul (How to Play) |
| H3 | index.html | time (album years), q (motto), abbr (TPWK) |
| H4 | index.html, tool.html | Nav links between the two pages, link to hstyles.co.uk |
| H5 | index.html | Two img with alt text, one inside figure with figcaption |
| H6 | index.html | audio with controls (media/intro.m4a) |
| H7 | tool.html | Three select fields and one input type="number", each with an id and a matching label, Calculate button, no form |
| H8 | screenshots/ | index-validator.png, tool-validator.png |
| C1 | css/styles.css | All styles in one external file, no style attributes |
| C2 | css/styles.css | Type (body), class (.question), descendant (nav a), pseudo classes (:hover, :focus) |
| C3 | css/styles.css | * { box-sizing: border-box; }, margin and padding throughout |
| C4 | css/styles.css | linear-gradient on body, border-radius on main, buttons and images |
| C5 | css/styles.css | rem font sizes, max-width on main, max-width: 100% on img |
| C6 | css/styles.css | nav uses display: flex, dark gray text on light colors |
| C7 | screenshots/ | css.png |
| J1 | js/script.js | const by default, let only for correctSongs and i, no var, camelCase names |
| J2 | js/script.js | Number(yearText), score = correctSongs * pointsPerSong + bonusPoints |
| J3 | js/script.js | if rejects an empty, negative or NaN year; conditions in getBonusPoints and getFanMessage |
| J4 | js/script.js | for loop builds a list item for each clue |
| J5 | js/script.js | getBonusPoints, getFanMessage, showError, clearPage, calculateScore |
| D1 | js/script.js | addEventListener("click") on #calculate-btn, getElementById |
| D2 | js/script.js | createElement, append and textContent build the results |
| D3 | js/script.js | Error shows in #error-message, classList adds .invalid to the year input |
| D4 | All files | No console errors during normal use |

## Image credit

- **babyharry.jpg:** Found on Pinterest, https://es.pinterest.com/pin/1105493039751122397/ (original photographer and license unknown)
- **harryphotoshoot.jpg:** Found on Pinterest, https://es.pinterest.com/pin/727894358537936008/ (original photographer and license unknown)
- **Note on images:** Harry Styles's music, name and likeness are not openly licensed, so I credited the pages where I found these photos and included links to them.
- **intro.m4a:** Recorded by me
- **Code help:** HTML, CSS and JavaScript with support from  Claude (Anthropic) and edited by me.

## Reflection

The hardest part of this project was testing every piece and catching the small details at the end. Things like a missing closing tag, a file name that didn't match, or folders that disappeared when I uploaded to GitHub kept breaking my site even when the code looked right. I fixed it by checking one thing at a time, running the validators after every change and opening the live site to make sure the images, styles and quiz all worked. The MDN test that helped me most was Forms and buttons, because it showed me how to connect each label to its field the right way.