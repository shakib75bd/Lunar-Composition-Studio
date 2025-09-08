<div align="center">

# 🌙 LUNAR Composition Studio

_Transform your lunar photography into stunning artistic compositions_

[![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

<br>

```
    ✨      🌙      ✨
       ⭐    LUNAR    ⭐
    ✨   Composition   ✨
       ⭐   Studio   ⭐
    ✨      🌙      ✨
```

_A cosmic journey through lunar artistry_

</div>

---

## 🚀 **Overview**

**LUNAR Composition Studio** is a cutting-edge web application that transforms your moon photography into breathtaking artistic compositions. Whether you're an astrophotographer, artist, or space enthusiast, create stunning visual narratives from your lunar captures.

### ✨ **Key Features**

🌌 **Three Composition Styles**

- **🪐 Orbital**: Circular arrangements mimicking celestial orbits
- **🔲 Matrix**: Grid layouts for systematic moon phase documentation
- **〰️ Panorama**: Linear strips showcasing lunar sequences

🎨 **Advanced Canvas Rendering**

- High-resolution output (up to 1200×1600px)
- Intelligent image cropping and positioning
- Professional typography with custom fonts

🖼️ **Smart Image Processing**

- Automatic square cropping for optimal moon display
- Multi-image upload and batch processing
- Real-time preview generation

📝 **Custom Text Overlays**

- Responsive typography scaling
- Space Mono and Libertinus Keyboard fonts
- Professional astronomical documentation style

---

## 🌟 **Live Demo**

<div align="center">

### 🪐 **Orbital Composition**

_Celestial dance of lunar phases_

```
     🌙
  🌙     🌙
🌙   ⭐   🌙
  🌙     🌙
     🌙
```

### 🔲 **Matrix Layout**

_Systematic lunar documentation_

```
🌙 🌙 🌙
🌙 🌙 🌙
🌙 🌙 🌙
```

### 〰️ **Panorama Strip**

_Linear lunar storytelling_

```
🌙 → 🌙 → 🌙 → 🌙 → 🌙
```

</div>

---

## 🛠️ **Tech Stack**

<div align="center">

|  **Frontend**  |    **Styling**    | **Development** |
| :------------: | :---------------: | :-------------: |
| Next.js 15.5.2 |   Tailwind CSS    |   TypeScript    |
|    React 18    | Custom Animations |     ESLint      |
|  HTML5 Canvas  |  Space Aesthetic  |   Hot Reload    |

</div>

### 🎨 **Design Philosophy**

- **🌌 Space Aesthetic**: Dark themes, cosmic gradients, stellar animations
- **✨ Smooth Animations**: Twinkling stars, floating particles, glow effects
- **🚀 Modern UI**: Glassmorphism, backdrop blur, responsive design
- **🌙 Typography**: Space Mono & Libertinus Keyboard fonts

---

## 🚀 **Quick Start**

### **Prerequisites**

```bash
Node.js 18+
pnpm (recommended)
```

### **Installation**

```bash
# Clone the cosmic repository
git clone https://github.com/yourusername/lunar-stack.git
cd lunar-stack

# Install dependencies with stellar speed
pnpm install

# Launch into development orbit
pnpm dev
```

### **Build for Production**

```bash
# Create production build
pnpm build

# Launch production server
pnpm start
```

---

## 📖 **Usage Guide**

### **1. 🚀 Upload Lunar Images**

- Drag & drop or click to browse
- **Pro Tip**: Crop images so 80% shows the moon for best results
- Supports JPG, PNG, and other image formats

### **2. ✨ Choose Composition Style**

- **Orbital**: Perfect for artistic moon phase displays
- **Matrix**: Ideal for scientific documentation
- **Panorama**: Great for time-lapse sequences

### **3. 📝 Add Text Overlays (Optional)**

- Title: Main heading (e.g., "LUNAR ECLIPSE")
- Subtitle: Additional info (e.g., "SEPT 8, 2025")
- Fonts automatically scale based on composition

### **4. 🎨 Generate & Download**

- Real-time preview updates as you make changes
- High-resolution PNG download
- Professional quality suitable for prints

---

## 🎨 **Features Deep Dive**

### **🌌 Advanced Canvas Rendering**

```typescript
// Intelligent image processing
const processImage = (img: HTMLImageElement) => {
  // Smart square cropping
  const side = Math.min(imgWidth, imgHeight);
  const left = (imgWidth - side) / 2;
  const top = (imgHeight - side) / 2;

  // Circular clipping for moon display
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, 2 * Math.PI);
  ctx.clip();
};
```

### **✨ Responsive Typography**

```typescript
// Dynamic font sizing based on composition
const getFontSize = (style: CompositionStyle, canvas: Canvas) => {
  return style === "circular"
    ? 48 // Fixed for large circular canvas
    : Math.min(canvas.width * 0.04, 36); // Responsive for others
};
```

### **🎭 Animation System**

```css
/* Twinkling stars */
@keyframes twinkle {
  0%,
  100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
}

/* Floating particles */
@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
  }
}
```

---

## 📁 **Project Structure**

```
lunar-stack/
├── 🚀 src/
│   ├── 🎨 app/
│   │   ├── 📄 page.tsx          # Main application component
│   │   ├── 🎭 layout.tsx        # Root layout with fonts
│   │   └── 🌌 globals.css       # Global styles & animations
│   └── 📚 components/           # Reusable components
├── 🌙 public/
│   ├── 🔤 Fonts/               # Local font files
│   │   ├── SpaceMono-*.ttf
│   │   └── LibertinusKeyboard-*.ttf
│   └── 🖼️ moon-icon.svg        # Custom moon favicon
├── ⚙️ package.json
├── 🎨 tailwind.config.js
└── 📖 README.md
```

---

## 🎯 **Customization**

### **🎨 Adding New Composition Styles**

```typescript
// Add new style to the composition types
type CompositionStyle = "circular" | "grid" | "panorama" | "constellation";

// Implement rendering logic
case "constellation":
  // Your custom arrangement logic
  const positions = calculateConstellationPositions(images.length);
  // ... render implementation
```

### **🌈 Custom Color Themes**

```css
/* Add to globals.css */
.theme-cosmic {
  --primary: #64ffda;
  --secondary: #bb86fc;
  --accent: #03dac6;
}

.theme-nebula {
  --primary: #ff6b9d;
  --secondary: #a78bfa;
  --accent: #fbbf24;
}
```

---

## 🤝 **Contributing**

We welcome contributions from fellow space enthusiasts!

### **Development Guidelines**

1. **🌌 Follow the Space Aesthetic**: Dark themes, cosmic elements
2. **✨ Maintain Smooth Animations**: 60fps target
3. **🚀 Optimize Performance**: Efficient canvas rendering
4. **📱 Ensure Responsiveness**: Mobile-first approach

### **How to Contribute**

```bash
# Fork and clone
git clone https://github.com/yourusername/lunar-stack.git

# Create feature branch
git checkout -b feature/cosmic-enhancement

# Make your stellar changes
# ... code, test, commit ...

# Push to your fork and create PR
git push origin feature/cosmic-enhancement
```

---

## 📄 **License**

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 **Acknowledgments**

- 🌙 **Lunar Photography Community** for inspiration
- 🎨 **Tailwind CSS** for the amazing utility framework
- ⚡ **Next.js Team** for the powerful React framework
- 🌌 **Space Enthusiasts** worldwide for their cosmic passion

---

## 📬 **Contact**

**Shakib Hossen Shanto**

<div align="center">

[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=About.me&logoColor=white)](https://your-portfolio.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/yourprofile)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:your.email@example.com)

</div>

---

<div align="center">

**🌙 Made with cosmic passion and stellar code 🌙**

```
    ⭐ ✨ 🌙 ✨ ⭐
    Keep exploring the cosmos!
    ⭐ ✨ 🌙 ✨ ⭐
```

_May your compositions be as beautiful as the night sky_ 🌌

</div>
