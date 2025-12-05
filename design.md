# Fitness Coach Pro - Tasarım Dokümanı

## Tasarım Felsefesi

### Renk Paleti
- **Ana Renk**: Derin lacivert (#1a365d) - Profesyonellik ve güven
- **İkincil Renk**: Canlı turuncu (#ff6b35) - Enerji ve motivasyon
- **Arka Plan**: Açık gri (#f7fafc) - Temiz ve sade
- **Metin**: Koyu gri (#2d3748) - Okunabilirlik
- **Başarılı**: Yeşil (#38a169) - İlerleme ve başarı
- **Uyarı**: Sarı (#d69e2e) - Dikkat gerektiren durumlar
- **Hata**: Kırmızı (#e53e3e) - Sorun ve aksiyon gerekenler

### Tipografi
- **Başlık Fontu**: Inter Bold - Modern ve güçlü
- **Gövde Fontu**: Inter Regular - Temiz ve okunabilir
- **Veri Fontu**: JetBrains Mono - Sayısal veriler için
- **Font Boyutları**: 
  - Ana başlık: 32px
  - Alt başlık: 24px
  - Gövde: 16px
  - Altbilgi: 14px

### Görsel Dil
- **Minimalist Yaklaşım**: Gereksiz öğelerden arınmış sade tasarım
- **İkonografi**: Dolgun ikonlar, anlamlı ve sezgisel
- **Boşluk Kullanımı**: Bol beyaz alan, odak noktası oluşturma
- **Gölge ve Derinlik**: Subtil gölge efektleri, hiyerarşi oluşturma

## Görsel Efektler ve Animasyonlar

### Kullanılacak Kütüphaneler
- **Anime.js**: Buton animasyonları, kart geçişleri
- **ECharts.js**: İnteraktif veri görselleştirmeleri
- **p5.js**: Arka plan efektleri ve partikül sistemleri
- **Splide.js**: Görsel karuseller ve slayt gösterileri
- **Matter.js**: Fizik tabanlı animasyonlar

### Animasyon Türleri
- **Giriş Animasyonları**: Sayfa yüklenince yukarıdan aşağıya kaydırma
- **Kart Hover Efektleri**: Hafif yükselme ve gölge artırma
- **Buton Tıklamaları**: Basma ve geri sıçrama efekti
- **Veri Geçişleri**: Grafiklerde yumuşak geçiş animasyonları
- **Yükleme Animasyonları**: Dairesel ilerleme çubukları

### Arka Plan Efektleri
- **Degrade Arka Plan**: Sabit mavi-turuncu degrade
- **Partikül Sistemi**: Hafif hareket eden noktalar
- **Parallax Efekt**: Kaydırma sırasında derinlik hissi
- **Sıvı Efekt**: Arka planda yavaş hareket eden formlar

## Bileşen Tasarımı

### Dashboard Kartları
- **Yuvarlak Köşeler**: 12px border-radius
- **Gölgeler**: Çok katmanlı yumuşak gölge
- **İkonlar**: 48px boyutunda, renkli arka plan
- **Veri Gösterimi**: Büyük sayılar, küçük etiketler

### Takvim Bileşeni
- **Aylık Görünüm**: Grid düzeni, renkli durum göstergeleri
- **Günlük Hücreler**: Yuvarlak seçim, mini ikonlar
- **Etkinlik İşaretleri**: Renkli noktalar ve sayılar
- **Gezinti**: Ok butonları, bugün butonu

### Grafik ve İstatistikler
- **Çizgi Grafikleri**: İnce çizgiler, nokta işaretleyiciler
- **Bar Grafikleri**: Yuvarlak uçlar, degrade dolgular
- **Daire Grafikleri**: Merkez boşluk, animasyonlu dolma
- **Renk Şeması**: Mavi-turuncu tonlar, düşük doygunluk

### Form Elemanları
- **Giriş Alanları**: İçgüdüsel etiketler, yuvarlak köşeler
- **Butonlar**: Dolgu renkleri, hover efektleri
- **Seçim Kutuları**: Modern tasarım, animasyonlu işaretler
- **Açılır Menüler**: Yumuşak açılma, arama özelliği

## Sayfa Düzenleri

### Ana Dashboard
- **Üst Navigasyon**: Logo, arama, kullanıcı profili
- **Sol Yan Panel**: Üye listesi, filtreler, hızlı erişim
- **Ana İçerik**: Takvim, istatistik kartları, grafikler
- **Sağ Yan Panel**: Bildirimler, kısayollar, ayarlar

### Üye Detay Sayfası
- **Profil Başlığı**: Fotoğraf, isim, hedefler, ilerleme
- **İlerleme Alanı**: Zaman çizelgeleri, karşılaştırmalar
- **Görev Listesi**: Aktif ve tamamlanmış görevler
- **İletişim Paneli**: Mesajlar, notlar, tarihçe

### Raporlama Sayfası
- **Filtre Paneli**: Tarih, üye, metrik seçenekleri
- **Grafik Alanı**: Büyük görselleştirme alanı
- **Veri Tablosu**: Detaylı sayısal veriler
- **Dışa Aktarma**: PDF, Excel, CSV seçenekleri

## Responsive Tasarım

### Masaüstü (1200px+)
- Tam özellikli üç sütun düzeni
- Büyük grafikler ve detaylı veriler
- Fare ile gelişmiş etkileşimler
- Çoklu pencere desteği

### Tablet (768px - 1199px)
- İki sütunlu optimize düzen
- Dokunmatik dostu butonlar
- Yatay modda tam ekran grafikler
- Kaydırma ile gezinme

### Mobil (320px - 767px)
- Tek sütunlu dikey düzen
- Büyük dokunmatik hedefler
- Aşağıya doğru kaydırma
- Temel özellikler odaklı

## Erişilebilirlik

### WCAG Uyumluluğu
- **Kontrast Oranı**: En az 4.5:1
- **Font Boyutları**: Minimum 16px
- **Buton Boyutları**: Minimum 44px
- **Renk Körü Dostu**: Renk dışı göstergeler

### Klavye Navigasyonu
- **Tab Sırası**: Mantıklı akış
- **Kısayollar**: Önemli işlemler için
- **Fokus Göstergesi**: Açık görsel geri bildirim
- **Erişilebilir Adlar**: Ekran okuyucu dostu

## Performans Optimizasyonu

### Görsel Optimizasyon
- **WebP Formatı**: Küçük dosya boyutları
- **Lazy Loading**: Görünür alana göre yükleme
- **Responsive Görsel**: Cihaza göre boyut
- **Sıkıştırma**: Kayıpsız optimizasyon

### Animasyon Performansı
- **GPU Hızlandırma**: Transform ve opacity kullanımı
- **60 FPS**: Akıcı animasyonlar
- **Düşük Güç Modu**: Basitleştirilmiş efektler
- **İptal Etme**: Gereksiz animasyon durdurma

## Marka Kimliği

### Logo ve İkonografi
- **Modern Simgeler**: Fitness temalı ikonlar
- **Tutarlı Stil**: Tüm uygulamada aynı görsel dil
- **Ölçeklenebilirlik**: Vektör formatları
- **Renk Uyumu**: Marka renkleriyle uyum

### Görsel Tutarlılık
- **Standart Ölçüler**: 8px grid sistemi
- **Tutarlı Boşluklar**: Düzenli aralıklar
- **Aynı Gölge Stili**: Tek tip gölge efektleri
- **Tek Tip İkon Stili**: Dolgun ve modern