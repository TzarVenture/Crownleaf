# CrownLeaf Design System Specification

This document defines the official design system, visual identity, tokens, and UI standards for the **CrownLeaf** Headless Next.js storefront. It preserves the colors and typography from the live site (`crownleaf.co`) while refining the UI into an executive, high-end corporate gifting atelier distinct from generic retail stores (e.g., BoxUp Gifting).

---

## 1. Brand Philosophy & Aesthetic Direction

### Brand Persona
* **Industry**: Premium Corporate Gifting, VIP Client Hampers, and Employee Welcome Solutions.
* **Tone**: Prestigious, refined, reliable, and bespoke.
* **Core Difference vs. Generic B2C (e.g., BoxUp Gifting)**:
  * BoxUp Gifting is a consumer-focused, pastel-toned Shopify retail store with retail discount tags and casual rounded elements.
  * **CrownLeaf is an executive corporate gifting partner**: Clean architectural layouts, deep pine green, ivory cream and gold tones, generous white space, and corporate quotation triggers.

---

## 2. Color Palette & Token Hierarchy

Theme: **Pine & Ivory**. The greens are built from the deep pine in the CrownLeaf logo (about `#053827`), the creams are warm ivories, and the gold comes from the amber dot in the logo. Every colour in the code must use one of the named tokens below (defined in the `@theme` block of `app/globals.css`); never write a raw hex value. The only exceptions are third-party brand marks (payment badges, WhatsApp) and the Razorpay checkout colour, which needs a literal value.

### 2.1 Greens

| Token | Hex | Role & Usage |
| :--- | :--- | :--- |
| **`crown-green-dark`** | `#04261B` | Footer, overlays, deepest panels, the enquiry card. |
| **`crown-green`** *(Brand Primary)* | `#053827` | Announcement bar, headings, bands, primary buttons. The logo green. |
| **`crown-forest`** | `#0A4A36` | Hover and secondary green. |
| **`crown-green-light`** | `#12614A` | Accents on green, links on cream. |
| **`crown-mint`** | `#CFE3DA` | Light green tint. |
| **`crown-mist`** | `#E4F0EA` | Soft green section background. |

### 2.2 Creams, text and gold

| Token | Hex | Role & Usage |
| :--- | :--- | :--- |
| **`crown-canvas`** | `#FBF8F2` | Page background. |
| **`crown-surface`** | `#F5EFE3` | Cream bands and cards. |
| **`crown-cream`** | `#EFE6D4` | Stronger cream fill. |
| **`crown-sand`** | `#EADFCB` | Fills and dividers. |
| **`crown-line`** | `#E4D8C2` | Hairlines and borders. |
| **`crown-border`** | `#D9CBB1` | Stronger border. |
| **`crown-ink`** | `#14261F` | Body text (a green-black, not slate). |
| **`crown-gold`** *(Signature Accent)* | `#B98A3B` | Rules, large highlights and button fills. Use the deep green (`crown-green-dark`) for the label on it; white text fails contrast on this gold. |
| **`crown-gold-hover`** | `#8A6526` | Gold text on cream (4.5:1 or better) and the hover or fill of buttons with white text. |
| **`crown-gold-deep`** | `#7E5C25` | Deepest gold text. |
| **`crown-gold-soft`** | `#E6C98A` | Gold on green (8:1 on the primary green). |

White (`#FFFFFF`) stays the card and dialog surface.

---

### 2.3 Functional & Inventory Status Colors

| State | Badge Background | Badge Text | Border | Indicator Dot |
| :--- | :--- | :--- | :--- | :--- |
| **In Stock** | `#ECFDF5` *(Emerald-50)* | `#065F46` *(Emerald-800)* | `#A7F3D0` *(Emerald-200)* | `#10B981` *(Emerald-500)* |
| **Out of Stock** | `#F5F5F4` *(Stone-100)* | `#57534E` *(Stone-600)* | `#E7E5E4` *(Stone-200)* | `#A8A29E` *(Stone-400)* |
| **Custom Branding** | `#FEF3C7` *(Amber-100)* | `#92400E` *(Amber-800)* | `#FDE68A` *(Amber-200)* | `#F59E0B` *(Amber-500)* |

---

## 3. Typography System (`Montserrat`)

CrownLeaf exclusively uses **`Montserrat`** across all interfaces, matching the live WordPress theme typography.

