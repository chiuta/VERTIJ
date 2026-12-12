# VERTIJ: kullanıcı kılavuzu

Sürüm: 1.1.0 · Son güncelleme: 12 Aralık 2026 · [English](GUIDE.md) · [Română](GHID.md) · [Français](GUIDE.fr.md) · [Italiano](GUIDE.it.md) · [Español](GUIDE.es.md) · [Português](GUIDE.pt.md) · [Deutsch](GUIDE.de.md) · [Magyar](GUIDE.hu.md) · [Українська](GUIDE.uk.md) · [Romani čhib](GUIDE.rmy.md) · [Türkçe](GUIDE.tr.md) · [Qırımtatarca](GUIDE.crh.md) · [Русский](GUIDE.ru.md) · [Српски](GUIDE.sr.md) · [Slovenčina](GUIDE.sk.md) · [Български](GUIDE.bg.md) · [Hrvatski](GUIDE.hr.md) · [Ελληνικά](GUIDE.el.md) · [ייִדיש](GUIDE.yi.md) · [Čeština](GUIDE.cs.md) · [Polski](GUIDE.pl.md) · [Հայերեն](GUIDE.hy.md) · [Русиньскый язык](GUIDE.rue.md) · [Shqip](GUIDE.sq.md) · [Македонски](GUIDE.mk.md) · [Esperanto](GUIDE.eo.md) · [Latina](GUIDE.la.md)

## Başlamadan önce

Görüntü hızlı hareket eder, yuvarlanır ve titreşir. Yanıp sönen ışıklara veya hareket hastalığına duyarlıysan girişte **Baş dönmesi yok**'a bas ya da uygulamayı kullanma. Kendini kötü hissedersen dur.

WebGL'li güncel bir tarayıcıya ihtiyacın var. Zayıf cihazlarda görüntü kendiliğinden daha düşük kaliteye geçer ve sana bunu söyler. Arayüz dilini Menü → Ayarlar → Dil bölümünden değiştirebilirsin (27 dil).

## Ekran

- **Sol üst**: dünyanın adı, odanın üç numarası, ölçek, küp koordinatları ve varsa görev ya da bölüm hedefi.
- **Sağ üst**: hız, puan, kristal zinciri, canlar, rekor ve G kuvveti.
- **Alt**: Fren, Zıpla, Turbo, Geri 5 s, Duraklat, Menü ve 4D kaydırıcısı.

## Kontroller

| Eylem | Dokunma | Klavye |
|---|---|---|
| Şerit değiştir | sola veya sağa dokun | ← → |
| Etrafa bak | sürükle | |
| Hız | Fren, Turbo | ↓ ↑ |
| Zıpla | Zıpla | Enter |
| Duraklat | Duraklat | Boşluk |
| Dördüncü boyutu döndür | 4D kaydırıcısı | Q, E |
| Süzülürken yüksel veya alçal | | ↑ ↓ |

## Nasıl oynanır

1. **Kristaller** üç şeritte durur ve üç renktedir. Aynı renkten arka arkaya üçü, 12 saniyelik **kaleydoskop bonusunu** başlatır.
2. Bonus sırasında dünya 3, 6, 8 veya 12 aynaya katlanır (menüden seçersin; ayna ne kadar çoksa çarpan o kadar yüksek). Yalnızca bir dilim gerçektir; diğerleri kaymış şeritleri gösterir.
3. Raydaki **boşluklar** kısadır (zıpla) ya da uzundur (süzül).
4. **Makaslar** seni küpün bir ekseni boyunca bir adım kaydırır.
5. **Döngüler** ve **Hilbert odaları** her dünyanın sonuna doğru gelir.
6. Turun sonunda dünyaların sırası karışır ve ölçek küçülür.

## Küp

Her odanın üç sayısı vardır. Her birinin rakamları toplamı 10 ile 18 arasında bir koordinattır. Sayılardan biri **asalsa** odada bir tuzak vardır: küp, lazer veya duvarlar. Toplamlarının hepsi 3'e bölünen odalar güvenlidir. Herhangi bir koordinatta 10'a veya 18'e ulaşırsan çıkışı bulmuşsundur: tur ödülle birlikte erken biter.

