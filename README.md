# SRM - Service Request Management

## 📱 Project Overview
A banking-grade mobile application for service request management, built with vanilla HTML5, CSS3, and JavaScript.

**Tech Stack:**
- Pure HTML5 (no frameworks)
- CSS3 with custom properties (no Bootstrap/Tailwind)
- Vanilla JavaScript (no frameworks)
- Inline SVG icons (banking-style)
- Mobile-first design (max 420px width)

**Design System:**
- **Primary Color:** #6A1B9A (Purple)
- **Secondary Color:** #8E24AA (Light Purple)
- **Accent Color:** #E1BEE7 (Very Light Purple)
- **Typography:** Poppins font family
- **Theme:** Modern banking UI (ICICI/HDFC/Revolut style)

---

## 📁 Project Structure

```
D:\SRM/
├── index.html              # Login page with OTP verification
├── landing.html            # Dashboard/Quick Access (4 tiles)
├── submit-request.html     # Category selection (6 categories)
├── category.html           # Dynamic category details
├── css/
│   └── style.css          # Global styles (550+ lines, mobile-first)
├── js/
│   └── app.js             # Application logic (380+ lines)
└── README.md              # This file
```

---

## 🎨 Design Features

### Mobile-First Approach
- ✅ Max container width: 420px (mobile phones)
- ✅ No tablet/desktop responsive designs
- ✅ Touch-friendly button sizes (44px minimum)
- ✅ Optimized spacing for small screens

### Banking-Grade UI
- ✅ Professional gradient backgrounds
- ✅ Soft shadows and elevation
- ✅ Rounded cards with hover effects
- ✅ Smooth transitions and animations
- ✅ Clean typography hierarchy
- ✅ Custom form elements (no default browser UI)

### Interactive Elements
- ✅ Hover and active states on all buttons
- ✅ OTP auto-focus between digits
- ✅ Paste support for OTP (accepts clipboard)
- ✅ Backspace handling in OTP fields
- ✅ Form validation feedback
- ✅ Toast notifications (success/error/info)

---

## 🔐 Page Flows

### Page 1: Login (index.html)
**Purpose:** User authentication via OTP

**Flow:**
1. User selects ID type (Mobile Number or Customer ID)
2. Input field dynamically changes based on selection
3. User enters valid details and clicks "Send OTP"
4. OTP section appears with 6 input boxes
5. User enters 6-digit OTP
6. Submit button enabled when all digits filled
7. On submit → redirects to landing.html
8. Contact number saved to sessionStorage

**Key Features:**
- ID type: Mobile Number (10 digits) or Customer ID (alphanumeric)
- Dynamic input validation
- OTP auto-focus navigation
- Paste support for OTP codes
- Resend OTP functionality
- Fixed bottom button (always visible)

---

### Page 2: Landing (landing.html)
**Purpose:** Main dashboard with quick access

**Header:**
- Customer Name: "Atharva Pusalkar"
- Customer Email: "atharva.pusalkar@newgensoft.com"
- Contact Number: Loaded from sessionStorage
- Logout button (top-right)

**Content:**
- 4 tile grid (2 columns):
  1. **Submit Request** → Links to submit-request.html
  2. **My Requests** → Placeholder (future feature)
  3. **Inbox** → Placeholder (future feature)
  4. **Knowledge Repository** → Placeholder (future feature)

**Interactions:**
- Tiles show hover elevation
- Click tiles for navigation or show toast
- Logout clears sessionStorage and returns to login

---

### Page 3: Submit Request (submit-request.html)
**Purpose:** Select service request category

**Header:** Same as landing page

**Content:**
- 6 category tiles (2x3 grid):
  1. Account Maintenance
  2. Loan
  3. Cards
  4. Deposits
  5. Payments
  6. Other Requests

**Each Tile:**
- Banking-style SVG icon (unique per category)
- Category name label
- Click navigates to category.html?type=<category>

**Bottom Button:**
- Back button → Returns to landing.html

---

### Page 4: Category Details (category.html)
**Purpose:** Show items within selected category

**Header:** Same as other app pages

**Content:**
- Dynamic tiles based on URL parameter (?type=)
- Each category has 4-6 item tiles

**Categories & Items:**

**Account Maintenance:**
- Address Update
- Contact Info Update
- Nominee Info Update
- Cash Withdrawal
- Cash Deposit
- Other Account Related Requests

**Loan:**
- Due Date Change
- Loan Closure
- Loan Tenure Change
- Disbursal Request
- Partial Loan Repayment
- Other Loan Related Requests

**Cards:**
- Debit Card Issuance
- Card PIN Reset
- Credit Card Limit Increase
- Card Block/Unblock
- Card Activation
- Other Card Related Requests

**Deposits:**
- Cash Deposit
- Deposit Renewal
- Deposit Interest Certificate
- Premature Withdrawal
- Other Deposit Related Requests

**Payments:**
- Fund Transfer
- Online Transfer
- Payment Mandate Setup
- Other Payment Related Requests

**Other Requests:**
- Complaint
- Fraud and Dispute
- Query
- Report Suspicious Call
- Demat Request
- Insurance Request

**Bottom Button:**
- Back button → Returns to submit-request.html

---

## 🎯 Key Interactions

### OTP Flow (Critical)
```
User Input → Send OTP Button
              ↓
         OTP Section Appears
              ↓
    User Enters 6 Digits (Auto-Focus)
              ↓
    Submit Button Enabled (All 6 Filled)
              ↓
         User Clicks Submit
              ↓
    Contact Saved → Redirect to Landing
```

