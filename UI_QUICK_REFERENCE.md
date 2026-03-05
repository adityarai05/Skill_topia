# 🎯 SkillArena UI - Quick Reference Guide

## Color Palette at a Glance

```
🟣 COMPETITIONS     | Purple → Pink → Orange    | from-indigo-50 / border-purple-300
🟠 WORKSHOPS        | Orange → Yellow → Pink    | from-orange-50 / border-orange-300
🔴 CALENDAR/EVENTS  | Purple → Pink → Red       | from-purple-50 / border-red-300
```

---

## Common Tailwind Classes Used

### Gradients
```tsx
// Page Backgrounds
bg-gradient-to-br from-indigo-50 via-purple-50 to-orange-50
bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-50
bg-gradient-to-br from-purple-50 via-pink-50 to-red-50

// Hero Headers
bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500
bg-gradient-to-r from-purple-500 via-pink-500 to-red-500

// Buttons & Cards
bg-gradient-to-r from-purple-500 to-pink-500
bg-gradient-to-r from-orange-500 to-yellow-500
bg-gradient-to-br from-purple-200 to-pink-100
```

### Card Styling (Essential)
```tsx
rounded-3xl              // Large border radius
shadow-lg hover:shadow-2xl  // Elevated shadows
border-b-4 border-purple-300  // Soft brutalism depth
transition-all duration-300   // Smooth animations
overflow-hidden          // Crop images nicely
```

### Text Colors
```tsx
text-slate-800          // Primary headings (dark but not black)
text-slate-700          // Secondary text
text-slate-600          // Tertiary/muted text
text-white              // On colorful backgrounds
text-purple-700         // Widget accent color 1
text-orange-600         // Widget accent color 2
```

### Hover Effects
```tsx
// Lift effect
hover:shadow-2xl -translate-y-8  // Cards hover up 8px

// Scale effect
active:scale-95  // Press buttons down
hover:scale-105  // Enlarge on hover

// Image zoom
scale-105 transition-transform  // Image zoom from motion wrapper
```

### Responsive Classes
```tsx
// Grid layouts
grid-cols-1 md:grid-cols-2 lg:grid-cols-3  // Competitions

// Flex layouts
flex-col lg:flex-row gap-6  // Workshops

// Text sizes
text-xl md:text-2xl lg:text-3xl  // Headings
text-sm md:text-base            // Body
```

---

## Component Copy-Paste Templates

### Template 1: Game Card (Competition)

```tsx
<motion.div custom={i} initial="hidden" whileInView="visible" variants={cardVariants}>
  <motion.div className="group" variants={hoverVariants}>
    <div className="h-full bg-white rounded-3xl overflow-hidden shadow-lg 
      hover:shadow-2xl transition-shadow duration-300 border-b-4 border-purple-300 flex flex-col">
      
      {/* Image */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-purple-200 to-pink-100">
        <motion.img src={image} className="w-full h-full object-cover" 
          variants={imageVariants} />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1 rounded-full">
          <span className="text-sm font-black">{emoji}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <span className="inline-block rounded-full bg-gradient-to-r from-purple-100 
          to-pink-100 px-4 py-1.5 text-xs font-bold text-purple-700 uppercase tracking-wide">
          {type}
        </span>
        <h3 className="text-2xl font-black text-slate-800 mb-2">{title}</h3>
        <p className="text-sm text-slate-600 mb-4">{description}</p>
        
        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
          {/* Info items */}
        </div>
        
        {/* Buttons */}
        <div className="flex gap-3 mt-auto">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link className="block text-center px-4 py-2 rounded-2xl border-2 
              border-purple-300 text-purple-700 font-bold">Details</Link>
          </motion.div>
        </div>
      </div>
    </div>
  </motion.div>
</motion.div>
```

### Template 2: Feature Card (Workshop)

