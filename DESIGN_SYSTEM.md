# PetalPages Design System

## 🌸 Visual Identity

**Core Aesthetic:** Cozy Pixel RPG Journal + Nostalgic Anime Comfort App + Dreamy Pinterest Aesthetic

### The Feeling
When you use PetalPages, it should feel like:
- Opening a magical cozy game on a retro handheld
- Writing in a living, breathing diary inside a pixel RPG
- Stepping into a warm, emotionally safe comfort space
- Browsing the coziest Pinterest board brought to life

---

## 🎨 Color Palette

### Primary Colors
```css
--petal-pink: #FFB5C5       /* Main brand color */
--petal-pink-light: #FFD1DC /* Lighter accent */
--petal-pink-dark: #FF9FB4  /* Darker accent */
--sakura-pink: #FFCCE0      /* Secondary pink */
--cream: #FFF8F0            /* Background base */
```

### Accent Colors
```css
--warm-beige: #F5E6D3       /* Cozy cafe vibes */
--dreamy-blue: #C5D8E8      /* Cloud journal */
--gold: #FFD700             /* Highlights & sparkles */
--black: #000000            /* Borders & text */
```

### Mood Colors (Emotional States)
```css
--mood-happy: #FFF8E7       /* Warm sunny yellow-beige */
--mood-sad: #E8F4FF         /* Soft comforting blue */
--mood-anxious: #F5EBFF     /* Gentle calming purple */
--mood-nostalgic: #FFE8D9   /* Peachy warm memories */
--mood-frustrated: #FFE5E5  /* Soft understanding pink-red */
--mood-neutral: #F5F5F5     /* Peaceful gray */
```

---

## 🎮 Pixel-Retro Identity

### Border System
- **Standard borders:** 3-4px solid black
- **Window borders:** 4px solid black
- **Card borders:** 3px solid black
- **Button borders:** 3-4px solid black

### Shadow System (Pixel-Perfect Offsets)
```css
/* Large elements (windows, main cards) */
shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]

/* Medium elements (buttons, cards) */
shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]

/* Small elements (badges, icons) */
shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]

/* Hover states (reduce shadow, move element) */
hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
hover:translate-x-[3px] hover:translate-y-[3px]
```

### Rounded Corners
- **Cards:** 0px (sharp pixel corners)
- **Buttons:** 0px or 8px (for special elements)
- **Mascot containers:** 12-16px (softer, more organic)
- **Floating action buttons:** 50% (circles)

---

## 📝 Typography

### Font Families
```css
/* Pixel/Retro Font (Headings, Window Titles) */
font-family: 'Press Start 2P', cursive;

/* Body Font (Readable, Cozy) */
font-family: 'Quicksand', sans-serif;
```

### Usage
- **Window titles:** Press Start 2P, 10-14px
- **App title:** Press Start 2P, 24-32px
- **Headings:** Quicksand Bold, 18-24px
- **Body text:** Quicksand Regular, 14-16px
- **Labels/captions:** Quicksand Medium, 12-14px

---

## 🎭 Mascot System

### Mascot Emotions
The mascot (Anya) changes expressions based on detected mood:

| Mood | Image | Message |
|------|-------|---------|
| **Happy** | `happy.png` | "That's wonderful! Keep shining! ✨" |
| **Sad** | `sad.png` | "I'm here with you... 💙" |
| **Anxious** | `anxious.png` | "Take a deep breath... You've got this 🌸" |
| **Nostalgic** | `nostalgic.png` | "Beautiful memories to cherish... 🌙" |
| **Frustrated** | `angry.png` | "It's okay to feel this way... 💕" |
| **Neutral** | `default.png` | "I'm listening... 🌷" |

### Mascot Sizes
```tsx
small: 'w-20 h-20'    // 80px
medium: 'w-28 h-28'   // 112px
large: 'w-36 h-36'    // 144px
xlarge: 'w-44 h-44'   // 176px
```

