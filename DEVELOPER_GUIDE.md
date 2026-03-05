# 🛠️ SkillArena UI - Developer Guide & Code Examples

## Quick Start for Developers

### Step 1: Import Required Libraries
```tsx
import { motion } from "framer-motion";
import { MapPin, Clock, Users, Calendar } from "lucide-react";
```

### Step 2: Use Animation Variants
```tsx
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 }
  })
};

const hoverVariants = {
  hover: {
    y: -8,
    transition: { duration: 0.3, ease: "easeOut" }
  }
};
```

### Step 3: Structure Page with Hero + Content
```tsx
<>
  {/* Hero Section */}
  <section className="relative overflow-hidden bg-gradient-to-r 
    from-[COLOR1]-500 via-[COLOR2]-500 to-[COLOR3]-500 py-20 md:py-28">
    {/* Animated blobs */}
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 left-10 w-72 h-72 bg-white rounded-full 
        mix-blend-screen animate-pulse"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-white rounded-full 
        mix-blend-screen animate-pulse" style={{ animationDelay: "1s" }}></div>
    </div>
    
    {/* Content */}
    <div className="container relative z-10 text-center">
      <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
        🎯 Page Title
      </h1>
      <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto">
        Subtitle or description
      </p>
    </div>
  </section>

  {/* Content Section */}
  <section className="relative min-h-screen bg-gradient-to-br 
    from-[COLOR1]-50 via-[COLOR2]-50 to-[COLOR3]-50 py-12 md:py-20">
    {/* Background pattern - OPTIONAL */}
    <div className="absolute inset-0 opacity-20 pointer-events-none">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dots" x="30" y="30" width="60" height="60" patternUnits="userSpaceOnUse">
            <circle cx="15" cy="15" r="2" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" className="text-[COLOR]-400" />
      </svg>
    </div>

    <div className="container relative z-10">
      {/* Cards Grid */}
    </div>
  </section>
</>
```

---

## Template 1: Media Card (Competitions Style)

Use this for: Grid-based items with top image + bottom content

```tsx
<motion.div 
  custom={i} 
  initial="hidden" 
  whileInView="visible" 
  whileHover="hover"
  viewport={{ once: true }} 
  variants={cardVariants}
>
  <motion.div className="group" variants={hoverVariants}>
    {/* Card Container */}
    <div className="h-full bg-white rounded-3xl overflow-hidden 
      shadow-lg hover:shadow-2xl transition-shadow duration-300 
      border-b-4 border-purple-300 flex flex-col">
      
      {/* Top Image Section (40% height) */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br 
        from-purple-200 to-pink-100">
        {/* Image with zoom on hover */}
        <motion.img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        
        {/* Top-right emoji badge */}
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1 rounded-full">
          <span className="text-sm font-black">🎯</span>
        </div>
      </div>

      {/* Bottom Content Section (60% height) */}
      <div className="p-5 md:p-6 flex flex-col flex-grow">
        
        {/* Badge */}
        <div className="mb-3">
          <span className="inline-block rounded-full bg-gradient-to-r 
            from-purple-100 to-pink-100 px-4 py-1.5 text-xs font-bold 
            text-purple-700 uppercase tracking-wide">
            Competition Type
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-2 line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-600 mb-4 line-clamp-2">
          {description}
        </p>

        {/* Info Grid - 2x2 */}
        <div className="grid grid-cols-2 gap-3 mb-5 text-xs md:text-sm">
          <div className="flex items-center gap-2 text-slate-700">
            <Users className="h-4 w-4 text-purple-500 flex-shrink-0" />
            <span className="font-semibold">Grade 3-5</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Clock className="h-4 w-4 text-orange-500 flex-shrink-0" />
            <span className="font-semibold">2 Hours</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700 col-span-2">
            <MapPin className="h-4 w-4 text-red-500 flex-shrink-0" />
            <span className="font-semibold">School Auditorium</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              Availability
            </span>
            <span className="text-sm font-black text-purple-600">
              25/30 seats
            </span>
          </div>
          <div className="h-3 rounded-full bg-gradient-to-r from-purple-200 to-pink-200 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: "83.33%" }}
              transition={{ delay: 0.2, duration: 1 }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-auto">
          <motion.div 
            className="flex-1" 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/details"
              className="w-full block text-center px-4 py-2 rounded-2xl border-2 
              border-purple-300 text-purple-700 font-bold hover:bg-purple-50 transition-colors"
            >
              Details
            </Link>
          </motion.div>
          <motion.div 
            className="flex-1" 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/register"
              className="w-full block text-center px-4 py-2 rounded-2xl 
              bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold 
              shadow-lg hover:shadow-xl transition-shadow border-b-4 border-purple-700"
            >
              Register
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  </motion.div>
</motion.div>
```

