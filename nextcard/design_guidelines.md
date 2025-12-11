# Credit Card Recommendation App - Design Guidelines

## Project Overview
Mobile-first, 5-screen linear wizard filtering 62+ credit cards to deliver one personalized match. Bluish minimalist theme, no authentication, single-session only.

---

## Navigation & Flow
**Stack-Only Navigation** (Sequential):
1. Welcome → 2. Eligibility Check → 3. Spending Habits → 4. Existing Cards → 5. Personalized Match

No tabs, drawer, or non-linear navigation. Forward progression only via primary CTAs.

---

## Screen Specifications

### 1. Welcome (Landing)
**Layout:**
- Header: Transparent, no nav
- Scrollable content: Top inset `insets.top + 24px`, bottom `insets.bottom + 24px`

**Structure:**
- Title: "Find Your Ideal Card" (Deep Blue `#1e3a8a`, 28-32px bold)
- Subtitle: "Stop guessing. Get the credit card that maximizes your spending." (16px, `#1f2937`)
- Icon: Credit card visual (Feather icon, not emoji)
- CTA: "Find my Credit Card" (Sky Blue `#3b82f6`, full-width button at bottom)

---

### 2. Eligibility Check
**Layout:**
- Header: Back button + "Eligibility Check" title
- Scrollable form: Top inset `headerHeight + 24px`, bottom `insets.bottom + 24px`

**Structure:**
- Section title: "🎯 First, Tell Us About You" (Deep Blue, 20-24px semibold)
- **Age:** Native date picker
- **Monthly Income (₹):** Number input, placeholder "Required for eligibility"
- **Employment Type:** Horizontal chip selector ("Salaried" / "Self-employed")
- CTA: "Next" (Sky Blue, full-width)

**Filtering Logic:**
- Age between `min_age` and `max_age` for employment type
- Income ≥ minimum for employment type
- Exclude "Invite Only" cards

---

### 3. Spending Habits
**Layout:**
- Header: Back button
- Scrollable grid: Top inset `headerHeight + 24px`, bottom `insets.bottom + 24px`

**Structure:**
- Section title: "🛍️ Where Do You Spend Most?" (Deep Blue, 20-24px)
- Instruction: "Select one category that accounts for the majority of your monthly spending."
- **Grid tiles:** 18 categories (single selection)
  - Shopping cashback, Fuel, Entry-level Rewards, Super Premium Lifestyle, Food, UPI, Hotel Travel, Travel Railway, Premium Lifestyle, Lifestyle, Travel, Sports, Online, Retail, Rewards, Groceries, Forex
- CTA: "Continue" (enabled after selection)

**Tile States:**
- Default: White bg, light gray border `#e5e7eb`, 12px radius
- Selected: Sky Blue bg, Deep Blue border, white text
- Pressed: Scale 0.95

**Filtering Logic:**
Match selected category to `card_category_1` OR `card_category_2`

---

### 4. Existing Cards
**Layout:**
- Header: Back button
- Scrollable form: Top inset `headerHeight + 24px`, bottom `insets.bottom + 24px`

**Structure:**
- Section title: "💳 Which Credit Cards do you own?" (Deep Blue, 20-24px)
- Instruction: "Choose all the credit cards that you own right now."
- **Searchable multi-select dropdown:** All 62 cards formatted as `[Bank Name] - [Card Name]` + "Others"
- CTA: "See My Top Matches" (Sky Blue, full-width)

---

### 5. Personalized Match (Results)
**Layout:**
- Header: Close button (X) right side, no back
- Scrollable content: Top inset `headerHeight + 24px`, bottom `insets.bottom + 24px`

**Structure:**
- Title: "🥇 Your Top Card Match" (Deep Blue, 28-32px bold)
- **Card tile (large, prominent):**
  - Card image placeholder (240x150 aspect ratio) or bank logo
  - Card name (Bold, 20-24px)
  - Benefit tag: "Why this is your match: [Key Benefit]" (Deep Blue text, light blue `#dbeafe` bg, 8px radius, 8-12px padding)
  - Score badge: "[X.X]/10" (Circular 60x60, Sky Blue bg, white bold 20px)
- Primary CTA: "Learn More & Apply" (Sky Blue, full-width)
- Secondary link: "See All Recommended Cards" (14px, centered below CTA)

**Scoring Algorithm:**
1. Annual spend = `monthly_income × 12 × 0.40`
2. Determine tier (1L, 3L, 5L, 10L, 15L, 25L) - round down
3. For each eligible card in category, retrieve `spend_[tier]` column score
4. Select highest score
5. Display: `(score_value / 10000) × 10` (1 decimal)

**Benefit Tag:** Display `category_1` or `multiplier_category` from CSV

---

## Design System

### Colors
- **Deep Blue (Headers):** `#1e3a8a`
- **Sky Blue (CTAs):** `#3b82f6`
- **Light Blue/Gray (BG):** `#f0f9ff` / `#f8fafc`
- **Text Primary:** `#1f2937`
- **Text Secondary:** `#6b7280`
- **Border:** `#e5e7eb`
- **Success:** `#10b981`
- **Error:** `#ef4444`

### Typography
- **H1:** 28-32px Bold, Deep Blue
- **H2:** 20-24px Semibold, Deep Blue
- **Body:** 16px Regular, Text Primary
- **Caption:** 14px Regular, Text Secondary
- **Button:** 16px Semibold, White
- **Font:** System default (SF Pro/Roboto)

### Spacing
- **XL:** 24px | **L:** 16px | **M:** 12px | **S:** 8px | **XS:** 4px

### Components

**Primary Button:**
- BG: Sky Blue `#3b82f6` | Text: White 16px semibold
- Height: 52px | Radius: 12px | Full-width minus 48px padding
- Pressed: Darken 10%, scale 0.98

**Chip Selector:**
- Default: `#f3f4f6` bg, dark gray text
- Selected: Sky Blue bg, white text
- Height: 40px | Radius: 24px | Padding: 16px horizontal

**Input Field:**
- Height: 48px | Border: 1px `#e5e7eb` | Radius: 10px | Padding: 12px
- Focus: Sky Blue border + subtle shadow
- Placeholder: Text Secondary

**Card Tile (Results):**
- BG: White | Radius: 16px | Padding: 20px
- Shadow: `{width: 0, height: 4}, opacity: 0.08, radius: 8`

**Score Badge:**
- 60x60 circle | Sky Blue bg | White bold 20px | Top-right position

### Icons
- **Library:** Feather icons (`@expo/vector-icons`)
- **Size:** 24px UI elements, 32-40px category tiles
- **Color:** Match text (Deep Blue/Text Primary)
- **Usage:** Navigation (arrow-left, x), categories (shopping-bag, zap, plane, coffee, smartphone)

### Accessibility
- Min touch target: 44x44px
- Color contrast: WCAG AA (4.5:1 body, 3:1 large text)
- Error states: Red border + message below input
- Loading states: Spinner during calculations

### Visual Feedback
- Buttons: Opacity 0.8 on press
- Tiles: Scale 0.95 + background color change
- Inputs: Border color + shadow on focus

---

## Critical Assets
1. **App Icon:** Minimalist credit card/financial optimization symbol
2. **Welcome Illustration:** Abstract card/target graphic (bluish tones)
3. **Category Icons:** 18 icons (use Feather as base)
4. **Card Placeholder:** 240x150px generic card visual

**Avoid:**
- Emojis in UI (only in titles: 🎯🛍️💳🥇)
- Heavy shadows on touchables
- Actual bank logos