### Integration
- **Writing Screen:** Large size, bottom-right floating, shows live emotion
- **Welcome Screen:** XLarge size, centered, neutral/welcoming
- **Entry View:** Large size, preserved emotional state
- **Settings:** Large size, helpful guide

---

## 🪟 Window Components

### Standard Window Pattern
```tsx
<div className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white">
  {/* Title Bar */}
  <div className="bg-gradient-to-r from-[var(--petal-pink)] to-[var(--petal-pink-light)] border-b-4 border-black px-4 py-2">
    <span className="pixel-font text-xs">window_name.exe</span>
  </div>
  
  {/* Content */}
  <div className="p-6 bg-gradient-to-br from-white to-gray-50">
    {/* Your content */}
  </div>
</div>
```

### Window Controls
Three buttons in title bar:
1. Minimize (yellow background)
2. Maximize (blue background)
3. Close (red background)

Each: `w-4 h-4 bg-white border-2 border-black`

---

## ✨ Decorative Elements

### Floating Decorations
- **Hearts:** Soft pink, floating animation
- **Stars/Sparkles:** Gold, twinkling animation
- **Sakura Petals:** Pink, gentle falling animation
- **Pixel Grid:** Subtle background pattern

### Animations
```css
/* Gentle float (3-4s) */
float-animation

/* Twinkle/pulse (2.5-3s) */
twinkle, pulse-glow

/* Gentle bounce (2s) */
gentle-bounce
```

### Corner Decorations
- Pixel brackets in corners
- Ribbons for special badges
- Decorative pixel patterns

---

## 📱 Screen-Specific Design

### Welcome Screen
- Large mascot greeting
- Window-style recent entries container
- Prominent "New Entry" button with gradient
- Icon-based navigation in pixel frames

### Writing Screen
- Full-width writing area with notebook lines
- Floating mascot in corner with live emotion
- Window-style header with mood badge
- Paper texture background
- Left margin line (red, subtle)

### Template Selection
- Large preview cards with gradients
- Emoji with glow effect
- Recommended badge on default mode
- Preview notebook lines

### Entry View
- Frozen emotional state
- Preserved mascot snapshot
- Timestamp badges
- Read-only notebook paper

### Recent Entries
- Card-based layout
- Mood color accent bars (left border, 8-10px)
- Emoji with drop shadow
- Hover effects with shadow transition

### Date Search
- Calendar with highlighted entry dates
- Selected date has stronger styling
- Empty state with cute messaging
- Time travel theme

### Settings
- Mascot helper at top
- Window-style sections
- Color palette grid with selection state
- Toggle switches with pixel styling
- Menu items with icons and arrows

---

## 🎯 Interactive States

### Buttons
```css
/* Default */
shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]

/* Hover */
shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
translate-x-[3px] translate-y-[3px]

/* Active/Click */
shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
translate-x-[4px] translate-y-[4px]
```

### Cards
```css
/* Default */
shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]

/* Hover */
shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
translate-x-[3px] translate-y-[3px]
cursor-pointer
```

### Mood Transitions
```css
transition-all duration-700
/* Smooth background color changes */
/* Mascot expression changes */
```

---

## 🌟 Special Effects

### Paper Texture
```css
.paper-texture {
  background-image: noise pattern;
  opacity: 0.3;
}
```

### Notebook Lines
```css
.notebook-lines {
  background-image: repeating horizontal lines;
  background-size: 100% 32px;
  line-height: 32px;
}
```

### Pixel Grid Background
```css
.pixel-grid-bg {
  background-image: grid pattern;
  background-size: 20px 20px;
  opacity: 0.1-0.2;
}
```

### Glow Effects
- Mascot has subtle pink glow
- Selected elements have soft shadows
- Gold accents have slight shimmer

---

## 📐 Layout Principles

