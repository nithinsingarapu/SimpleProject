# 💙 Happy Anniversary Website - "Our Journey Together" 💙

A romantic, emotionally captivating anniversary webpage dedicated to your girlfriend, featuring floating hearts, sparkles, beautiful animations, and all your special memories together.

## ✨ Features

- **Sky Blue Theme** with soft pink accents and romantic gradients
- **Floating Blue Hearts** animation across the background
- **Sparkles Effect** creating a magical atmosphere
- **Personal Note Section** with handwritten-style fonts
- **Photo Gallery** with heart-shaped frames and polaroid effects
- **Interactive Timeline** showcasing your relationship milestones
- **Final Surprise Section** with ring animation and fireworks
- **Background Music Control** (ready for integration)
- **Confetti Animation** on page load
- **Fully Responsive** design for all devices

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 💝 Customization Guide

### 1. Personal Message
Edit the personal note section in `src/App.jsx`:
```jsx
<p className="personal-message">
  [Replace this with your own beautiful words about your journey together, 
  your feelings, and your love story.]
</p>
```

### 2. Timeline Events
Customize your relationship milestones in the timeline section:
```jsx
<div className="timeline-item">
  <div className="timeline-date">Your Date</div>
  <div className="timeline-content">
    <h3>Your Special Moment ✨</h3>
    <p>Your beautiful description</p>
    <div className="timeline-photo">
      <span>📷</span>
    </div>
  </div>
</div>
```

### 3. Photo Gallery
To add your own photos:
1. Place your images in the `public` folder
2. Replace the photo placeholders:
```jsx
<div className="photo-placeholder">
  <img src="/your-photo.jpg" alt="Beautiful memory" />
</div>
```

### 4. Background Music
To add background music:
1. Place your audio file in the `public` folder
2. Update the `toggleMusic` function in `src/App.jsx`:
```jsx
const toggleMusic = () => {
  const audio = new Audio('/your-song.mp3');
  if (isPlaying) {
    audio.pause();
  } else {
    audio.play();
  }
  setIsPlaying(!isPlaying);
};
```

### 5. Color Customization
To change colors, edit the CSS variables in `src/App.css`:
- Primary: `#87CEEB` (Sky Blue)
- Accent: `#FFB6C1` (Light Pink)  
- Text: `#4682B4` (Steel Blue)

## 💍 Sections Overview

1. **Opening Message** - "Happy Anniversary, My Love 💙"
2. **Personal Note** - Handwritten-style love letter
3. **Photo Gallery** - 6 heart-framed memory slots
4. **Timeline** - Horizontal scrolling relationship journey
5. **Final Surprise** - Special message with ring animation
6. **Footer** - "Made with all my love, forever yours - Nithin 💙"

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎨 Fonts Used

- **Pacifico** - For romantic headings
- **Quicksand** - For body text
- **Dancing Script** - For handwritten notes
- **Great Vibes** - For elegant signatures

## 💙 Made with Love

This website was crafted with infinite love and attention to detail. Every animation, every color, every word is designed to make her smile, cry happy tears, and feel the depth of your love.

**"Made with all my love, forever yours - Nithin 💙"**

---

*Remember: The most important part is not the code, but the love and memories you fill it with. Make it yours, make it special, make it unforgettable.* ✨💙
