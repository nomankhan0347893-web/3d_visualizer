# MoleculeLens Design System

## Overview
This document outlines the core design specifications (colors, typography, spacing) and the component structure for the core screens of the **MoleculeLens** project (ID: projects/5935819696717267331).

---

## 1. Color Palette
The "Lab-at-Night" philosophy is built on a deep navy void with high-contrast bioluminescent accents, focusing on a **Glassmorphism** aesthetic.

* **Background / Void:** `#0a0e17` (Deep Navy)
* **Surface Default:** `#0f131c`
* **Surface Containers:** `#181b25` (Low), `#1c1f29` (Default), `#262a34` (High)
* **Primary (Electric Cyan):** `#e9feff` (Base), `#00f5ff` (Container), `#63f7ff` (Fixed)
* **Secondary (Atmospheric Purple):** `#d1bcff` (Base), `#7000ff` (Container), `#e9ddff` (Fixed)
* **On-Surface (Text/Icons):** `#dfe2ef` (Default), `#b9caca` (Variant)
* **Error / Alerts:** `#ffb4ab` (Base), `#93000a` (Container)
* **Borders / Outlines:** `#849495` (Default), `#3a494a` (Variant)

> **Depth Rule:** All surfaces are semi-transparent utilizing alpha channels to maintain the glass effect, layered over the deep navy void.

---

## 2. Typography
The system uses a two-font pairing prioritizing legibility against complex, blurred backgrounds.

* **Primary Font:** `Inter`
* **Data Font:** `JetBrains Mono`

### Scales
* **Display Large:** `Inter` 48px, Bold (700), Line Height 56px, Tracking -0.02em
* **Headline Large:** `Inter` 32px, Semi-Bold (600), Line Height 40px, Tracking -0.01em
* **Headline Large (Mobile):** `Inter` 24px, Semi-Bold (600), Line Height 32px
* **Body Medium:** `Inter` 16px, Regular (400), Line Height 24px
* **Data Mono:** `JetBrains Mono` 14px, Medium (500), Line Height 20px, Tracking 0.02em
* **Label Small:** `Inter` 12px, Semi-Bold (600), Line Height 16px, Tracking 0.05em (Uppercase)

---

## 3. Spacing & Shapes
A fluid grid model with generous safe areas to let the 3D molecular structures breathe. 

* **Base Unit:** 8px
* **Gutter:** 16px
* **Container Padding:** 24px
* **Glass Margin:** 12px
* **Radii:** `0.25rem` (Small), `0.5rem` (Default), `0.75rem` (Medium), `1rem` (Large / Buttons), `1.5rem` (X-Large / Primary Cards), `9999px` (Full / Pills)
* **Borders:** Every glass element features a 1px border with a top-left to bottom-right linear gradient (`rgba(255,255,255,0.2)` to `rgba(255,255,255,0.05)`).
* **Shadows:** Extremely soft, large-radius shadows (e.g., `0 20px 40px rgba(0,0,0,0.4)`). Hard shadows are avoided.

---

## 4. Component Structure (Screens)

### A. Home Screen
**Structure:**
1. **Top Navigation Shell:**
   - Brand Logo ("MoleculeLens")
   - Main Links (Simulations, Library, Analysis)
   - Quick Search Input (Glassmorphic)
   - Settings & User Profile Icons
2. **Hero Section (Full Height):**
   - Immersive 3D background render (Protein ribbon in deep space)
   - Glowing Hero Title & Subtitle
   - Centered "Glassmorphic" Search Bar with a prominent shadow
   - Concept Chips (e.g., Protein Folding, DNA Replication, Photosynthesis) acting as quick filters
   - Bouncing Scroll Indicator ("Explore Library")
3. **Molecular Repository Section (Library Preview):**
   - Header with "See all" call-to-action
   - Responsive Grid (1 to 4 columns) of **Preview Cards**:
     - Aspect-square image container with hover-zoom effect (ATP Synthase, Spike Protein, etc.)
     - Category Tags (Enzyme, Pathogen, Genetics)
     - Title & Description
     - "Inspect Model" Primary Action Button
4. **Atmospheric Footer:**
   - Soft glow background effect
   - Brand blurb
   - Navigation links (Platform, Resources)
   - Copyright & Legal links

### B. Concept Explainer (Hemoglobin)
**Structure:**
1. **Header Navigation Shell:** Similar to Home screen, persistent across the app.
2. **Side Navigation Shell (Desktop):**
   - Project/Context Info (Project Alpha)
   - Nav Links (Workspace, Library, Bonds, Dynamics)
   - "New Analysis" Call-to-Action
3. **Main Content Canvas:**
   - **Header Section:** Background render, Breadcrumb pill (Protein / Transport), Large glowing title, and brief summary.
   - **Explanation Card (Left Pane):** Glass card summarizing the biological function (e.g., oxygen transport).
   - **3D Viewer Panel (Centerpiece):** Large interactive viewing area with overlay initialization states and a bottom "Control Strip" (Rotate, Zoom, Toggle Ribbon, Labels pills).
   - **Key Facts Stat Strip:** A 4-column grid of glass cards showing quick stats (Molecular Weight, Chains, Discovered, Function) with hover scale effects.
   - **'How it Works' Card:** A horizontal workflow section (Inhalation -> Heme-Binding -> Systemic Release) with numbered steps and icons.
   - **Related Concepts Section:** A horizontal scrolling list of pill-shaped glass cards linking to related topics (Myoglobin, Oxygen Transport, etc.).
4. **Interactive Inspector Panel (Right side, Specialty):**
   - **Structural Data:** Key-value pairs using the `Data Mono` font (PDB ID, Resolution, Ligand).
   - **Real-time Telemetry:** Progress bars and metrics simulating live analysis (O2 Saturation, Bohr Effect, Helix Stability) with glowing, pulsing animations.

### C. Explore Screen
*(Note: A dedicated "Explore" screen was not found in the current Stitch project instance. The functionality requested is currently encompassed by the "Molecular Repository" section on the Home Screen and the Side Navigation of the Concept Explainer.)*