### Spacing Scale
```css
/* Tight */
gap-1, gap-2, p-2, p-3

/* Medium (most common) */
gap-3, gap-4, p-4, p-5

/* Comfortable */
gap-5, gap-6, p-6, p-8

/* Generous */
p-10, p-12 (for main containers)
```

### Container Widths
```css
/* Mobile-first (most screens) */
max-w-md mx-auto

/* Writing screen (wider) */
max-w-2xl, max-w-3xl

/* Full width for navigation */
w-full
```

### Z-Index Layers
```css
0: Background decorations
10: Content cards
20: Sticky headers, windows
30: Floating action buttons
50: Bottom navigation, modals
```

---

## 🎁 Component Library

### Core Components
- `<MascotCompanion />` - Emotional guide
- `<PixelWindow />` - RPG-style container
- `<FloatingDecorations />` - Ambient elements
- `<PixelGridBackground />` - Subtle texture
- `<BottomNav />` - Navigation bar

### Decorative Components
- `<SakuraPetal />` - Falling petals
- `<CornerRibbon />` - Special badges
- `<CuteBadge />` - Mood indicators
- `<PixelDivider />` - Section separators
- `<StatBar />` - RPG-style progress

### Interactive Components
- `<PixelButton />` - Primary actions
- `<PixelIconButton />` - Icon actions
- `<FloatingActionButton />` - FAB
- `<CozyMenuItem />` - Settings items
- `<PixelTooltip />` - Hover info

---

## 💝 Emotional Design Principles

1. **Everything Has Warmth**
   - Gradients over flat colors
   - Soft shadows and glows
   - Rounded comfort zones

2. **Nothing Feels Sterile**
   - Decorative elements everywhere
   - Personality in every screen
   - No empty white spaces

3. **Responsive to Emotion**
   - Mood colors change organically
   - Mascot expressions match feelings
   - Messages provide comfort

4. **Cozy Details Matter**
   - Paper textures
   - Notebook lines
   - Pixel corners
   - Tiny sparkles

5. **Screenshot-Worthy**
   - Every screen is Pinterest-ready
   - Balanced composition
   - Pleasant color harmony
   - Cute but not childish

---

## 🚀 Implementation Notes

### Performance
- Use CSS transforms for animations (GPU-accelerated)
- Lazy load decorative SVGs where possible
- Optimize mascot image sizes

### Accessibility
- Maintain 4.5:1 contrast for text
- Provide alt text for mascot states
- Keyboard navigation support
- Focus states for interactive elements

### Mobile-First
- All screens optimized for mobile
- Touch-friendly button sizes (min 44px)
- Proper spacing for thumbs
- Responsive grid layouts

---

## 📦 File Structure

```
src/
├── app/
│   ├── components/
│   │   ├── MascotCompanion.tsx        # Emotional guide
│   │   ├── PixelWindow.tsx            # RPG windows
│   │   ├── FloatingDecorations.tsx    # Ambient elements
│   │   ├── CozyDecorations.tsx        # Extra decorations
│   │   ├── PixelButton.tsx            # Button components
│   │   └── BottomNav.tsx              # Navigation
│   └── screens/
│       ├── WelcomeScreen.tsx          # Home dashboard
│       ├── WritingScreen.tsx          # Main diary experience
│       ├── TemplateSelectionScreen.tsx
│       ├── EntryViewScreen.tsx
│       ├── RecentEntriesScreen.tsx
│       ├── DateSearchScreen.tsx
│       ├── SettingsScreen.tsx
│       └── SplashScreen.tsx           # Loading screen
├── styles/
│   ├── theme.css                      # Color variables
│   ├── pixel-styles.css               # Pixel effects
│   └── fonts.css                      # Font imports
└── imports/
    ├── happy.png                      # Mascot expressions
    ├── sad.png
    ├── anxious.png
    ├── nostalgic.png
    ├── angry.png
    └── default.png
```

---

**Made with petals & pixels 🌸✨**
