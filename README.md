# Anushka Raj — Developer Portfolio

Personal developer portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for the **CodSoft Web Development Internship – Level 1, Task 1**.

## Profile Summary

- **Name:** Anushka Raj
- **Degree:** B.Tech – Computer Science and Engineering (Internet of Things)
- **Institution:** Noida Institute of Engineering and Technology, Greater Noida, India
- **Academic Period:** 2024–2028 (Third Year, Fifth Semester)
- **Email:** `56anushkaa@gmail.com`
- **GitHub:** https://github.com/anushkaaa196
- **LinkedIn:** https://www.linkedin.com/in/anushka-raj-02a37530a

## Key Features

- **Design System:** Midnight Navy (`#0B0D19`), Glass Obsidian (`#131627`), Secondary Surface (`#181C33`), Neon Cyber Cyan (`#00F0FF`), Hyper Violet (`#8B5CF6`), Spring Lime (`#39FF14`), and Electric Magenta (`#FF2A85`).
- **Atmosphere & Glassmorphism:** Ambient radial gradient orbs, subtle grid depth, `backdrop-filter: blur(12px)` surfaces, and cyan-to-violet glow-rim cards.
- **Sticky Glass Navigation:** Floating navbar with active section highlighting, `scroll-margin-top` offset for clean section anchoring, and a responsive mobile drawer.
- **Real Portrait & Resume Integration:** Displays `assets/profile.jpeg` with centered facial framing (`object-fit: cover`) and connects `assets/resume.pdf` directly to all **Download Resume** buttons (`Anushka_Raj_Resume.pdf`), verified via `HEAD` request when served over HTTP.
- **Asymmetric 6-Project Showcase:**
  1. **RepRight AI** — AI-Powered Exercise Form Analysis (`Python`, `OpenCV`, `YOLOv8`, `PyTorch`, `CustomTkinter`)
  2. **University Lost and Found Portal** (`HTML`, `CSS`, `JavaScript`, `MongoDB`, `MySQL`)
  3. **Smart Traffic Management System** (`ESP32`, `Ultrasonic Sensors`, `IR Sensors`, `Traffic-Light Indicators`; camera-based detection/analysis noted as planned extensions)
  4. **Smart Anti-Theft System** (`Arduino Uno`, `PIR Sensor`, `Buzzer`, `Push Button`; GSM and GPS noted as planned extensions)
  5. **Spotify Deck** (`Raspberry Pi 3B`, `VLC`, `Spotify Integration`)
  6. **Hand Gesture-Controlled Car** (`Arduino Uno`, `Arduino IDE`, `ADXL335 Three-Axis Accelerometer`; labeled *Research Manuscript in Preparation – Not Yet Published or Peer Reviewed*)
- **7 Skill Categories:** Programming, Web Development, Databases, AI and Computer Vision, Java Technologies, IoT and Embedded Systems, and Tools.
- **Accessible Contact Form:** Client-side validation with live field feedback and a prefilled `mailto:56anushkaa@gmail.com` draft action.

## Folder Structure

```text
WebDevlopment/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── profile.jpeg
    ├── resume.pdf
    └── projects/
        ├── repright-ai.png
        ├── lost-found.png
        ├── smart-traffic.png
        ├── smart-anti-theft.png
        ├── spotify-deck.png
        └── gesture-car.png
```

## Running Locally

Open `index.html` directly in a browser, or run a local static server from `D:\Antigravity IDE\WebDevlopment`:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500` in your browser (or use the VS Code **Live Server** extension).

## Deploying to GitHub Pages

1. Initialize Git (if not already initialized) and push to your repository:
   ```bash
   git init
   git add .
   git commit -m "Update portfolio with verified profile and resume"
   git branch -M main
   git remote add origin https://github.com/anushkaaa196/<repo-name>.git
   git push -u origin main
   ```
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch** → **`main`** → **`/ (root)`** → **Save**.
