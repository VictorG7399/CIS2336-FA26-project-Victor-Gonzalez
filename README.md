# UH Sugar Land Student Center Website

## Project Description

This project is a simple website concept for a new student center at the University of Houston Sugar Land campus. Students can browse five FAQs and book one of five rooms for a selected date and time. The University of Houston is having us make demo/concept websites to take insperation from whenever the student center is done being built. 


## How Does It Work

The frontend is built with HTML, CSS, and JavaScript in `frontend/index.html`. JavaScript switches between the Home, FAQs, and booking sections, checks room availability, and submits reservation requests. The Node.js and Express backend in `backend/app.js` validates booking details and prevents overlapping reservations. The main challenge is coordinating availability and booking validation between the browser and server. Reservations are stored in memory, so they are cleared when the server restarts. Future improvements could include saving reservations in a database and adding campus hours or an administrative schedule.

## Running Demo Website

1. Open a terminal in the project folder.
2. Start the server

## How to Use

- Use the navigation buttons to view the home page, FAQs, or room booking form.
- To make a reservation, enter your name and `@cougarnet.uh.edu` email, choose a room, date, time, and group size, then submit the form.
- Room capacities are displayed in the dropdown: Room 101 (4), Room 102 (8), Room 103 (6), Room 104 (12), and Room 105 (10).
- The site checks availability and displays a confirmation or a message if the room is unavailable.
- Reservations are temporary and reset whenever the server stops.

## Project Structure

```text
frontend/
└── index.html   Website markup, styles, and browser-side JavaScript
backend/
└── app.js       Express server and room booking API
images/
└── IMG_7569.jpeg   Developer contact photo
package.json
README.md
```

## Usage of AI

AI was utilized to uniform the styling and try to make the fonts look as close as possible to the ones used by the Univerisity of Houston on their Official Websites. 
Prompt: "Change the fonts of any headers to match the ones used by the University of Houston" in index.html

AI was also utilized to smooth the edges of the boxes for a sleeker, modern look. 
Prompt: "Can you change the style on the website, ONLY to smoothen the information boxes" in index.html
This prompt also changed lines 21-146.
When I ran this prompt it also asked to install dependencies on this project and the AI added the folder "node_modules", and "package-lock.json".