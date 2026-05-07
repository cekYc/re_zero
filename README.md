# Re:Zero - Karakter Arşivi ve Mini Oyunlar 🎮

Modern, modüler ve yüksek performanslı bir Re:Zero karakter veritabanı ve oyun platformu. Bu proje, kullanıcıların Re:Zero evrenindeki karakterleri öğrenmesi, ezberlemesi ve çeşitli oyun modlarıyla bilgilerini test etmesi için tasarlanmıştır. 

## 🌟 Özellikler

Uygulama 5 ana bölümden oluşmaktadır:

1. **🃏 Profil Kartları (Veritabanı)**
   - 53 farklı karakterin yer aldığı detaylı arama ve filtreleme sistemi.
   - Karakterleri İsme, Tarafa (Camp), Arca, Irka ve Cinsiyete göre anında filtreleyebilirsiniz.
   - Glassmorphism tasarımı ve modern mikro-animasyonlar.

2. **🎴 Flashcard Modu**
   - Karakterleri ezberlemek için ideal 3D çift taraflı kart sistemi.
   - Kartları karıştırabilir ve ilerlemenizi takip edebilirsiniz.

3. **🧠 Quiz Modu**
   - Karakterlerin özellikleri (Irk, Element, Arc, Taraf vb.) üzerine rastgele sorular.
   - Anlık başarı oranınızı ve doğru/yanlış istatistiklerini takip etme.

4. **🧩 Eşleştirme Modu**
   - Sol taraftaki karakterleri, sağ taraftaki rastgele özelliklerle eşleştirme oyunu.
   - Hata engelleme algoritması ile aynı değere sahip özellikler (Örn: Birden fazla "İnsan" ırkı) sorunsuz çalışır.

5. **👤 Gölge Tahmini (Yeni)**
   - Karakterlerin bulanıklaştırılmış ve karartılmış silüetlerinden kim olduklarını tahmin etmeye çalıştığınız zorlu oyun modu.

## 🚀 Teknolojiler ve Mimari

Bu proje tamamen güncel ve endüstri standardı teknolojiler ile sıfırdan yazılmıştır:

- **Framework:** React 18
- **Build Aracı:** Vite (Esbuild ile ultra hızlı derleme)
- **Dil:** TypeScript (Tip güvenliği ve hata minimizasyonu)
- **Routing:** React Router v6
- **Animasyonlar:** Framer Motion
- **İkonlar:** Lucide React
- **Tasarım:** Vanilla CSS (CSS Variables, Glassmorphism, Responsive Design)
- **Deployment:** Vercel (Tam uyumlu, `vercel.json` ile client-side routing desteği)

## 🛠️ Kurulum ve Çalıştırma

Projeyi lokalinizde çalıştırmak için bilgisayarınızda [Node.js](https://nodejs.org/) kurulu olmalıdır.

1. Bağımlılıkları yükleyin:
   ```bash
   cd rezero-web
   npm install
   ```

2. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```

3. Üretime (Production) hazırlamak için derleyin:
   ```bash
   npm run build
   ```

## 🌐 Vercel'de Yayınlama (Deployment)

Proje Vercel'de tek tıkla yayınlanmaya hazır şekilde tasarlanmıştır:
1. Bu projeyi bir GitHub reposuna yükleyin.
2. Vercel dashboard'undan yeni proje ekle diyerek bu repoyu seçin.
3. Framework Preset olarak otomatik `Vite` seçilecektir.
4. **Deploy** butonuna tıklayın. `vercel.json` dosyası sayesinde React Router yönlendirmeleri de kusursuz çalışacaktır.

---
*Not: Karakter görselleri `public/fotolar` klasörü içerisinde `webp` ve `jpg` formatlarında tutulmakta olup, akıllı bir fallback sistemi (görsel yüklenemediğinde sıradaki formata geçiş) ile desteklenmektedir.*
