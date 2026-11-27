<div align="center">

# 🌸 Цветы и сердечки

**Интерактивный анимированный цветочный сад с романтическими воспоминаниями**

![Hero Banner](./assets/hero_banner.png)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

*Анимация цветов на CSS с парящими сердечками, которые открывают памятные моменты.*

---

</div>

## ✨ О проекте

**Flores y Corazones** — романтическая интерактивная страница на HTML, CSS и JavaScript. Шесть анимированных цветов — четыре жёлтых и два нежно-розовых — раскрываются и покачиваются на фоне звёздного неба. Floating heart bubbles drift among the petals, each one hiding a personal memory. Нажмите и удерживайте сердечко, чтобы открыть карточку с фотографией и романтической подписью.

No frameworks. No build tools. Just beautiful, hand-written code.

---

## 🎬 Возможности

| Возможность | Описание |
|---|---|
| 🌼 **6 анимированных цветов** | Четыре жёлтых и два розовых цветка с анимацией раскрытия и покачивания |
| 💖 **5 парящих сердечек** | Интерактивные сердечки с пульсацией и свечением |
| 🖼️ **Карточки воспоминаний** | Карточки с фотографиями, заголовками и романтическими сообщениями |
| 🌙 **Ночное небо** | Фон со звёздами и радиальными градиентами |
| 🍃 **Живая зелень** | Анимированные травинки, листья и другие элементы |
| ♿ **Доступность** | Управление клавиатурой, ARIA-подписи и поддержка `prefers-reduced-motion` |
| 📱 **Адаптивность** | Подстраивается под телефоны, планшеты и компьютеры |

---

## 💕 Галерея воспоминаний

Each floating heart reveals a unique memory. Here's what's hidden inside:

<table>
  <tr>
    <td align="center" width="20%">
      <img src="./assets/memory-1-stargazing.jpeg" width="140" style="border-radius:12px" /><br/>
      <strong>Under The Same Sky</strong><br/>
      <sub>🌟 Stargazing</sub>
    </td>
    <td align="center" width="20%">
      <img src="./assets/memory-2-festival.jpeg" width="140" style="border-radius:12px" /><br/>
      <strong>Festival Lights</strong><br/>
      <sub>🎆 Festival</sub>
    </td>
    <td align="center" width="20%">
      <img src="./assets/memory-3-note.jpeg" width="140" style="border-radius:12px" /><br/>
      <strong>Words Only You Could Write</strong><br/>
      <sub>💌 Handwritten Note</sub>
    </td>
    <td align="center" width="20%">
      <img src="./assets/memory-4-hello.jpeg" width="140" style="border-radius:12px" /><br/>
      <strong>The First Hello</strong><br/>
      <sub>👋 First Hello</sub>
    </td>
    <td align="center" width="20%">
      <img src="./assets/memory-5-song.jpeg" width="140" style="border-radius:12px" /><br/>
      <strong>Our Song, Our Story</strong><br/>
      <sub>🎵 Special Song</sub>
    </td>
  </tr>
</table>

---

## 🏗️ Структура проекта

```
Flower Animation/
├── flower.html          # Main entry point
├── flower.css           # All styles, animations & keyframes (~1700 lines)
├── flower.js            # Heart rendering, memory card logic & interactions
├── README.md            # You are here
└── assets/
    ├── hero_banner.png           # README banner image
    ├── memory-1-stargazing.jpeg  # Stargazing memory photo
    ├── memory-2-festival.jpeg    # Festival lights memory photo
    ├── memory-3-note.jpeg        # Handwritten note memory photo
    ├── memory-4-hello.jpeg       # First hello memory photo
    └── memory-5-song.jpeg        # Shared song memory photo
```

---

## 🚀 Запуск

### Что понадобится

Современный браузер — Chrome, Firefox, Safari или Edge.

### Запуск на компьютере

1. **Clone or download** this repository:
   ```bash
   git clone https://github.com/your-username/flores-y-corazones.git
   ```

2. **Open the HTML file** directly in your browser:
   ```bash
   cd "Flower Animation"
   start flower.html        # Windows
   open flower.html         # macOS
   xdg-open flower.html     # Linux
   ```

   Or use any local development server:
   ```bash
   npx serve .
   ```

3. **Interact** — press and hold any floating heart to reveal its memory card.

> **No installation, no dependencies, no build step required.**

---

## 🎨 How It Works

### 🌻 Flower Animation System

Each flower is constructed from nested `<div>` elements styled with CSS `border-radius`, `transform`, and layered `background-image` gradients. The animation system uses:

- **`@keyframes`** for bloom, sway, leaf unfurling, and particle effects
- **`animation-delay`** to stagger growth across flowers for a natural feel
- **`transform-origin`** manipulations for realistic stem-anchored motion
- **CSS `perspective`** on the body for subtle 3D depth

### 💗 Heart Interaction

Hearts are rendered dynamically via JavaScript and positioned using CSS custom properties (`--top`, `--left`, `--size`, `--rotate`). The interaction model:

- **`pointerdown`** opens the memory card near the tapped heart
- **`pointerup` / `pointercancel`** closes it (hold-to-view pattern)
- **Smart positioning** — cards auto-flip above/below and clamp to viewport edges
- **Keyboard support** — `Escape` to close, full tab navigation

### 🪟 Glassmorphic Memory Cards

Cards use `backdrop-filter: blur(20px) saturate(180%)` with semi-transparent backgrounds. Each card displays:

1. A full-width cover photo (`object-fit: cover`, `aspect-ratio: 16/10`)
2. A romantic title with a decorative ✦ prefix
3. A descriptive memory message
4. A full-width close button at the bottom

---

## 🎯 Customization

### Добавление воспоминания

Edit the `memoryData` array in [`flower.js`](./flower.js):

```javascript
{
  id: "your-memory-id",
  title: "Your Memory Title",
  message: "A romantic description of this memory.",
  image: "./assets/your-photo.jpeg",
  variant: "ring",        // "ring" | "solid" | "subtle"
  top: "15%",             // Vertical position of the heart
  left: "40%",            // Horizontal position of the heart
  size: "10vmin",         // Heart bubble size
  rotate: "12deg",        // Tilt angle
  delay: "0.5s"           // Pulse animation delay
}
```

### Варианты сердечек

| Variant | Appearance |
|---------|-----------|
| `ring` | Heart inside a glowing teal ring with soft box-shadow |
| `solid` | Solid orange heart with warm drop-shadow |
| `subtle` | Soft pink translucent heart with gentle glow |

### Adding New Flowers

Flowers are defined in `flower.html` using the `.flower--N` class pattern. To add a pink flower, include the `.flower--pink` modifier class. Each flower needs:
- A `.flower__leafs` group (petals + center + light particles)
- A `.flower__line` (stem + leaf pairs)
- Corresponding CSS keyframes for sway animation

---

## ⚡ Производительность

- All animations are CSS-only — no JavaScript animation loops
- `will-change` is applied sparingly to animated layers
- `backdrop-filter` is GPU-accelerated on supported browsers
- `prefers-reduced-motion` media query disables all animation for accessibility

---

## 📄 Лицензия

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

*Создано с 💖 и магией CSS*

**[⬆ Back to Top](#-flores-y-corazones)**

</div>