---

## Template 2: Feature Card (Workshops Style)

Use this for: Side-by-side layout with image + detailed content

```tsx
<motion.div 
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: idx * 0.15, duration: 0.6 }}
>
  <div className="bg-white rounded-3xl overflow-hidden shadow-xl 
    hover:shadow-2xl transition-shadow border-b-4 border-orange-300">
    
    {/* Main layout: flex row on desktop, column on mobile */}
    <div className="flex flex-col lg:flex-row gap-6 p-6 md:p-8">
      
      {/* LEFT: Image Section (1/3 width on desktop) */}
      <motion.div
        className="w-full lg:w-1/3 flex-shrink-0"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
      >
        <div className="relative h-56 lg:h-80 rounded-2xl overflow-hidden 
          bg-gradient-to-br from-orange-100 to-yellow-100 shadow-lg">
          
          {/* Image */}
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
          
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          
          {/* Emoji icon */}
          <div className="absolute top-4 right-4 text-4xl bg-white/95 backdrop-blur p-3 rounded-2xl">
            ✨
          </div>
        </div>
      </motion.div>

      {/* RIGHT: Content Section (2/3 width on desktop) */}
      <div className="flex-1">
        
        {/* Title and Meta */}
        <div className="mb-6">
          <h2 className="text-3xl md:text-4xl font-black text-orange-600 mb-2">
            {title}
          </h2>
          <p className="text-slate-600 font-semibold">
            Grades 3-6 • 2 Hours • Max 15 per batch
          </p>
        </div>

        {/* Overview - Sticky Note Style */}
        <motion.div
          className="bg-gradient-to-br from-yellow-100 to-orange-100 
          rounded-2xl border-2 border-dashed border-orange-300 p-4 md:p-5 
          relative mb-6"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Tape effect */}
          <div className="absolute -top-3 -right-3 w-8 h-8 bg-orange-200 
            rounded-full opacity-50"></div>
          
          <p className="text-sm md:text-base text-slate-700 leading-relaxed">
            <strong className="text-orange-700">✨ Overview:</strong> {description}
          </p>
        </motion.div>

        {/* Upcoming Batches */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-orange-500" />
            Upcoming <span className="text-orange-600">Batches</span>
          </h3>

          <div className="space-y-3">
            {batches.map((batch) => (
              <motion.div
                key={batch.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-orange-50 to-yellow-50 
                rounded-2xl border-2 border-orange-200 p-4"
              >
                {/* Batch Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-800 text-sm">Date</p>
                      <p className="text-sm text-slate-600">
                        {formatDate(batch.date)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-800 text-sm">Location</p>
                      <p className="text-sm text-slate-600">{batch.venue}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-800 text-sm">Availability</p>
                      <p className="text-sm text-slate-600">
                        <span className="font-bold text-orange-600">
                          {batch.available}
                        </span>
                        /{batch.total} seats
                      </p>
                    </div>
                  </div>
                </div>

                {/* Register Button */}
                <motion.div 
                  whileHover={{ scale: 1.05 }} 
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={`/register?batch=${batch.id}`}
                    className="block w-full text-center px-4 py-3 
                    bg-gradient-to-r from-orange-500 to-yellow-500 text-white 
                    font-bold rounded-2xl shadow-lg hover:shadow-xl transition-shadow 
                    border-b-4 border-orange-700"
                  >
                    Register Now
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Toggle Details Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => toggleDetails(id)}
          className="w-full sm:w-auto px-6 py-3 bg-white border-2 border-orange-300 
          rounded-2xl text-orange-700 font-bold hover:bg-orange-50 transition-colors 
          flex items-center justify-center gap-2"
        >
          {isExpanded ? (
            <>
              <ChevronUp className="h-5 w-5" />
              Hide Details
            </>
          ) : (
            <>
              <Eye className="h-5 w-5" />
              View Details
            </>
          )}
        </motion.button>
      </div>
    </div>

    {/* Expanded Details Section */}
    {isExpanded && (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.4 }}
        className="border-t-2 border-orange-200 p-6 md:p-8 bg-gradient-to-b from-white to-orange-50"
      >
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Steps */}
          <div>
            <h3 className="text-2xl font-black text-slate-800 mb-6">
              📋 Step-by-Step <span className="text-orange-600">Process</span>
            </h3>
            <div className="space-y-3">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 bg-gradient-to-r from-orange-100 
                  to-yellow-100 rounded-2xl p-4 border-2 border-orange-200"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center 
                    rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 
                    text-white font-bold text-lg">
                    {i + 1}
                  </div>
                  <span className="text-sm md:text-base text-slate-700 leading-relaxed pt-0.5">
                    {step}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="text-2xl font-black text-slate-800 mb-6">
              🎯 What Students <span className="text-orange-600">Will Gain</span>
            </h3>
            <div className="space-y-3">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="h-6 w-6 text-orange-500 shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base text-slate-700">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    )}
  </div>
</motion.div>
```