```tsx
<motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}>
  <div className="bg-white rounded-3xl overflow-hidden shadow-xl 
    hover:shadow-2xl transition-shadow border-b-4 border-orange-300">
    
    <div className="flex flex-col lg:flex-row gap-6 p-8">
      {/* Image - Left 1/3 */}
      <motion.div whileHover={{ scale: 1.05 }} className="w-full lg:w-1/3 flex-shrink-0">
        <div className="relative h-56 lg:h-80 rounded-2xl overflow-hidden 
          bg-gradient-to-br from-orange-100 to-yellow-100 shadow-lg">
          <img src={image} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute top-4 right-4 text-4xl bg-white/95 backdrop-blur p-3 rounded-2xl">
            {emoji}
          </div>
        </div>
      </motion.div>

      {/* Content - Right 2/3 */}
      <div className="flex-1">
        <h2 className="text-4xl font-black text-orange-600 mb-2">{title}</h2>
        <p className="text-slate-600 font-semibold mb-6">{meta}</p>
        
        {/* Sticky Note */}
        <motion.div className="bg-gradient-to-br from-yellow-100 to-orange-100 
          rounded-2xl border-2 border-dashed border-orange-300 p-5 mb-6 relative">
          <div className="absolute -top-3 -right-3 w-8 h-8 bg-orange-200 
            rounded-full opacity-50"></div>
          <p className="text-sm text-slate-700">
            <strong className="text-orange-700">✨ Overview:</strong> {description}
          </p>
        </motion.div>
        
        {/* Batches */}
        <div className="space-y-3 mb-6">
          {/* Batch cards */}
        </div>
        
        {/* Button */}
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-yellow-500 
          text-white font-bold rounded-2xl shadow-lg border-b-4 border-orange-700">
          View Details
        </motion.button>
      </div>
    </div>
  </div>
</motion.div>
```

### Template 3: Event Card (Timeline)

```tsx
<motion.div custom={i} initial="hidden" whileInView="visible" variants={cardVariants}>
  <motion.div className="flex gap-6 ml-2" variants={hoverVariants}>
    {/* Date Block - Quest Marker */}
    <div className="flex-shrink-0 w-40">
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white 
        rounded-2xl p-4 text-center font-black shadow-lg hover:shadow-xl transition-shadow relative">
        <div className="absolute -right-11 top-1/2 -translate-y-1/2 w-8 h-8 bg-white 
          border-4 border-gradient rounded-full shadow-md ring-4 ring-purple-200" />
        <div className="text-3xl mb-1">🎯</div>
        <div className="text-4xl leading-none mb-1">{day}</div>
        <div className="text-sm tracking-widest font-bold">{month}</div>
      </div>
    </div>

    {/* Event Details Card */}
    <div className="flex-1 bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl 
      transition-shadow border-l-4 border-l-purple-500 border-b-4 border-b-gray-200">
      <h3 className="text-2xl font-black text-slate-800 mb-2">{title}</h3>
      
      {/* Info */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-slate-700">
          <MapPin className="h-4 w-4 text-red-500" />
          <span className="font-semibold">{venue}, {city}</span>
        </div>
      </div>
      
      {/* Register Button */}
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Link className="block text-center px-6 py-3 rounded-2xl font-bold 
          text-white bg-gradient-to-r from-purple-500 to-pink-500 
          border-b-4 border-purple-700 shadow-lg mt-4">
          Register
        </Link>
      </motion.div>
    </div>
  </motion.div>
</motion.div>
```

---

## Animation Patterns

### Stagger Animation (Grid Items)
```tsx
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 }
  })
};

{items.map((item, i) => (
  <motion.div key={item.id} custom={i} initial="hidden" whileInView="visible"
    viewport={{ once: true }} variants={cardVariants}>
    {/* Item */}
  </motion.div>
))}
```

### Hover Lift
```tsx
const hoverVariants = {
  hover: {
    y: -8,
    transition: { duration: 0.3, ease: "easeOut" }
  }
};

<motion.div whileHover="hover" variants={hoverVariants}>
```

### Image Zoom (Group Hover)
```tsx
const imageVariants = {
  hover: {
    scale: 1.08,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

<motion.div whileHover="hover">
  <motion.img variants={imageVariants} />
</motion.div>
```

### Button Press Effect
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>
```

---

## Badge Variations

### Pill Badge - Purple
```tsx
<span className="inline-block rounded-full bg-gradient-to-r from-purple-100 
  to-pink-100 px-4 py-1.5 text-xs font-bold text-purple-700 uppercase tracking-wide">
  Spell Bee