### 3.1 Font Weights & Use Cases
* **Weight 400 (Regular)**: Body paragraphs, product descriptions, secondary meta text.
* **Weight 500 (Medium)**: Subtitles, filter pills, table data, form labels.
* **Weight 600 (SemiBold)**: Primary navigation links, button text, card titles, pricing.
* **Weight 700 (Bold)**: Section titles (`H2`), Hero subheadings.
* **Weight 800 (ExtraBold / Black)**: Main Brand Logo (`CROWNLEAF`), Hero primary display header.

### 3.2 Typography Scale

| Level | Size | Weight | Line Height | Tracking (Letter Spacing) | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display H1** | `44px` / `2.75rem` | 700 / 800 | `1.15` | `-0.02em` | Homepage Hero heading |
| **Section H2** | `32px` / `2rem` | 700 | `1.25` | `-0.01em` | Catalog headers, feature section titles |
| **Card H3** | `18px` / `1.125rem` | 600 | `1.35` | `normal` | Product card titles, modal titles |
| **Body Large** | `16px` / `1rem` | 400 / 500 | `1.6` | `normal` | Hero intro paragraphs, lead text |
| **Body Base** | `14px` / `0.875rem` | 400 | `1.5` | `normal` | Product descriptions, form text, table cells |
| **Eyebrow / Tag**| `11px` / `0.6875rem` | 700 | `1.4` | `+0.15em` | Category tags, uppercase status labels |
| **Nav Links** | `13px` / `0.8125rem` | 600 | `1.5` | `+0.08em` | Primary header menu (all uppercase) |

---

## 4. Layout, Spacing & Container Grid

* **Max Page Width**: `1300px` (matches `.product-grid` from live `crownleaf.co`).
* **Grid Breakpoints**:
  * **Desktop (`≥ 1024px`)**: 3-column product catalog (`repeat(3, 1fr)`) with `30px` gaps.
  * **Tablet (`768px – 1023px`)**: 2-column grid (`repeat(2, 1fr)`) with `20px` gaps.
  * **Mobile (`< 768px`)**: 1-column stack with `16px` gaps.
* **Section Vertical Rhythm**:
  * Desktop Sections: `80px` padding top & bottom (`py-20`).
  * Mobile Sections: `48px` padding top & bottom (`py-12`).

---

## 5. Component Design Specifications

### 5.0 Corner Radius (two tokens, one rule)

Display content is sharp; things you click or type into are rounded. The two radius tokens live in the `@theme` block of `app/globals.css`:

| Token / class | Value | Use for |
| :--- | :--- | :--- |
| *(no radius class)* | `0` | Images and anything with a photo (hero, category tiles, gallery, product images, client logos), **product cards**, content cards and bands, tables and spec lists. |
| `rounded-control` | `10px` | Every control: buttons and button-style links, icon buttons (search, bag, menu, share, social, close, arrows), form fields (input, select, textarea, search box), chips, filter pills, quantity boxes, the newsletter field, the WhatsApp button. |
| `rounded-panel` | `14px` | Floating panels that hold controls: the enquiry card and popup, the search popup, checkout form boxes, the products page Price and Sort dropdown panels. |

Rules of thumb: a panel's radius is always larger than the controls inside it; images stay sharp even inside a rounded control or panel; surfaces attached to the screen edge (the mega menu dropdown, the cart drawer, the mobile menu) stay square; underlined text links are not buttons and get no radius; tiny indicators (the bag count badge, radio dots, spinners) may be full circles.

---

### 5.1 Product Showcase Card
Unlike flat consumer e-commerce cards, CrownLeaf cards act as bespoke presentation pedestals:
* **Container**:
  * Background: Pure white (`#FFFFFF`).
  * Corner Radius: none (sharp). Product cards are display content, see 5.0.
  * Border: `1px solid rgba(226, 217, 207, 0.8)`.
  * Shadow: Subtle ambient elevation (`box-shadow: 0 4px 20px -2px rgba(0, 49, 8, 0.05)`).
  * Hover Transition: Subtle vertical lift (`translate-y: -4px`) with soft deeper shadow.
* **Image Stage**:
  * Aspect Ratio: `4:3` or `1:1`.
  * Background: Soft studio tint (`#FAF8F5`).
  * Object Fit: `object-contain` with `16px` inner padding (products must never touch card borders).
