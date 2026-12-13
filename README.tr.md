# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**On bir fraktal dünyadan geçen, tek bir HTML dosyasında hız treni.**

Sürüm: 1.1.0 · Son güncelleme: 12 Aralık 2026 · Durum: deneysel

![VERTIJ](assets/apollonian.jpg)

## Nedir

VERTIJ, tarayıcıda çalışan, ışın yürütmeli fraktallar arasında 3D bir yolculuktur: turu 13,2 km, on bir dünya, üç şerit, kristaller, tuzaklar, döngüler ve numaralı 729 odalı bir küp. Kurulum, hesap veya sunucu gerektirmez, reklam göstermez.

## Dene

- Çevrimiçi: tanıtım sayfasını aç ve **Yarışı başlat**'a bas. → <https://vertij.chiuta.ro/>
- Doğrudan oyuna: <https://vertij.chiuta.ro/vertij.html>
- Kampanya *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Çevrimdışı: `vertij.html` dosyasını indir ve güncel bir tarayıcıda aç. Her şey bu tek dosyanın içinde.

## İçinde neler var

- **On bir dünya**: Ebedi Ufuk, Apollonian Katedrali, Menger Şehri, Mandelbox Filosu, Sierpinski Tapınakları, Bahçen, Jiroid Resifi, Küp Labirenti, Mandelbulb Bahçesi, Kuaterniyonik Julia, 4D Hiperküp.
- **Yarış**: şeritler, boşlukların üstünden zıplamalar, süzülme, sarmal döngüler, Hilbert odaları, makaslar, 5 saniyelik geri sarma.
- **Kaleydoskop**: arka arkaya üç kristal dünyayı 3, 6, 8 veya 12 aynaya katlar.
- **Küp**: rakamları toplamı koordinat olan oda numaraları; asal sayı tuzak demektir; kenar çıkıştır.
- **Atölye**: parkur düzenleyici, bir kelimeden, fotoğraftan veya şarkıdan dünyalar, paylaşılacak dünya kodları.
- **Ses**: 85 BPM'de sol minörde üretilmiş bir fon müziği ya da kendi ses dosyan.
- **Rahatlık**: kampanya, rahat mod, baş dönmesi olmayan mod, yalnızca kulakla yarış, fotoğraf modu, yan yana VR, 180° kubbe.
- **Ecoul Stringurilor**: 79 parkurlu ikinci bir kampanya: 0D’den Son Tekillik’e kadar her boyut için bir parkur. 1D–52D aşamaları ayrıca “Ecoul Stringurilor” romanından birer bölüm taşır.
- **Kaputun altında**: her dünyanın arka planda derlenen kendi shader programı vardır: sürüş hafif bir kademede hemen başlar ve kareler hızlı kaldığı sürece kaliteyi yükseltir.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/tr/joc.jpg) |

## Kontroller

Dokunmatik: şeridi değiştirmek için sola veya sağa dokun, etrafa bakmak için sürükle. Klavye: ← → şerit, ↑ ↓ hız, Enter zıplama, Boşluk duraklatma, Q ve E dördüncü boyutu döndürür.

## Bilinen sınırlar

- Chromium, Firefox ve WebKit’te, hepsinde yazılımsal görüntülemeyle denetlendi. Gerçek telefonlar, gerçek ekran kartları ve ses henüz denenmedi.
- Arayüz, tanıtım sayfası ve kullanıcı kılavuzu 27 dilde var. Çeviriler yapay zekâ yardımıyla yapıldı ve anadili konuşurlar tarafından gözden geçirilmedi; özgün sekiz dilin ötesindeki 19 dil en az denetlenenlerdir.
- Salon oylaması, pilot ile navigatör ve orkestra bağımsız dosyada da çalışır: cihazlar bir salon kodu ve ntfy uyumlu bir röle ile bağlanır (varsayılan ntfy.sh; bir adresten günde en fazla 250 mesaj kabul eder), aynı ağda ise doğrudan bağlantıya geçebilirler.
- Görüntü hızlı hareket eder ve titreşir. Yanıp sönen ışıklara veya hareket hastalığına duyarlı kişiler “Baş dönmesi yok” modunu kullanmalı ya da uygulamadan uzak durmalı.

## Belgeler

[Kullanıcı kılavuzu (RO)](docs/GHID.md) · [Kullanıcı kılavuzu (EN)](docs/GUIDE.md) · [Teknik not (RO)](docs/TEHNIC.md) · [Doğrulama durumu](docs/VERIFICARE.tr.md) · [Sürüm geçmişi](CHANGELOG.md)

## Derleme

`cd src && python3 build.py`, `page.html`, `scene.glsl` ve `app.js` dosyalarını tek dosyada birleştirir.

## Lisans

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Kişisel bir proje, resmî bir hizmet değil. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Destek

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: tr=automat -->
