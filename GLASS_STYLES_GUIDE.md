# 🪟 iOS Liquid Glass Styles Guide

## Overview
This guide provides a complete reference for using the iOS-inspired liquid glass (glassmorphism) utility classes available throughout the Jot application.

---

## 🎨 Glass Components

### `.glass-card`
**Primary glass effect for cards and containers**

```tsx
<div className="glass-card p-6">
  Your content here
</div>
```

**Features:**
- Medium blur with backdrop saturation
- Hover effect (lifts and brightens)
- Perfect for: Note cards, content boxes, feature highlights

---

### `.glass-panel`
**Stronger glass effect for main containers**

```tsx
<div className="glass-panel p-8">
  Main content area
</div>
```

**Features:**
- Strong blur effect
- Higher saturation (200%)
- Perfect for: Main sections, form containers, modal content

---

### `.glass-button`
**Interactive glass button**

```tsx
<button className="glass-button px-6 py-3">
  Click me
</button>
```

**Features:**
- Subtle blur for better text readability
- Scale and brightness on hover
- Active state animation
- Perfect for: Call-to-action buttons, interactive elements

---

### `.glass-input`
**Form input with glass effect**

```tsx
<input className="glass-input px-4 py-2" type="text" />
```

**Features:**
- Focus state with blue ring
- Smooth transitions
- Perfect for: Text inputs, search bars, form fields

---

### `.glass-modal`
**For overlays and dialogs**

```tsx
<div className="glass-modal p-10">
  Modal content
</div>
```

**Features:**
- Maximum blur and shadow
- Extra-large border radius
- Perfect for: Modals, dialogs, popups

---

### `.glass-nav`
**For navigation bars and headers**

```tsx
<nav className="glass-nav">
  Navigation items
</nav>
```

**Features:**
- Bottom border only
- Strong blur to overlay content
- Perfect for: Top navbar, sticky headers

---

### `.glass-sidebar`
**For side navigation panels**

```tsx
<aside className="glass-sidebar">
  Sidebar content
</aside>
```

**Features:**
- Right border only
- Medium shadow depth
- Perfect for: Side navigation, drawer menus

---

## 🎭 Glass Elevation Levels

Create depth with different shadow levels:

```tsx
<div className="glass-card glass-elevated-1">Subtle depth</div>
<div className="glass-card glass-elevated-2">Medium depth</div>
<div className="glass-card glass-elevated-3">High depth</div>
<div className="glass-card glass-elevated-4">Maximum depth</div>
```

---

## 🔲 Border Variants

```tsx
<div className="glass-card glass-border-light">Light border</div>
<div className="glass-card glass-border-medium">Medium border</div>
<div className="glass-card glass-border-strong">Strong border</div>
```

---

## 📐 iOS-Style Border Radius

```tsx
<div className="radius-xs">8px radius</div>
<div className="radius-sm">12px radius</div>
<div className="radius-md">16px radius</div>
<div className="radius-lg">20px radius</div>
<div className="radius-xl">24px radius</div>
<div className="radius-2xl">32px radius</div>
```

---

## 🌫️ Blur Utilities

Apply backdrop blur without full glass effect:

```tsx
<div className="blur-subtle">8px blur</div>
<div className="blur-medium">16px blur</div>
<div className="blur-strong">24px blur</div>
```

---

## ✨ Special Effects

### Glass Shimmer
Adds a shimmer effect on hover:

```tsx
<div className="glass-card glass-shimmer">
  Shimmer on hover
</div>
```

### Glass Overlay
For frosted overlay backgrounds:

```tsx
<div className="glass-overlay fixed inset-0">
  Overlay content
</div>
```

---

## 🎬 Animations

### Fade In Animation
```tsx
<div className="animate-fade-in-glass">
  Fades in smoothly
</div>
```

### Scale In Animation
```tsx
<div className="animate-scale-in-glass">
  Scales in (great for modals)
</div>
```

### Pulse Animation
```tsx
<div className="animate-pulse-glass">
  Pulses continuously
</div>
```

### Shimmer Animation (Loading)
```tsx
<div className="animate-shimmer-glass h-20">
  Loading shimmer effect
</div>
```

---

## 🎨 CSS Custom Properties

You can also use these CSS variables directly in your styles:

### Colors & Backgrounds
```css
var(--glass-bg)              /* Glass background */
var(--glass-bg-hover)        /* Glass background on hover */
var(--glass-border)          /* Glass border color */
var(--glass-shadow)          /* Glass shadow color */
```

