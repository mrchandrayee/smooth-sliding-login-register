# Smooth Sliding Login / Register

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/smooth-sliding-login-register/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Responsive front-end recreation of the uploaded 15.13-second screen recording.

## What is visible in the video

- Heading: **Smooth sliding Login/Register**
- Dark navy background with purple glow at the upper-left and cyan glow at the lower-right.
- A rounded, dark two-column authentication card.
- Registration form with the heading **Create Account** and subtitle **Start your journey with us today**.
- Registration fields: **Full Name**, **Email Address**, **Password**; button **Sign Up**.
- Sliding gradient panel with the message **One of us?**, explanatory copy, and **Sign In** button.
- Alternate state: **Welcome Back** on the login form and **New Here?** on the opposite gradient panel.
- A lower screen overlay in the recording displays the HTML form markup.

## HTML visible in the recording

The following portion is transcribed from the readable code panel in the video (spacing normalized):

```html
<div class="pane">
  <h2>Create Account</h2>
  <p>Start your journey with us today</p>

  <div class="input-group">
    <input type="text" id="reg-name" placeholder=" " required>
    <label for="reg-name">Full Name</label>
  </div>
  <div class="input-group">
    <input type="email" id="reg-email" placeholder=" " required>
    <label for="reg-email">Email Address</label>
  </div>
  <div class="input-group">
    <input type="password" id="reg-pass" placeholder=" " required>
    <label for="reg-pass">Password</label>
  </div>

  <button class="btn-submit">Sign Up</button>
</div>
```

The recording does not expose all original CSS and JavaScript source. The remaining project implementation below is a complete working reconstruction, not a byte-for-byte copy of the hidden original source.

## Run

1. Extract this ZIP.
2. Open `index.html` in Chrome, Firefox, Safari or Edge.
3. Use **Sign Up** / **Sign In** on the gradient panel to slide between the two modes.
4. On narrow screens, use the inline switch links below the forms.

No packages, build tools, or server are required.

## Files

- `index.html` — login and registration form structure plus overlay panel
- `style.css` — gradient background, form styles, sliding animation, responsive layout
- `script.js` — mode switching and demo form submission feedback

## Backend note

This is a front-end demo. The forms validate required browser fields but do not create accounts or authenticate users. Connect the submit handlers to your own authentication API for production use.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
