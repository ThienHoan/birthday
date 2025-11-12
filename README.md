# 🎂 Birthday Website - Made with Love 💕

A special interactive birthday website with beautiful animations, photo gallery, music, and heartfelt wishes!

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen.svg)](https://username.github.io/birthday/)
[![Made with Love](https://img.shields.io/badge/made%20with-❤️-red.svg)](https://github.com/username/birthday)

> **Note:** Dành riêng cho sinh nhật đặc biệt! 🎉

## 📋 Tính năng

- 🔐 **Màn hình đăng nhập**: Bảo vệ bằng mật khẩu
- 🎊 **Hiệu ứng đẹp mắt**: Confetti, particles, animations
- 📸 **Slideshow ảnh**: Trình chiếu ảnh kỷ niệm
- 🎵 **Nhạc nền**: Tự động phát nhạc sinh nhật
- 💌 **Lời chúc**: 6 lời chúc đặc biệt trong các card đẹp
- ⏰ **Timeline**: Hành trình tình yêu
- ✨ **Nhiều hiệu ứng**: GSAP animations, AOS scroll effects

## 🚀 Hướng dẫn sử dụng

### 1. Cấu hình cơ bản

Mở file `script.js` và chỉnh sửa phần CONFIG:

```javascript
const CONFIG = {
    password: '12112024',        // Đổi mật khẩu (ví dụ: ngày sinh ddmmyyyy)
    yourName: 'Anh yêu',        // Tên của bạn
    herName: 'Em yêu',          // Tên của bạn gái
    typedMessages: [             // Các tin nhắn sẽ được gõ ra
        'Chào em, người yêu của anh! 💕',
        'Hôm nay là một ngày đặc biệt...',
        // ... Thêm tin nhắn của bạn
    ]
};
```

### 2. Thêm ảnh của bạn

Trong file `index.html`, tìm phần `<!-- Photo Gallery Section -->` và thay thế các URL ảnh:

```html
<img src="https://images.unsplash.com/..." alt="Memory 1">
```

Thay bằng ảnh của bạn:
- Có thể dùng link ảnh online (Imgur, Google Photos...)
- Hoặc đặt ảnh trong folder và dùng đường dẫn: `src="images/photo1.jpg"`

### 3. Thêm nhạc nền

**Cách 1: Tải nhạc về**
1. Tải file nhạc (MP3) về máy
2. Đổi tên thành `birthday-music.mp3`
3. Đặt file trong cùng folder với `index.html`

**Cách 2: Dùng link online**
```html
<audio id="bgMusic" loop>
    <source src="https://link-to-your-music.mp3" type="audio/mpeg">
</audio>
```

Gợi ý nhạc miễn phí:
- https://pixabay.com/music/
- https://www.bensound.com/

### 4. Chỉnh sửa lời chúc

Tìm phần `<!-- Wishes Section -->` trong `index.html` và sửa nội dung:

```html
<div class="wish-card">
    <div class="wish-icon">
        <i class="fas fa-heart"></i>  <!-- Đổi icon -->
    </div>
    <h3 class="wish-title">Tiêu đề của bạn</h3>
    <p class="wish-content">
        Nội dung lời chúc của bạn...
    </p>
</div>
```

## 🌐 Cách đưa lên mạng (Deploy)

### Phương án 1: GitHub Pages (MIỄN PHÍ - Đề xuất)

1. **Tạo tài khoản GitHub** (nếu chưa có): https://github.com
2. **Tạo repository mới**:
   - Click nút "New repository"
   - Đặt tên: `birthday` (hoặc tên khác)
   - Chọn "Public"
3. **Upload files**:
   - Click "uploading an existing file"
   - Kéo thả tất cả files vào
   - Click "Commit changes"
4. **Bật GitHub Pages**:
   - Vào Settings → Pages
   - Source: chọn "main" branch
   - Click Save
5. **Lấy link**: Đợi 1-2 phút, link sẽ là:
   ```
   https://username.github.io/birthday/
   ```

### Phương án 2: Netlify (MIỄN PHÍ)

1. Vào https://netlify.com và đăng ký
2. Kéo thả folder vào trang web
3. Netlify sẽ cho bạn link ngay lập tức!

### Phương án 3: Vercel (MIỄN PHÍ)

1. Vào https://vercel.com và đăng ký
2. Import project từ GitHub hoặc upload trực tiếp
3. Deploy và nhận link!

## 📱 Tùy chỉnh cho mobile

Website đã responsive sẵn! Nhưng bạn có thể test:
- Mở Chrome DevTools (F12)
- Click icon Mobile/Tablet
- Test trên các kích thước màn hình

## 🎨 Tùy chỉnh màu sắc

Mở `styles.css` và sửa phần `:root`:

```css
:root {
    --primary-color: #ff6b9d;      /* Màu hồng chính */
    --secondary-color: #c44569;    /* Màu hồng đậm */
    --accent-color: #ffa502;       /* Màu nhấn */
    /* ... */
}
```

## 🐛 Xử lý lỗi thường gặp

### Nhạc không tự động phát?
- Đây là giới hạn của trình duyệt
- User phải click một lần vào trang web
- Hoặc click nút nhạc ở góc dưới bên phải

### Ảnh không hiển thị?
- Kiểm tra đường dẫn ảnh
- Đảm bảo ảnh online có thể truy cập
- Nếu dùng ảnh local, đặt trong folder `images/`

### Mật khẩu không hoạt động?
- Kiểm tra lại trong `script.js`
- Đảm bảo không có space thừa
- Phân biệt chữ hoa/thường

## 📚 Thư viện đã sử dụng

- **GSAP**: Animation mượt mà
- **Particles.js**: Hiệu ứng hạt bay
- **Canvas Confetti**: Pháo giấy
- **Swiper.js**: Slideshow ảnh
- **Typed.js**: Hiệu ứng gõ chữ
- **AOS**: Animate on scroll
- **Sweet Alert 2**: Popup đẹp
- **Font Awesome**: Icons

## 💡 Ý tưởng mở rộng

1. **Thêm video**: Nhúng video từ YouTube
2. **Countdown**: Đếm ngược đến sinh nhật
3. **Quiz**: Trắc nghiệm về hai người
4. **Guestbook**: Cho bạn bè viết lời chúc
5. **Mini game**: Thêm game nhỏ vui vui

## ❤️ Credits

Made with love by [Your Name]

## 📞 Hỗ trợ

Nếu cần giúp đỡ, hãy:
1. Đọc kỹ README này
2. Check console (F12) để xem lỗi
3. Google lỗi cụ thể

---

**Chúc bạn thành công! 🎉**