---

## Template 3: Event Card (Timeline Style)

Use this for: Timeline/vertical list with colored date markers

```tsx
<motion.div
  custom={i}
  initial="hidden"
  whileInView="visible"
  whileHover="hover"
  viewport={{ once: true }}
  variants={cardVariants}
>
  <motion.div className="flex gap-6 ml-2" variants={hoverVariants}>
    
    {/* LEFT: Date Block - Quest Marker */}
    <div className="flex-shrink-0 w-40">
      {/* Date box with gradient background */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 
        text-white rounded-2xl p-4 text-center font-black shadow-lg 
        hover:shadow-xl transition-shadow relative">
        
        {/* Timeline dot */}
        <div className="absolute -right-11 top-1/2 -translate-y-1/2 w-8 h-8 
          bg-white border-4 border-purple rounded-full shadow-md ring-4 ring-purple-200" />
        
        {/* Emoji Icon */}
        <div className="text-3xl mb-1">🎯</div>
        
        {/* Date Number */}
        <div className="text-4xl leading-none mb-1">15</div>
        
        {/* Month */}
        <div className="text-sm tracking-widest font-bold">MAR</div>
        
        {/* Event Type Badge */}
        <div className="text-[0.65rem] mt-2 opacity-90">COMPETITION</div>
      </div>
    </div>

    {/* RIGHT: Event Details Card */}
    <div className="flex-1 bg-white rounded-3xl p-6 shadow-lg 
      hover:shadow-xl transition-shadow border-l-4 border-l-purple-500 
      border-b-4 border-b-gray-200">
      
      {/* Flex layout: column on mobile, row on desktop */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        
        {/* LEFT: Event Info */}
        <div className="flex-1">
          {/* Title */}
          <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-2 line-clamp-2">
            Spell Bee Championship 2026
          </h3>

          {/* Info Items */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-slate-700">
              <MapPin className="h-4 w-4 text-red-500 flex-shrink-0" />
              <span className="font-semibold">School Auditorium, Delhi</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Clock className="h-4 w-4 text-blue-500 flex-shrink-0" />
              <span className="font-semibold">2 Hours</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Register Button */}
        <motion.div
          className="flex-shrink-0 w-full sm:w-auto"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            to={`/register?event=${id}`}
            className="block text-center px-6 py-3 rounded-2xl font-bold 
            text-white bg-gradient-to-r from-purple-500 to-pink-500 
            border-b-4 border-purple-700 shadow-lg hover:shadow-xl transition-shadow"
          >
            Register
          </Link>
        </motion.div>
      </div>
    </div>
  </motion.div>
</motion.div>
```