* **Card Metadata**:
  * Category eyebrow in gold (`#A67D44`, `11px`, uppercase, tracking wide).
  * Product Title: Deep green (`#003108`, `18px`, semibold, max 2 lines truncated).
  * Price: Displayed clearly as `₹{price}` in bold semibold format.

---

### 5.2 Button System

| Variant | Background | Text Color | Border | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Green** | `#003108` | `#FFFFFF` | None | Primary actions, "View Details", Form submissions |
| **Crown Gold CTA** | `#A67D44` | `#FFFFFF` | None | "Request Bulk Quote", Header CTA, VIP callouts |
| **Outline Elegance** | Transparent | `#003108` | `1px solid #003108` | Secondary filter triggers, "Quick View" |
| **Minimalist Pill** | `#EFE8E0` | `#003108` | `1px solid #D1B2B2` | Category filters, specification tags |

* **Button Geometry**:
  * All buttons, CTAs, filter pills and form buttons: `rounded-control` (10px), for example `px-6 h-12`. No fully rounded pills.

---

### 5.3 Filter & Category Pill Strip
* Sticky or inline horizontal scrollable pill bar on category pages.
* **Active State**: Background `#003108`, text `#FFFFFF`, font-semibold.
* **Inactive State**: Background `#EFE8E0` or `#F3EFEA`, text `#003108`, hover background `#E2D9CF`.
* Includes product count badge for immediate inventory clarity: e.g., `Drinkware (18)`.
* **Products page filter bar** (`app/products/page.js`): filters sit in a horizontal bar above the grid, never in a sidebar. Row 1 is this category chip strip (`All Gifts` plus each category with its count; swipes on mobile, arrow buttons from `sm` up). Row 2 holds the search field and the Price and Sort dropdowns (`rounded-control` buttons, `rounded-panel` popovers) plus a "Clear all" link when any filter is active. The grid is 2 / 3 / 4 columns and loads 24 products per page.

---

### 5.4 Dual-Tone Header Structure
CrownLeaf’s signature dual-tone header creates brand authority immediately:
1. **Tier 1 (Top Bar)**:
   * Height: `36px` to `40px`.
   * Background: Deep Forest Green (`#003108`).
   * Content: Crisp white text with live bulk order phone numbers and corporate dispatch status.
2. **Tier 2 (Main Header)**:
   * Height: `80px` (desktop), `68px` (mobile).
   * Background: Warm Sand Cream (`#EFE8E0`).
   * Border Bottom: `1px solid #D1B2B2`.
   * Logo: CrownLeaf logomark with `#A67D44` corporate gifting subline.
   * Navigation: Uppercase Montserrat links with gold underline hover transitions.

---

## 6. Visual Comparison: CrownLeaf vs. BoxUp Gifting

| Design Feature | BoxUp Gifting (B2C Retail) | CrownLeaf (Executive B2B Gifting) |
| :--- | :--- | :--- |
| **Primary Theme** | Pastel, blush pinks & soft retail neutrals | **Forest Green (`#003108`) & Brass Gold (`#A67D44`)** |
| **Header Style** | Standard white Shopify consumer bar | **Signature Dual-Tone (Deep Green Top + Sand Cream Nav)** |
| **Card Style** | Flat borderless retail product cards | **Framed Showcase Cards with studio padding** |
| **Typography** | Poppins (consumer casual) | **Montserrat (formal, authoritative, executive)** |
| **Primary Conversion** | Retail Add-to-Cart & Gift-Box Builder | **Bulk Corporate Quote & Verified Inventory Inquiries** |
| **Stock Display** | Hidden or standard retail badges | **Minimalist Executive Stock Pills (`In Stock`, `Sold Out`)** |

---

## 7. Tailwind Token Implementation Mapping

When implementing in Tailwind CSS (`app/globals.css` / `lib/theme.js`):

```css
@theme {
  --color-crown-green: #003108;
  --color-crown-green-dark: #002205;
  --color-crown-gold: #A67D44;
  --color-crown-gold-hover: #8E6935;
  --color-crown-cream: #EFE8E0;
  --color-crown-border: #D1B2B2;
  --color-crown-canvas: #FAF8F5;

  --font-montserrat: "Montserrat", sans-serif;
}
```
