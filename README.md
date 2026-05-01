# SIGN-UP Form

A professional, modern sign-up form built with React and Vite. Features real-time form validation, responsive design, and a polished user experience.

## Overview

This is a fully functional, fully-styled sign-up form with comprehensive client-side validation. Users can register by entering personal information, authentication credentials, preferences, and accepting terms and conditions.

## ✨ Features

- **Comprehensive Form Fields:**
  - Name validation (required)
  - Email validation (checks for @ symbol)
  - Password & Confirm Password (8+ characters, matching validation)
  - Phone Number input
  - Age validation (18–99 range)
  - Gender selection (radio buttons)
  - Skills selection (checkboxes: HTML, CSS, JS, React)
  - Country dropdown
  - Terms & Conditions checkbox

- **Professional Validation:**
  - Real-time inline error messages with crisp, user-friendly phrasing
  - Smart error display positioned directly below fields
  - Visual feedback with color-coded error states

- **Responsive Design:**
  - Mobile-first approach
  - Adapts seamlessly from desktop (620px max-width) to tablets and phones
  - Flexbox-based inline preferences layout

- **Modern Styling:**
  - Warm, welcoming color palette (cream/orange tones)
  - Smooth animations and hover states
  - Clean typography with Google Fonts (Space Grotesk, Plus Jakarta Sans)
  - Consistent spacing and visual hierarchy

## 📁 Project Structure

```
src/
├── App.jsx                 # Main form component
├── index.css               # Global styles & responsive layout
├── index.js                # DOM entry point
├── main.jsx                # React app entry point
└── components/
    ├── NameInput.jsx       # Name field with validation
    ├── EmailInput.jsx      # Email field with @ check
    ├── PasswordInput.jsx   # Password field (8+ chars)
    ├── ConfirmPasswordInput.jsx  # Password match validation
    ├── PhoneNumberInput.jsx      # Phone number field
    ├── AgeInput.jsx        # Age field (18–99 range)
    ├── GenderInput.jsx     # Radio button selection
    ├── SkillsInput.jsx     # Checkbox group selection
    └── CountryInput.jsx    # Dropdown selector
```

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173` with HMR enabled.

## 🛠️ Tech Stack

- **React 18** — Component-based UI
- **Vite** — Fast build tool & dev server
- **CSS3** — Custom styling with CSS variables
- **Google Fonts** — Professional typography

## Author

Syed