### Navigation Flow
```
Login → Landing → Submit Request → Category Details
                                        ↓
                            (Back at each step)
                            
Logout Available on: Landing, Submit, Category
```

### Session Management
- **sessionStorage Keys:**
  - `userContact` - Phone number from login
  - `userIDType` - ID type (mobile or customer)
- **Cleared on:** Logout or session end

---

## 🎨 CSS Architecture

### Sections (550+ lines)
1. **CSS Variables** - 30+ theme variables
2. **Reset & Global** - Base styles
3. **Login Page** - Login container, illustration, form
4. **Form Elements** - Inputs, selects, labels, hints
5. **Buttons** - Primary, secondary, states
6. **OTP Section** - OTP grid, digit boxes, resend
7. **Fixed Bottom Button** - Persistent footer button
8. **App Wrapper & Header** - Layout, header, info
9. **Main Content** - Page content area
10. **Tiles & Grid** - 2-column tile layout
11. **Animations** - FloatUp, SlideInUp, FadeIn
12. **Toast Notifications** - Toast system with variants
13. **Utilities** - Helper classes
14. **Accessibility** - WCAG compliance, prefers-reduced-motion
15. **Print Styles** - Print-friendly styles

---

## 🛠️ JavaScript Architecture

### Functions (380+ lines)
1. **Category Data** - CATEGORY_DATA object with all items
2. **Page Detection** - detectPage() function
3. **Initialization** - Main DOMContentLoaded handler
4. **Login Logic** - initLoginPage() with OTP handling
5. **App Pages** - initAppPages() for header/logout
6. **Category Logic** - initCategoryPage() with dynamic tiles
7. **Icon Generator** - createItemIcon() for SVG icons
8. **Toast System** - showToast() with auto-removal
9. **Utilities** - debounce() and throttle() helpers

### Key Features
- ✅ Complete OTP flow with all edge cases
- ✅ Auto-focus between OTP digits
- ✅ Backspace handling in OTP
- ✅ Paste support for OTP (clipboard)
- ✅ Dynamic form validation
- ✅ sessionStorage integration
- ✅ Toast notifications
- ✅ Dynamic tile generation
- ✅ SVG icon generation
- ✅ Event delegation for dynamically added elements

---

## 🚀 Quick Start

1. **Open** `index.html` in a web browser
2. **Enter** mobile number or customer ID
3. **Click** "Send OTP"
4. **Enter** any 6 digits (demo accepts all)
5. **Click** "Submit OTP"
6. **Explore** all pages and features

---

## 📱 Responsive Design

**Viewport Optimization:**
- Max-width: 420px (mobile optimized)
- Centered layout with auto margins
- Touch-friendly spacing (minimum 44px targets)
- Readable font sizes (minimum 16px)
- No horizontal scroll

**No Tablet/Desktop Views:**
- Mobile-first only
- Works on all phone sizes
- Scales to 420px max width

---

## 🎭 Color Theme

| Element | Color | Usage |
|---------|-------|-------|
| Primary | #6A1B9A | Main brand, buttons, text |
| Secondary | #8E24AA | Gradients, hover states |
| Accent | #E1BEE7 | Backgrounds, highlights |
| Light BG | #F7F3FA | Page background |
| Success | #4CAF50 | Success toasts, checkmarks |
| Error | #F44336 | Error toasts, alerts |
| Info | #2196F3 | Info toasts |
| White | #FFFFFF | Cards, text areas |

---

## 🔒 Session Management

```javascript
// Save user data
sessionStorage.setItem('userContact', '9876543210');
sessionStorage.setItem('userIDType', 'mobile');

// Retrieve user data
const contact = sessionStorage.getItem('userContact');

// Clear on logout
sessionStorage.removeItem('userContact');
sessionStorage.removeItem('userIDType');
```

---

## 🎯 Future Enhancements

- [ ] Backend API integration for OTP verification
- [ ] Request submission and tracking
- [ ] My Requests page with request history
- [ ] Inbox with notifications
- [ ] Knowledge Repository with articles
- [ ] Real-time notification badges
- [ ] Dark mode support
- [ ] Request status updates
- [ ] Payment integration
- [ ] Document upload functionality

---

## ✅ Testing Checklist

- [x] Login page loads correctly
- [x] ID type selector works
- [x] Send OTP button enables/disables correctly
- [x] OTP section appears/disappears
- [x] OTP auto-focus works between digits
- [x] Backspace in OTP fields
- [x] Paste support for OTP
- [x] Submit button enables only with 6 digits
- [x] Landing page displays customer info
- [x] All 4 tiles clickable
- [x] Submit Request navigates correctly
- [x] Other tiles show toast messages
- [x] Logout clears session and redirects
- [x] Submit Request shows 6 category tiles
- [x] Back button returns to landing
- [x] Category page loads correct items
- [x] Category back button works
- [x] Toast notifications appear and disappear
- [x] Fixed buttons always visible
- [x] Hover effects on all tiles
- [x] Mobile responsive (420px max)
- [x] Touch-friendly spacing
- [x] No console errors

---

## 📄 License

This project is created for banking-grade service request management.

---

## 📞 Support

All functionality is self-contained in the files provided. No external CDN dependencies required.

**Files Modified/Created:**
- index.html (Login page)
- landing.html (Dashboard)
- submit-request.html (Categories)
- category.html (Category items)
- css/style.css (Styling)
- js/app.js (Logic)

**No External Dependencies:**
- ✅ Pure HTML5
- ✅ Pure CSS3
- ✅ Pure JavaScript
- ✅ Font from Google Fonts (optional, falls back to system fonts)

