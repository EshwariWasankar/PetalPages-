# PetalPages - Emotionally Responsive Diary App

## 🌸 Overview

PetalPages is a cozy, pixel-art inspired mobile diary app with emotional intelligence. The app detects your mood in real-time as you write and responds with an animated companion character (Anya), changing colors, and supportive messages.

## 🎨 Design System

### Color Palette
- **Petal Pink** (#FFB5C5) - Primary brand color
- **Sakura Pink** (#FFCCE0) - Template color
- **Warm Beige** (#F5E6D3) - Cozy template
- **Dreamy Blue** (#C5D8E8) - Cloud template
- **Gold** (#FFD700) - Accents and highlights
- **Cream** (#FFF8F0) - Background

### Mood Colors
- Happy: #FFE5B4 (warm yellow-beige)
- Sad: #B4D4FF (soft blue)
- Anxious: #E8C4FF (light purple)
- Nostalgic: #FFD4B8 (peachy)
- Frustrated: #FFB4B4 (soft red)
- Neutral: #E8E8E8 (light gray)

### Typography
- **Display/Headers**: Press Start 2P (pixel font)
- **Body**: Quicksand (cozy, rounded sans-serif)

### Visual Style
- Retro pixel aesthetic
- Bold black borders (3-4px)
- Box shadows for depth (4px_4px_0px offset)
- Window-style frames
- Pixel decorative elements (hearts, stars)
- Hover states with shadow/position transitions

## 📱 Screens

### 1. Welcome Screen (`/`)
**Purpose**: Home dashboard with quick actions and recent entries

**Features**:
- Mascot welcome greeting
- "New Entry" CTA button
- Recent 3-5 entry previews with mood indicators
- "Browse by Date" button
- Bottom navigation bar
- Decorative pixel elements

**Mood**: Cozy, welcoming, game-like

---

### 2. Recent Entries Screen (`/recent`)
**Purpose**: Browse all diary entries chronologically

**Features**:
- Scrollable list of all entries
- Each entry card shows:
  - Mood emoji
  - Date
  - Entry preview (truncated)
  - Colored left border matching mood
- Floating "+ New Entry" button
- Bottom navigation
- "Memory Box" header

**Mood**: Collectible, nostalgic

---

### 3. Date Search Screen (`/date-search`)
**Purpose**: Calendar-based entry navigation

**Features**:
- Pixel-style calendar grid
- Highlighted dates with entries
- Selected date entry display
- Empty state for dates without entries
- Cute "Time Travel" branding

**Mood**: Organized, cute, functional

---

### 4. Template Selection Screen (`/template-selection`)
**Purpose**: Choose writing template before creating entry

**Features**:
Five template options:
1. **Sakura Notes** 🌸 - Soft pink pastel
2. **Cozy Cafe** ☕ - Warm beige
3. **Cloud Journal** ☁️ - Dreamy blue
4. **Vintage Bloom** 📜 - Scrapbook aesthetic
5. **Default Mode** 🎨 - Emotionally responsive (changes with mood)

Each template card shows:
- Large emoji
- Template name
- Description
- Preview lines in template color

**Mood**: Choice-driven, aesthetic, Pinterest-worthy

---

### 5. Writing Screen (`/write`)
**Purpose**: Core diary writing experience

**Features**:
- Live mood detection based on text content
- Mood indicator badge (emoji + label)
- Autosave with indicator
- Background color changes (in default mode)
- Mascot companion in corner with emotion-matched messages
- Date display
- Lined notebook-style textarea
- Template info badge

**Emotional Keywords Detected**:
- Happy: happy, great, wonderful, amazing, joy, love, excited, best
- Sad: sad, down, upset, hurt, cry, depressed, lonely
- Anxious: anxious, worried, nervous, stress, overwhelm, scared, panic
- Nostalgic: miss, remember, used to, back then, nostalg, memories, past
- Frustrated: angry, frustrated, annoyed, irritated, mad, hate, ugh

**Mood**: Magical, responsive, safe

---

### 6. Entry View Screen (`/entry/:entryId`)
**Purpose**: Read past entries in their preserved emotional state

**Features**:
- Frozen mood indicator
- Created/edited timestamps
- Saved mood badge
- Read-only diary content with notebook lines
- Preserved mascot emotional state
- Edit button
- Background matches saved mood color

**Mood**: Memory preservation, nostalgia

---

### 7. Settings Screen (`/settings`)
**Purpose**: Customization and preferences

**Features**:
- Theme color selection (6 color options)
- Dark mode toggle
- Personalization options:
  - Default template
  - Mascot messages
  - Export entries
- App version and footer
- "Made with petals & pixels 🌸"

**Mood**: Customizable, organized

---

## 🎭 Mascot - Anya (The Emotional Companion)

### Character
- Pink-haired anime character (from attached image)
- Peeks from bottom of screen
- Expressive green eyes
- Acts as emotional support companion

### Emotional States
Each mood triggers different messages:
- **Happy**: "That's wonderful! Keep shining! ✨"
- **Sad**: "I'm here with you... 💙"
- **Anxious**: "Take a deep breath... You've got this 🌸"
- **Nostalgic**: "Beautiful memories to cherish... 🌙"
- **Frustrated**: "It's okay to feel this way... 💕"
- **Neutral**: "I'm listening... 🌷"

### Positions
- `bottom`: Centered with speech bubble above
- `corner`: Fixed in corner (writing screen)

### Sizes
- `small`: 64px (16)
- `medium`: 96px (24)
- `large`: 128px (32)

---

## 🎯 Component Library

### Core Components

#### `PixelBorder`
Retro pixel-style border with corner decorations
- Variants: default, window
- Black borders + box shadow

#### `MascotCompanion`
Emotional support character
- Props: emotion, message, position, size
- Speech bubble support

#### `BottomNav`
Persistent navigation bar
- Home, Recent, Settings
- Active state indicators

#### `DecoPixels`
Decorative pixel elements
- PixelHeart (pink gradient)
- PixelStar (gold)
- Floating decorations

#### `LoadingScreen`
Loading state with pixel heart animation

---

## 🛠️ Technical Stack

- **Framework**: React 18.3.1
- **Routing**: React Router 7.13.0
- **Styling**: Tailwind CSS 4.1.12
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion fork)
- **UI Components**: Radix UI primitives

---

## 📝 Data Structure (Mock)

```typescript
interface DiaryEntry {
  id: number;
  created: string;
  edited: string | null;
  mood: 'happy' | 'sad' | 'anxious' | 'nostalgic' | 'frustrated' | 'neutral';
  emoji: string;
  color: string;
  content: string;
  template?: string;
}
```

---

## 🎨 Design Principles

1. **Cozy over Corporate** - Warm, personal, inviting
2. **Retro Nostalgia** - Pixel art, game aesthetics
3. **Emotional Safety** - Comforting, non-judgmental
4. **Screenshot-Worthy** - Pinterest-ready aesthetics
5. **Living Diary** - Responsive, animated, interactive
6. **Mobile-First** - Touch-friendly, thumb-zone optimized

---

## 🚀 Future Enhancements

- Cloud sync with Supabase
- Entry search functionality
- Custom mascot emotions
- Streak tracking
- Mood analytics/insights
- Theme builder
- Export to PDF
- Dark mode full implementation
- Audio journaling
- Photo attachments

---

## 🌸 Philosophy

PetalPages isn't just a diary app—it's a comforting emotional companion. By combining retro pixel aesthetics with modern emotional intelligence, it creates a safe, cozy space for self-reflection that feels alive and responsive to your feelings.

Every screen is designed to feel like opening a precious memory box, writing in a magical notebook, or playing a cozy RPG where the main quest is understanding yourself.

---

**Made with petals & pixels 🌸**
