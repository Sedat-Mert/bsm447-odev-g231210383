# Spor Ürünleri

Bu uygulamayı BSM447 Mobil Uygulama Geliştirme dersi dönem
ödevim kapsamında React Native ve Expo kullanarak geliştirdim.

## Öğrenci Bilgilerim

- Ad Soyad: Sedat Mert
- Öğrenci Numarası: G231210383
- Konu: K03 — Online Mağaza
- Varyant: d — Spor malzemeleri
- Ek Kural: 9 — Paylaş

## Uygulama Hakkında

Uygulamamda DummyJSON API üzerinden spor malzemelerini
listeliyorum. Ürünleri arama, detaylarını inceleme,
kaydetme ve paylaşma özelliklerini ekledim.

Uygulamayı Ürünler, Ürün Detayı ve Kaydedilenler olmak
üzere üç ekranla hazırladım.

## Eklediğim Özellikler

### Ürün Listesi

- Ürün verilerini fetch ve useEffect kullanarak API'den alıyorum.
- Ürünlerin görsellerini, adlarını ve fiyatlarını FlatList ile gösteriyorum.
- Büyük/küçük harfe duyarsız arama yapılmasını sağladım.
- Arama metnini tek dokunuşla silmek için temizleme düğmesi ekledim.
- Listeyi aşağı çekerek yenileme özelliği ekledim.
- Veri alınırken yüklenme göstergesi, hata durumunda tekrar deneme düğmesi gösteriyorum.

### Ürün Detayı

- Seçilen ürünü route.params üzerinden detay ekranına aktarıyorum.
- Ürün görsellerini, açıklamasını, markasını, puanını, stok bilgisini ve yorumlarını gösteriyorum.
- İndirimli fiyatı hesaplayıp eski fiyatı üzeri çizili olarak gösteriyorum.
- Stok miktarı 10'dan az olan ürünlere stok uyarısı ekledim.
- Ürünü kaydetme ve kaydedilenlerden kaldırma özelliklerini ekledim.
- Yanlışlıkla kaldırmayı önlemek için kaldırma işleminden önce onay istiyorum.

### Kaydedilenler

- Kaydettiğim ürünleri ayrı bir sekmede listeliyorum.
- Listedeki bir ürüne dokunarak detay ekranına geçebiliyorum.
- Kayıt olmadığında “Henüz kayıt yok.” mesajını gösteriyorum.
- Uygulama kapatılıp açıldığında kayıtların korunmasını sağladım.

## Ek Kuralım — Paylaş

Bana atanan 9 numaralı ek kural için ürün detayına Paylaş
düğmesi ekledim. Bu düğmeyle ürünün adını, açıklamasını,
indirimli fiyatını ve bağlantısını telefonun paylaşım
menüsü üzerinden paylaşabiliyorum.

Ürün bağlantısı olarak DummyJSON'un ilgili ürüne ait
veri adresini kullanıyorum.

## Kalıcı Veri Yöntemim

Kaydedilen ürünleri AsyncStorage ile cihazda JSON
biçiminde saklıyorum.

Kullandığım depolama anahtarı:

`@g231210383/saved-products/v1`

Kaydetme ve kaldırma işlemlerinde depolamayı güncelliyorum.
Uygulama yeniden açıldığında kayıtları okuyarak listeye yüklüyorum.

## Kullandığım Teknolojiler

- React Native
- Expo
- React Navigation — Bottom Tabs ve Native Stack
- AsyncStorage
- Fetch API
- React Native Share ve Alert

## Kullandığım API

https://dummyjson.com/products/category/sports-accessories

Ürün verilerini uygulama çalışırken bu adresten alıyorum.
Ürün adlarını, açıklamalarını ve yorumlarını Türkçeleştirdim.

## Kurulum ve Çalıştırma

Projeyi indirmek ve çalıştırmak için aşağıdaki komutları kullanıyorum.

```bash
git clone https://github.com/Sedat-Mert/bsm447-odev-g231210383.git
cd bsm447-odev-g231210383
npm ci
npx expo start --go
```

Telefon ve bilgisayar aynı ağdayken QR kodunu Expo Go ile
açarak uygulamayı çalıştırıyorum. Ürün verilerini almak
için internet bağlantısı gerekiyor.

## Proje Kontrolü

Projenin Expo ile uyumluluğunu şu komutla kontrol ediyorum.

```bash
npx expo-doctor
```

## Android APK

Uygulamamın Android APK sürümünü EAS Build ile oluşturdum.

[Android APK indirme bağlantım](https://expo.dev/accounts/sedatmrt/projects/bsm447-odev-g231210383/builds/b4ebda57-1ccd-4241-bd59-d45d48775e99)

APK'yı Android telefona kurarak uygulamamı test ettim.
Bu sürümü çalıştırmak için Expo Go gerekmiyor.

APK oluşturmak için kullandığım komut:

```bash
npx eas-cli build -p android --profile preview
```

## Tanıtım Videom

[Uygulamamın ekran kaydını izle](https://drive.google.com/file/d/13sT8frWIScaud-LdcCi_JgS1KKtUEtk2/view?usp=sharing)

## Ekran Görüntüleri

### Ürün Listesi

<img src="docs/liste.jpeg" alt="Ürün listesi" width="300">

### Ürün Detayı

<img src="docs/detay.jpeg" alt="Ürün detayı" width="300">

### Kaydedilenler

<img src="docs/kaydedilenler.jpeg" alt="Kaydedilen ürünler" width="300">