</span>
```

### Pill Badge - Orange
```tsx
<span className="inline-block rounded-full bg-gradient-to-r from-orange-100 
  to-yellow-100 px-4 py-1.5 text-xs font-bold text-orange-700 uppercase tracking-wide">
  Workshop
</span>
```

---

## Background Header Template

```tsx
<section className="relative overflow-hidden bg-gradient-to-r 
  from-indigo-500 via-purple-500 to-pink-500 py-20 md:py-28">
  
  {/* Animated Background Pattern */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-0 left-10 w-72 h-72 bg-white rounded-full 
      mix-blend-screen animate-pulse"></div>
    <div className="absolute bottom-0 right-10 w-96 h-96 bg-white rounded-full 
      mix-blend-screen animate-pulse" style={{ animationDelay: "1s" }}></div>
  </div>
  
  {/* Content */}
  <div className="container relative z-10 text-center">
    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
        🎯 Section Title
      </h1>
      <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto">
        Subtitle or description text
      </p>
    </motion.div>
  </div>
</section>
```

---

## Progress Bar Template

```tsx
<div className="mb-6">
  <div className="flex items-center justify-between mb-2">
    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Progress</span>
    <span className="text-sm font-black text-purple-600">
      {current}/{total}
    </span>
  </div>
  <div className="h-3 rounded-full bg-gradient-to-r from-purple-200 to-pink-200 overflow-hidden">
    <motion.div
      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
      initial={{ width: 0 }}
      whileInView={{ width: `${(current / total) * 100}%` }}
      transition={{ delay: 0.2, duration: 1 }}
    />
  </div>
</div>
```

---

## Sticky Note Template

```tsx
<motion.div className="bg-gradient-to-br from-yellow-100 to-orange-100 
  rounded-2xl border-2 border-dashed border-orange-300 p-5 relative">
  
  {/* Tape effect */}
  <div className="absolute -top-3 -right-3 w-8 h-8 bg-orange-200 
    rounded-full opacity-50"></div>
  
  <p className="text-sm text-slate-700 leading-relaxed">
    <strong className="text-orange-700">✨ Title:</strong> Content text
  </p>
</motion.div>
```

---

## Timeline Central Line

```tsx
<div className="absolute left-20 top-0 bottom-0 w-1 bg-gradient-to-b 
  from-purple-300 via-pink-300 to-orange-300 rounded-full" />
```

---

## Common Utility Classes Summary

| Purpose | Class |
|---------|-------|
| Large Border Radius | `rounded-3xl` |
| Depth Shadow | `shadow-lg hover:shadow-2xl` |
| Soft Brutalism | `border-b-4 border-purple-300` |
| Text Emphasis | `font-black` |
| Hover Lift | `-translate-y-8` |
| Button Press | `active:scale-95` |
| Image Zoom | `group:hover:scale-105` |
| Gradient Fill | `bg-gradient-to-r` |
| Responsive Text | `text-sm md:text-base lg:text-lg` |
| Grid 3-Column | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` |

---

## Icons & Emojis Used

```
🎯 Competition / Achievement
🐝 Spell Bee
🔢 Math Quiz
🎨 Art & Drawing
🧪 Science Lab
✨ Workshop / Magic
✍️ Creative Writing
🎤 Public Speaking / Presentation
📚 Reading Comprehension
🧩 Logic Puzzles
📅 Calendar / Dates
📋 Steps / Process
🌟 Feature / Highlight
```

---

## Quick CSS Variables

Edit `src/index.css` for theme changes:

```css
:root {
  /* Primary colors */
  --primary: 260 72% 46%;        /* Purple */
  --accent: 15 90% 55%;          /* Orange */
  
  /* Secondary colors */
  --secondary: 174 100% 40%;     /* Teal */
  
  /* Extended palette */
  --gold: 48 100% 62%;
  --mint: 150 60% 65%;
  --coral: 0 100% 65%;
}
```

---

**Pro Tips:**
- ✅ Always use `rounded-3xl` for modern card look
- ✅ Always include `border-b-4` for depth effect
- ✅ Always animate with 300-400ms duration
- ✅ Always test responsive breakpoints
- ✅ Always use gradient backgrounds (never pure white)
- ✅ Always include hover shadows + transforms
- ✅ Always use `motion.div` for animations
- ✅ Always add emojis for visual interest
