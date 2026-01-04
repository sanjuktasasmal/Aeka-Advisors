# Creative Showcase
Creative Showcase is a full-stack-inspired web application (React frontend + browser storage) that allows artists to upload, manage, and showcase their digital artwork or memories. The app is fully responsive and provides both private dashboards for users and public pages to view artist portfolios.
## Features
**1.Landing Page**

- Displays a random selection of all uploaded images in a masonry/mosaic layout.

- Provides Login and SignUp buttons for new and returning users.

**2.SignUp Page**

- Allows new users to register using a username and password.

- Stores user information securely in browser storage (localStorage).

**3.Login Page**

- Enables secure authentication for returning users.

- Verifies credentials against browser storage data.

**4.Dashboard Page**

- Accessible only after login.

- Users can upload images and view a list of their previously uploaded artwork.

- Provides a simple, clean mosaic display of uploaded images.

## Technologies Used
- Frontend: React.js

- Styling: CSS 

- Data Storage: Browser Storage (localStorage)

## How It Works
- Users sign up and their info is saved in browser storage.

- After login, users can upload images, which are also stored locally.

- The landing page shows a random selection of all uploaded images.

- Each user has a private dashboard and a public profile page accessible to others.

- No backend or database is required — all data persists using localStorage, making it easy to run in any browser.