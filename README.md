# 💖 Romantic Birthday Surprise Website (GitHub Pages Ready)

ඔයාගේ ආදරණීය පෙම්වතිය වෙනුවෙන් විශේෂයෙන් හදපු interactive birthday surprise වෙබ් පේජ් එකක්! 

---

## 🌟 මේකෙ අඩංගු දේවල් (Features):

1. **"Do you love me?" ප්‍රශ්නය සහ දුවන "No" බටන් එක:**
   - Cursor එක "No" එක උඩට ගෙනියද්දී හෝ Phone එකෙන් touch කරන්න හදද්දී ඒක ක්ලික් කරන්න බැරි වෙන්න වෙන තැනකට පැනලා දුවනවා. ඒ වගේම විහිලු text ("Catch me if you can! 😆", "Think again! 😜") මාරු වෙනවා.
2. **"Yes" ක්ලික් කල පසු:**
   - Browsers වල autoplay restriction එක බිඳ වැටී පසුබිමෙන් ලස්සන ආදරණීය සින්දුවක් (Romantic background song) ප්ලේ වෙන්න පටන් ගන්නවා.
   - ලස්සන Confetti (මල් වෙඩිල්ලක් වගේ) සහ Floating Hearts display වෙනවා.
3. **Interactive Birthday Cake:**
   - Screen 2 එකේ තියෙන කේක් එකේ තියෙන ඉටිපන්දම (Candle) උඩ click කරලා/tap කරලා නිවන්න (Blow out) පුළුවන්.
4. **Polaroid Memories Gallery:**
   - ඔයාලගෙ දෙන්නගෙ ලස්සන Photos දාන්න පුළුවන් Polaroid photo cards.
5. **Love Letter & Birthday Wish:**
   - හදවතින්ම ලියපු ලස්සන ආදර ලිපියක් සහ Virtual Hugs & Kisses යවන බටන් එකක්.

---

## 🛠️ මේක ඔයාගෙ විස්තර වලට වෙනස් කරගන්නෙ කොහොමද? (How to Customize)

### 1. නම සහ ආදරේ නම වෙනස් කිරීම:
[script.js](file:///Users/disnakainduwara/Desktop/BD%20wish/script.js#L6-L10) ගොනුව විවෘත කර මුලින්ම ඇති කොටස වෙනස් කරන්න:
```javascript
const CONFIG = {
  girlfriendName: "ඔයාගෙ ගර්ල්ගෙ නම", // උදා: "Nethmi", "Kavindi"
  petName: "Babe",                   // එයාට ආදරේට කතා කරන නම (උදා: "චූටි", "බාබි")
  musicFile: "assets/music/romantic-song.mp3",
};
```

### 2. සින්දුවක් දාගන්නා ආකාරය (Background Music):
- ඔයා කැමති ලස්සන ආදරණීය සින්දුවක MP3 ෆයිල් එකක් අරගෙන, ඒකෙ නම `romantic-song.mp3` ලෙස rename කර `assets/music/` ෆෝල්ඩරය ඇතුලට දමන්න.
*(සින්දුවක් නොදැම්මත් default එකක් විදියට ලස්සන music box melody එකක් ක්‍රියාත්මක වේ)*.

### 3. Photos දාගන්නා ආකාරය (Photos Gallery):
- ඔයාලගෙ ලස්සන photos 3ක් `assets/images/` ෆෝල්ඩරයට දමන්න (උදා: `photo1.jpg`, `photo2.jpg`, `photo3.jpg`).
- [index.html](file:///Users/disnakainduwara/Desktop/BD%20wish/index.html#L75-L100) ගොනුව විවෘත කර පින්තූර link වෙනුවට `assets/images/photo1.jpg` ආදී ලෙස සහ යටින් ඇති Captions (පොඩි romantic sentences) වෙනස් කරගන්න.

### 4. Birthday Wish / Love Letter එක වෙනස් කිරීම:
- [index.html](file:///Users/disnakainduwara/Desktop/BD%20wish/index.html#L110-L130) හි `<div class="letter-content">` යටතේ ඇති පණිවිඩය ඔයාගෙම වචන වලින් ලස්සනට ලියන්න.

---

## 🚀 GitHub Pages එකට දමා Link එක හදාගන්නා ආකාරය (Free Hosting):

1. **GitHub වෙත යන්න**: [github.com](https://github.com) එකට ගොස් ඔබගේ account එකට log වෙන්න.
2. **New Repository එකක් හදන්න**:
   - `+` අයිකන් එක ක්ලික් කර **New repository** තෝරන්න.
   - Repository name එකක් දෙන්න (උදා: `happy-birthday` හෝ `for-you`).
   - එය **Public** ලෙස තෝරන්න.
   - **Create repository** ඔබන්න.
3. **Files Upload කරන්න**:
   - `uploading an existing file` ක්ලික් කරන්න.
   - මේ ෆෝල්ඩරයේ ඇති සියලුම files (`index.html`, `style.css`, `script.js` සහ `assets` folder එක) drag & drop කර **Commit changes** ඔබන්න.
4. **GitHub Pages On කරන්න**:
   - Repository එකේ උඩින් ඇති **Settings** ටැබ් එකට යන්න.
   - වම් පැත්තේ menu එකෙන් **Pages** තෝරන්න.
   - **Build and deployment -> Branch** යටතේ `None` වෙනුවට `main` (හෝ `master`) තෝරා **Save** කරන්න.
5. **Link එක ලබාගැනීම**:
   - විනාඩි 1ක් පමණ රැඳී සිට Refresh කල විට උඩින් ඔබේ live link එක දිස්වේ:
     👉 `https://your-username.github.io/happy-birthday/`
   - මේ link එක WhatsApp එකෙන් හෝ message එකකින් ඇයට යවන්න! ❤️