---

## Color Scheme Reference

### Purple + Pink Theme (Competitions & Calendar)
```tsx
// Hero
bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500

// Page background
bg-gradient-to-br from-indigo-50 via-purple-50 to-orange-50

// Card accent
border-b-4 border-purple-300

// Button
bg-gradient-to-r from-purple-500 to-pink-500
border-b-4 border-purple-700

// Badge
bg-gradient-to-r from-purple-100 to-pink-100
text-purple-700
```

### Orange + Yellow Theme (Workshops)
```tsx
// Hero
bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500 

// Page background
bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-50

// Card accent
border-b-4 border-orange-300

// Button
bg-gradient-to-r from-orange-500 to-yellow-500
border-b-4 border-orange-700

// Sticky note
bg-gradient-to-br from-yellow-100 to-orange-100
border-2 border-dashed border-orange-300
```

### Blue + Cyan Theme (Alternative)
```tsx
// Hero
bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500

// Page background
bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50

// Card accent
border-b-4 border-blue-300

// Button
bg-gradient-to-r from-blue-500 to-cyan-500
border-b-4 border-blue-700

// Badge
bg-gradient-to-r from-blue-100 to-cyan-100
text-blue-700
```

---

## Common Patterns

### Animated Progress Bar
```tsx
<div className="h-3 rounded-full bg-gradient-to-r from-purple-200 to-pink-200 overflow-hidden">
  <motion.div
    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
    initial={{ width: 0 }}
    whileInView={{ width: `${(current / total) * 100}%` }}
    transition={{ delay: 0.2, duration: 1 }}
  />
</div>
```

### Hover Lift Effect
```tsx
<motion.div
  whileHover={{ y: -8 }}
  transition={{ duration: 0.3, ease: "easeOut" }}
>
  {/* Content */}
</motion.div>
```

### Image Zoom on Hover
```tsx
<motion.img
  whileHover={{ scale: 1.08 }}
  transition={{ duration: 0.4, ease: "easeOut" }}
  src={src}
  alt={alt}
/>
```

### Button Scale Press
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>
```

### Staggered Grid Animation
```tsx
{items.map((item, i) => (
  <motion.div
    key={item.id}
    custom={i}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5 }
      })
    }}
  >
    {/* Item */}
  </motion.div>
))}
```

---

## Responsive Tips

### Mobile-First Approach
```tsx
// Default (mobile)
<div className="grid-cols-1 flex-col">

// Tablet breakpoint
md:grid-cols-2 md:flex-row

// Desktop breakpoint
lg:grid-cols-3 lg:flex-row-reverse
```

### Text Size Progression
```tsx
text-sm           /* Mobile */
md:text-base      /* Tablet */
lg:text-lg        /* Desktop */

text-xl           /* Mobile heading */
md:text-2xl       /* Tablet heading */
lg:text-3xl       /* Desktop heading */
```

### Spacing Scale
```tsx
p-4               /* Mobile padding */
md:p-6            /* Tablet padding */
lg:p-8            /* Desktop padding */

gap-4             /* Mobile gap */
md:gap-6          /* Tablet gap */
lg:gap-8          /* Desktop gap */
```

---

## Testing Checklist

- [ ] Page renders without console errors
- [ ] Gradients display correctly on background
- [ ] Cards appear with correct border radius
- [ ] Images load and display at correct aspect ratio
- [ ] Hover animations work smoothly (not jerky)
- [ ] Buttons respond to click with scale effect
- [ ] Text is readable on all background colors
- [ ] Layout is responsive on mobile/tablet/desktop
- [ ] Emojis display consistently across devices
- [ ] Shadows appear with correct colors
- [ ] Animation delays create stagger effect
- [ ] Links navigate correctly

---

**Happy coding! 🚀**

For more details, see:
- `VIBRANT_UI_DESIGN_SYSTEM.md` - Complete design system documentation
- `UI_QUICK_REFERENCE.md` - Quick copy-paste utilities
- `IMPLEMENTATION_SUMMARY.md` - Before/after comparison