## Menü

**Oyun**: Kampanya (11 bölüm; bir bölüm sürerken menünün geri kalanı kilitli), Yönetmen, Mod (normal, rahat, meydan okuma, uzman), Hız, Sonraki bölge, Kontrol, Baş dönmesi yok, Giriş, Kaleydoskop ve Bonus simetri, Küp çizelgesi (tuzaklar her 8 saniyede bir yer değiştirir), Raydaki teoremler, Her şey ritimde, Hayaletle düet, Günün küpü, Kulakla yarış, Tanıtım turu, Salon.

**Ecoul Stringurilor**: 79 parkurlu ikinci bir kampanya: 0D’den Son Tekillik’e kadar her boyut için bir parkur. 1D–52D aşamaları ayrıca “Ecoul Stringurilor” romanından birer bölüm taşır. Oyun sekmesindeki düğme onu başlatır, sürdürür veya durdurur. Her seviyeden önce boyutu, bölümün özetini ve hedefi görürsün. İlerleme cihazda kalır; kampanyayı durdurduğunda önceki parkurun geri gelir. Dünya basamak basamak kurulur: 0D’de yalnızca kristalleri görürsün, 1D’de ray kıvrımlı bir çizgi olarak belirir, 2D’de ızgara, 3D’de küp kafesi, 4D’den itibaren de fraktal dünyalar. 1D’den itibaren rayın yanında bölümün yaratığı durur: önce bir çizgi, sonra düz bir şekil, sonra boyutla birlikte büyüyen bir fraktal. 5D’den itibaren rayın üzerinde, aşamanın boyut sayısı kadar kenarı olan kapılar belirir. Tehditkâr bir karakterin olduğu bölümlerde yaratık, kendi tarafındaki şeridin üzerine bir kol uzatır: başka şeride geç ya da zıpla. Rayın yanında sicimler titreşir: boyut yükseldikçe sayıları artar ve dalgaları sıklaşır.

Telefonda, sürüş devam ettiği sürece ekran açık kalır; duraklatınca yeniden kapanabilir.

**Yaratım**: Parkur düzenleyici, Dünyalar ve kodlar (bir dünyayı paylaş, kelimeden veya fotoğraftan dünya kur, iki dünyayı çaprazla, kaydını taşı), Bölge dersi, Fotoğraf modu, Yarış atlası, Yolun hikâyesi, Küp haritası, Yankı partisyonu, Raydaki kitap.

**Ayarlar**: Kalite (otomatik, eko, ultra, sinema), Yan yana VR, 180° kubbe, Tam ekran, Kontrolleri gizle, Dil (27, listeden), Ses ve müzik, Dosyadan müziğin, Tur izleri, Ayar günlüğü.

## Verilerin

Rekorlar, izler ve ayarlar cihazda, tarayıcı depolamasında kalır. Uygulama hiçbir yere hiçbir şey göndermez. Onları taşımak için Dünyalar ve kodlar içindeki kayıt kodunu kullan.

## Sınırlar

- Chromium, Firefox ve WebKit’te, hepsinde yazılımsal görüntülemeyle denetlendi. Gerçek telefonlar, gerçek ekran kartları ve ses henüz denenmedi.
- Salon oylaması, pilot ile navigatör ve orkestra bağımsız dosyada da çalışır: cihazlar bir salon kodu ve ntfy uyumlu bir röle ile bağlanır (varsayılan ntfy.sh; bir adresten günde en fazla 250 mesaj kabul eder), aynı ağda ise doğrudan bağlantıya geçebilirler.
- En basit görüntü biçiminde Hilbert odaları ve tur izleri yoktur.
- Çeviriler yapay zekâ yardımıyla yapıldı ve anadili konuşurlar tarafından gözden geçirilmedi.

## Sorunlar ve fikirler

<https://github.com/chiuta/VERTIJ/issues> veya alexio@trom.tf. **Ayar günlüğünü** yapıştırman çok yardımcı olur.

<!-- traducere: tr=automat -->