### Blur Levels
```css
var(--glass-blur-subtle)     /* 8px */
var(--glass-blur)            /* 16px */
var(--glass-blur-strong)     /* 24px */
```

### Shadows
```css
var(--shadow-glass-sm)       /* Small shadow */
var(--shadow-glass-md)       /* Medium shadow */
var(--shadow-glass-lg)       /* Large shadow */
var(--shadow-glass-xl)       /* Extra large shadow */
```

### Border Radius
```css
var(--radius-xs)             /* 8px */
var(--radius-sm)             /* 12px */
var(--radius-md)             /* 16px */
var(--radius-lg)             /* 20px */
var(--radius-xl)             /* 24px */
var(--radius-2xl)            /* 32px */
```

### Transitions
```css
var(--transition-smooth)     /* Smooth easing */
var(--transition-bounce)     /* Bounce easing */
```

---

## 💡 Usage Examples

### Glass Card with Multiple Effects
```tsx
<div className="glass-card glass-elevated-3 glass-shimmer animate-fade-in-glass">
  <h3>Beautiful Glass Card</h3>
  <p>With multiple effects combined</p>
</div>
```

### Glass Button with Custom Styling
```tsx
<button className="glass-button px-8 py-4 radius-xl">
  Get Started
</button>
```

### Glass Modal Container
```tsx
<div className="glass-overlay fixed inset-0 flex items-center justify-center">
  <div className="glass-modal animate-scale-in-glass max-w-lg w-full p-8">
    <h2>Modal Title</h2>
    <p>Modal content here</p>
  </div>
</div>
```

### Glass Navigation Bar
```tsx
<nav className="glass-nav px-6 py-4">
  <div className="flex items-center justify-between">
    <h1>Logo</h1>
    <div className="flex gap-4">
      <button className="glass-button px-4 py-2">Sign In</button>
    </div>
  </div>
</nav>
```

### Glass Form
```tsx
<form className="glass-panel p-8 space-y-4">
  <input 
    className="glass-input w-full px-4 py-3" 
    type="email" 
    placeholder="Email"
  />
  <input 
    className="glass-input w-full px-4 py-3" 
    type="password" 
    placeholder="Password"
  />
  <button className="glass-button w-full py-3">
    Submit
  </button>
</form>
```

---

## 🌓 Dark Mode

All glass effects automatically adapt to dark mode! The styles use CSS custom properties that change based on the color scheme preference.

**Light Mode:**
- Brighter, more transparent glass
- Light borders and shadows

**Dark Mode:**
- Darker, more subtle glass
- Stronger shadows for depth

---

## 🎯 Best Practices

1. **Layer Elements**: Use different elevation levels to create depth
2. **Combine Effects**: Mix glass classes with animations for rich interactions
3. **Background Matters**: Glass effects work best over gradients or images
4. **Accessibility**: Ensure text contrast is sufficient on glass backgrounds
5. **Performance**: Backdrop filters can be GPU-intensive, use wisely on mobile

---

## 🔧 Customization

### Adjusting Blur Intensity
Modify in `globals.css`:
```css
--glass-blur-subtle: 8px;   /* Increase for more blur */
--glass-blur: 16px;
--glass-blur-strong: 24px;
```

### Adjusting Transparency
```css
--glass-bg: rgba(255, 255, 255, 0.7);  /* Increase alpha for less transparency */
```

### Custom Shadow Depth
```css
--shadow-glass-md: 0 8px 32px 0 rgba(31, 38, 135, 0.15);  /* Adjust values */
```

---

## 📱 Browser Support

Glass effects are supported in:
- ✅ Chrome/Edge (v76+)
- ✅ Safari (v9+)
- ✅ Firefox (v103+)
- ⚠️ Older browsers will see solid backgrounds (graceful degradation)

---

## 🚀 Quick Start

1. **Import the styles** (already done in layout):
   - Styles are in `app/globals.css`

2. **Add a glass effect**:
   ```tsx
   <div className="glass-card p-6">Hello Glass!</div>
   ```

3. **Combine with Tailwind**:
   ```tsx
   <div className="glass-card p-6 hover:scale-105 transition-transform">
     Glass + Tailwind!
   </div>
   ```

---

## 📚 Resources

- **Inspiration**: iOS Control Center, macOS Big Sur
- **Design System**: Apple Human Interface Guidelines
- **Technology**: CSS backdrop-filter, glassmorphism

---

**Happy coding with glass! 🪟✨**

