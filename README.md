# Loyiha nomi

Logistik kompaniya uchun ishga kirish test proekti

## Tavsifi
Loyihada - kirish, asosiy dashboard va yuk haqidagi informatsiya pagelaridan iborat.

## Funksionalliklar
- Jami yuklar, faol, yo'lda, yetkazilgan, bekor qilingan statuslardan iborat
- Yuklar haqida jadval shakllanadi (real backendda search, date, filter ishlaydi)
- Umumiy loyihada tungi rejm, ranglarni moslashtirish, tillarni o'zgartirish funksialari ishlaydi
- Har bir yuk haqida o'zgartirilgan statusni tarixini ko'rish funksiyasi ishlaydi
- Har bir yuk haqida to'liq malumotni bilish uchun uning ustiga bosish kifoya qiladi
- Role orqali statusni o'zgartirish funksiyasi ochiladi yoki ochilmaydi

## O'rnatish
cmd yoki bash qora oynasiga kiring
```git clone https://github.com/NurzodMardiyev/test.git```
comandasini bering!
```npm install``` comondasi orqali node modulesni yuklab olasiz va loyihaga
```npm start``` run berasiz.

## Muhim
Agar Jadval malumotlari yuklanmasdan loading bo'lib tursa hoxlagan buttonni bosish jadvalni yuklaydi.
Bu xatolik emas backenddan emas jsondan malumot kelganligi uchun shunaqa bo'ladi
Yuk informatsiya pagega o'tkanizdan keyin loading bo'lib qolda orqaga tugmasini bosvorishingiz mumkin.
Bu ham xatolikmas jsondan kelgani uchun Sababi asinxron sinxron yuklanishda
