# 🌤️ LeanVueWeatherApp - Weather Application

แอปพลิเคชันพยากรณ์อากาศที่แสดงรายละเอียดสภาพอากาศปัจจุบัน ข้อมูลย้อนหลัง 24 ชั่วโมง และการพยากรณ์ล่วงหน้า 24 ชั่วโมง โดยดึงข้อมูลจาก Weather API ตามตำแหน่งที่ผู้ใช้ค้นหาหรือพิกัดปัจจุบัน

---

## 📑 สารบัญ
1. [รายละเอียดโจทย์และความต้องการ (Requirements)](#1-รายละเอียดโจทย์และความต้องการ-requirements)
2. [เทคโนโลยีและโครงสร้างโปรเจกต์ (Tech Stack & Architecture)](#2-เทคโนโลยีและโครงสร้างโปรเจกต์-tech-stack--architecture)
3. [ขั้นตอนการพัฒนาทีละขั้นตอน (Implementation Steps)](#3-ขั้นตอนการพัฒนาทีละขั้นตอน-implementation-steps)
4. [ขั้นตอนการติดตั้งและทดสอบบน WSL (WSL Setup & Testing Guide)](#4-ขั้นตอนการติดตั้งและทดสอบบน-wsl-wsl-setup--testing-guide)
5. [รายการทดสอบระบบ (Testing Checklist)](#5-รายการทดสอบระบบ-testing-checklist)
6. [ข้อควรระวังและเทคนิคการใช้งานบน WSL (WSL Tips & Troubleshooting)](#6-ข้อควรระวังและเทคนิคการใช้งานบน-wsl-wsl-tips--troubleshooting)

---

## 1. รายละเอียดโจทย์และความต้องการ (Requirements)

### 🎯 เป้าหมายหลัก (Core Objectives)
สร้าง Weather Web Application เพื่อแสดงข้อมูลสภาพอากาศตามสถานที่ที่ผู้ใช้งานระบุ โดยเชื่อมต่อกับผู้ให้บริการข้อมูลภายนอก เช่น [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api)

### 📋 ฟังก์ชันที่ต้องมี (Core Requirements)
1. **Location Input**: มีช่อง Input ให้ผู้ใช้พิมพ์ค้นหาชื่อเมือง/สถานที่ได้
2. **Current Weather Details**: แสดงข้อมูลสภาพอากาศปัจจุบัน ได้แก่:
   - อุณหภูมิ (Temperature: °C หรือ °F)
   - ความเร็วลม (Wind Speed)
   - โอกาสที่จะเกิดฝน (Likelihood of Rain / Precipitation Probability)
   - สภาพอากาศโดยรวม (General Weather เช่น Sunny, Raining, Cloudy ฯลฯ พร้อมไอคอน)
3. **24-Hour Periods (Past & Future)**:
   - ข้อมูลสภาพอากาศย้อนหลัง 24 ชั่วโมง (Previous 24 hours)
   - ข้อมูลสภาพอากาศพยากรณ์ล่วงหน้า 24 ชั่วโมง (Future 24 hours)
4. **Refresh Weather**: มีปุ่มสำหรับกด Refresh เพื่ออัปเดตข้อมูลสภาพอากาศล่าสุดได้ทันที

### ⭐ ฟังก์ชันเสริมขั้นสูง (Stretch Goals)
1. **Interactive Animations**: นำ Animation Library (เช่น Framer Motion, Vue Transition หรือ CSS Keyframe Animations) มาสร้างความลื่นไหลขณะโหลดข้อมูล (Skeleton Loading) หรือการแสดงผลการ์ดสภาพอากาศ
2. **Auto Geolocation**: ตรวจจับพิกัดปัจจุบันของผู้ใช้ (User's Current Location) ผ่าน Browser Geolocation API เพื่อแสดงผลสภาพอากาศตำแหน่งปัจจุบันเป็นค่าเริ่มต้นทันทีเมื่อเปิดเว็บ

---

## 2. เทคโนโลยีและโครงสร้างโปรเจกต์ (Tech Stack & Architecture)

### 🛠️ แนะนำ Tech Stack
- **Frontend Framework**: Vue 3 (Composition API + `<script setup>`)
- **Build Tool**: Vite (รวดเร็ว เหมาะกับการรันบน WSL)
- **Styling**: Tailwind CSS หรือ Modern Vanilla CSS (Glassmorphism, Dark/Light Mode)
- **API Provider**: Visual Crossing Weather API (หรือ Open-Meteo / OpenWeatherMap)
- **HTTP Client**: Axios หรือ Native `fetch` API
- **Icons**: Lucide Vue Next หรือ Weather Icons

### 📁 ตัวอย่างโครงสร้างโฟลเดอร์ที่แนะนำ (Project Structure)
```text
LeanVueWeatherApp/
├── public/
├── src/
│   ├── assets/             # รูปภาพ, ไฟล์สไตล์ CSS ทั่วไป
│   ├── components/         # คอมโพเนนต์ย่อย
│   │   ├── SearchBar.vue          # กล่องค้นหาและปุ่ม Geolocation
│   │   ├── CurrentWeather.vue     # การ์ดแสดงสภาพอากาศปัจจุบัน
│   │   ├── HourlyForecast.vue     # แถบแสดงพยากรณ์ล่วงหน้า 24 ชม.
│   │   ├── HistoryForecast.vue    # แถบแสดงสภาพอากาศย้อนหลัง 24 ชม.
│   │   ├── WeatherCard.vue        # การ์ดข้อมูลสภาพอากาศย่อย
│   │   └── LoadingSkeleton.vue    # Animation ตอนกำลังโหลดข้อมูล
│   ├── services/           # Service สำหรับเรียก API
│   │   └── weatherService.js      # ฟังก์ชัน Fetch ข้อมูลจาก Visual Crossing API
│   ├── utils/              # Helper functions (แปลงอุณหภูมิ, จัดรูปแบบเวลา)
│   │   └── formatters.js
│   ├── App.vue             # Root Component รวม layout และ State กลาง
│   └── main.js             # Entry Point ของ Vue App
├── .env.example            # ตัวอย่างการตั้งค่า Environment Variables
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## 3. ขั้นตอนการพัฒนาทีละขั้นตอน (Implementation Steps)

### ขั้นตอนที่ 1: เตรียม API Key
1. สมัครสมาชิกที่ [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api) (มี Free tier 1,000 records/วัน)
2. ไปที่แดชบอร์ดเพื่อคัดลอก **API Key**
3. สร้างไฟล์ `.env.local` ในโปรเจกต์:
   ```env
   VITE_WEATHER_API_KEY=your_visual_crossing_api_key_here
   ```

### ขั้นตอนที่ 2: เริ่มต้นสร้างโปรเจกต์ Vue ด้วย Vite
```bash
# สร้างโปรเจกต์ Vue 3 (รันบน WSL Terminal)
npm create vite@latest . -- --template vue

# ติดตั้ง Dependencies
npm install
npm install axios lucide-vue-next
```

### ขั้นตอนที่ 3: สร้าง Weather Service (`src/services/weatherService.js`)
สร้างฟังก์ชันสำหรับดึงข้อมูลสภาพอากาศปัจจุบัน, ข้อมูล 24 ชั่วโมงย้อนหลัง และ 24 ชั่วโมงล่วงหน้า:
```javascript
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

export async function fetchWeatherData(location) {
  // ดึงข้อมูลย้อนหลัง 1 วัน และล่วงหน้า 1 วัน เพื่อครอบคลุม 24 ชม. ก่อนหน้าและถัดไป
  const response = await fetch(
    `${BASE_URL}/${encodeURIComponent(location)}?unitGroup=metric&include=hours,current&key=${API_KEY}&contentType=json`
  );
  if (!response.ok) {
    throw new Error('ไม่พบข้อมูลสถานที่ หรือเกิดข้อผิดพลาดจาก API');
  }
  return await response.json();
}
```

### ขั้นตอนที่ 4: พัฒนา UI Components
1. **SearchBar**: ช่องค้นหาพร้อม Event `submit` และปุ่มดึงพิกัด Geolocation
2. **CurrentWeather**: แสดงอุณหภูมิปัจจุบัน, คำอธิบายสภาพอากาศ, โอกาสเกิดฝน (`precipprob`), ความเร็วลม (`windspeed`), ความชื้น ฯลฯ
3. **24-Hour Past & Future Forecast**: จัดกลุ่มข้อมูลชั่วโมง (`hours`) แยกเป็นช่วง 24 ชั่วโมงที่ผ่านมา และ 24 ชั่วโมงถัดไป แสดงผลเป็น Scrollable Carousel หรือ Chart
4. **Refresh Button**: ปุ่มกดเรียกฟังก์ชัน Fetch ข้อมูลใหม่อีกครั้ง พร้อมไอคอนหมุนขณะกำลังโหลด

### ขั้นตอนที่ 5: จัดการ State & Error Handling ใน `App.vue`
- จัดการ `isLoading`, `errorMessage`, `weatherData`, `searchQuery`
- ใช้ `navigator.geolocation.getCurrentPosition()` ใน `onMounted()` สำหรับดึงสภาพอากาศตำแหน่งผู้ใช้เริ่มต้น

---

## 4. ขั้นตอนการติดตั้งและทดสอบบน WSL (WSL Setup & Testing Guide)

WSL (Windows Subsystem for Linux) ช่วยให้คุณรันสภาพแวดล้อม Linux บน Windows ได้อย่างสมบูรณ์ เพื่อประสิทธิภาพที่ดีที่สุด ให้ทำตามขั้นตอนนี้:

### 1️⃣ ตรวจสอบและติดตั้ง Node.js บน WSL
เปิด **WSL Terminal** (เช่น Ubuntu):
```bash
# อัปเดตแพ็กเกจระบบ
sudo apt update && sudo apt upgrade -y

# ตรวจสอบว่ามี Node.js และ npm หรือยัง
node -v
npm -v

# หากยังไม่มี แนะนำติดตั้งผ่าน nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
nvm install --lts
nvm use --lts
```

### 2️⃣ เข้าสู่โฟลเดอร์โปรเจกต์ใน WSL
> ⚠️ **คำแนะนำสำคัญ**: ควรเก็บโค้ดไว้ในพาธของ Linux (เช่น `/home/nutthakit/projects/...`) หลีกเลี่ยง `/mnt/c/...` เพื่อความเร็วในการ build และ File Watching ที่เสถียร

```bash
cd /home/nutthakit/projects/leaningnodejs/LeanVueWeatherApp
```

### 3️⃣ ติดตั้ง Dependencies
```bash
npm install
```

### 4️⃣ รัน Dev Server บน WSL
เพื่อให้สามารถเปิดหน้าเว็บจาก Browser บน Windows ได้อย่างราบรื่น ให้ระบุ flag `--host`:
```bash
npm run dev -- --host
```
ผลลัพธ์จะแสดง URL:
```text
  VITE v5.x.x  ready in 300 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://172.xx.xx.xx:5173/
```

### 5️⃣ เปิดดูผลลัพธ์บน Windows Browser
- เปิดเว็บเบราว์เซอร์บน Windows (Chrome, Edge, Firefox)
- เข้าไปที่: `http://localhost:5173`

---

## 5. รายการทดสอบระบบ (Testing Checklist)

| หมวดหมู่ | กรณีทดสอบ (Test Case) | ผลลัพธ์ที่คาดหวัง (Expected Result) | ผ่าน/ไม่ผ่าน |
| :--- | :--- | :--- | :---: |
| **Search Input** | 1. พิมพ์ชื่อเมืองที่ถูกต้อง (เช่น `Bangkok`, `Tokyo`) | โหลดข้อมูลสำเร็จ แสดงสภาพอากาศตรงกับเมืองที่ค้นหา | ⬜ |
| | 2. ค้นหาด้วยชื่อเมืองที่ไม่มีอยู่จริง | แสดงข้อความแจ้งเตือน Error ชัดเจน ไม่ทำให้แอปแครช | ⬜ |
| | 3. กดค้นหาโดยไม่พิมพ์ข้อความ (Empty Input) | มีการ Validate แจ้งเตือนให้กรอกข้อมูล | ⬜ |
| **Current Weather** | 4. แสดงค่าอุณหภูมิ, ลม, โอกาสเกิดฝน, สภาพอากาศ | ตัวเลขและสถานะตรงกับข้อมูล API หน่วยแสดงผลถูกต้อง | ⬜ |
| **24-Hour Periods** | 5. ตรวจสอบข้อมูลย้อนหลัง 24 ชั่วโมง (Past 24h) | แสดงเวลาและสภาพอากาศของ 24 ชั่วโมงที่ผ่านมาได้ถูกต้อง | ⬜ |
| | 6. ตรวจสอบข้อมูลล่วงหน้า 24 ชั่วโมง (Future 24h) | แสดงเวลาและสภาพอากาศของ 24 ชั่วโมงข้างหน้าได้ถูกต้อง | ⬜ |
| **Refresh** | 7. กดปุ่ม Refresh | ข้อมูลถูกดึงใหม่ และมีไอคอนหรือสถานะ Loading หมุน | ⬜ |
| **Geolocation** | 8. ยอมรับ Permission การเข้าถึงตำแหน่ง (Allow) | แสดงสภาพอากาศของตำแหน่งปัจจุบันโดยอัตโนมัติ | ⬜ |
| | 9. ปฏิเสธ Permission การเข้าถึงตำแหน่ง (Block) | แอปไม่พัง และ fallback ให้ผู้ใช้พิมพ์ค้นหาเองได้ | ⬜ |
| **Responsive** | 10. ทดสอบบนหน้าจอขนาด Mobile และ Desktop | Layout จัดวางสวยงาม อ่านง่าย ไม่ตกขอบ | ⬜ |

---

## 6. ข้อควรระวังและเทคนิคการใช้งานบน WSL (WSL Tips & Troubleshooting)

1. **ไม่สามารถเปิด `localhost:5173` จาก Windows ได้:**
   - ตรวจสอบว่ารัน Vite ด้วย flag `--host` เช่น `npm run dev -- --host`
   - หรือเพิ่มใน `vite.config.js`:
     ```javascript
     export default defineConfig({
       server: {
         host: true,
         port: 5173,
       }
     })
     ```

2. **การเปิดแก้ไขโค้ดด้วย VS Code จาก WSL:**
   - ใน WSL Terminal ให้พิมพ์:
     ```bash
     code .
     ```
   - VS Code บน Windows จะเปิดขึ้นมาและเชื่อมต่อกับ WSL ผ่าน Remote Extension โดยอัตโนมัติ

3. **ความปลอดภัยของ API Key:**
   - ห้าม commit ไฟล์ `.env.local` หรือ API Key ขึ้น Git
   - เพิ่ม `.env.local` ลงในไฟล์ `.gitignore` เสมอ

---

💡 **ผู้จัดทำ**: *LeanVueWeatherApp Team*

https://roadmap.sh/projects/weather-app
