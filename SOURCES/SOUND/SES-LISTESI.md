# Ses listesi ve demo (2026-12-06)

Demo: oyun artık varsayılan olarak yeni sesleri çalar. Eski seslerle karşılaştırmak için adrese `?snd=old` ekle.
Örnek: `https://.../space-shooter/?snd=old`

## Yeni sistem (Ses v2)
- Gerçek ses dosyaları `ASSETS/sfx/*.m4a` (15 dosya, toplam ~170 KB): kesildi, sona doğru söndürüldü, ses seviyesi eşitlendi, mono.
- Her çalışta perde / hız biraz değişir (aynı ses makineli tüfek gibi tekrar etmesin).
- Sağ / sol konum: düşmanın patlaması ve isabet, düşmanın şeridine göre sağ ya da sol kulaklıkta biraz daha güçlü duyulur.
- Yankı: patlamalarda, hasarda, güçlendirmede hafif uzay yankısı (kodla üretilen yankı).
- Katmanlar: gerçek ses + kodla üretilen alt bas (patlamada "gümp" hissi).
- Dosya yüklenmezse otomatik eski koda döner.

## Oyundaki ses olayları (31 olay)
Sütunlar: olay · nerede · şu an (v2) · not

### Gerçek sesle değişenler (demo)
| Olay | Nerede | v2 | Kaynak |
|---|---|---|---|
| shoot | oyuncu ateşi (her atış) | ince lazer + gövdede küçük tepme | Kenney Sci-fi Sounds laserSmall_000 / 003 |
| hit | düşmana isabet (ölmeden) | metal darbe, sağ / sol konumlu | Kenney impactMetal_000 / 004 |
| shipBoom | düşman gemisi patlaması (13 yerde) | çıtırtılı patlama + bas gümbürtü + kodla alt bas + yankı | Kenney explosionCrunch_000/001/003 + lowFrequency_explosion_001 |
| bigBoom | boss patlaması, büyük patlamalar (10 yerde) | büyük patlama + derin bas + iki gecikmeli ek patlama | explosionCrunch_004 + lowFrequency_explosion_000 |
| hurt | can kaybı | gövdeye ağır metal darbe + bas + alçalan uyarı | Kenney Impact Sounds impactPlate_heavy_001 |
| shield | kalkan darbeyi yuttu | enerji alanı | Kenney forceField_000 |
| powerup | rozet alındı | dijital güçlenme sesi | Kenney Digital Audio powerUp11 |
| click | tüm düğmeler, menü (45 yerde) | arayüz seçim tıkı | Kenney Interface Sounds select_005 |
| clear | bölüm bitti | onay sesi + yükselen kısa akor | Kenney confirmation_004 |

### Kodla kalanlar (şimdilik)
| Olay | Nerede | Değerlendirme |
|---|---|---|
| count / go | 3-2-1 geri sayım | kod iyi, arayüz sesi |
| wave | dalga başı | kod, istenirse gerçek "alarm / bip" |
| warning | boss uyarısı | GÜÇLENDİRİLMELİ: gerçek siren / alarm |
| bossIn | boss girişi | GÜÇLENDİRİLMELİ: derin uğultu + metal gıcırtı |
| victory / gameover | sonuç ekranları | müzik işiyle birlikte ele alınacak |
| whoosh | geçişler, ışınlanma (12 yerde) | gerçek "whoosh" ile iyileşir |
| swipe | şerit değiştirme | çok kısık kalmalı, kod yeterli |
| rockCrack | kaya kırılması | gerçek taş kırılması ile iyileşir (sektör 2) |
| bomb / blast | bomba rozeti, fıçı / havan patlaması | patlama örnekleriyle birleştirilebilir |
| laserWarn / laserFire | lazer kapıları, uyarılar (L15 vb.) | gerçek lazer şarjı ile iyileşir |
| rumble / thunder / crackle | L12 fırtına, depremler | gerçek gök gürültüsü çok daha iyi olur |
| ping | L11 radar | kod iyi (sonar sesi) |
| crystal | eski kristal | kullanılmıyor sayılır |
| lampOn | 2→3 tersane lambaları | gerçek "elektrik şalteri" ile iyileşir |
| clank | L10 duvar sekmesi | gerçek metal çarpma ile iyileşir |
| explode | — | hiç çağrılmıyor |

### Hiç olmayan sesler (eklenebilir)
- Düşman ateşi (düşman mermisi çıkarken; şu an sessiz)
- Rammer dalışı (alçalan uğultu), Stalker kilitlenme bip'i
- Kargo / kalp alma (powerup'tan farklı)
- Boss faz geçişi (zırh dökülmesi: metal parçalanma)
- Open Space: Stardust toplama (tatlı parıltı), hangarda gemi satın alma, terfi (PROMOTED)
- Hikâye panelleri: sayfa çevirme / sinyal paraziti (INCOMING TRANSMISSION)
- Arka plan ortam sesi (motor uğultusu, uzay ambiyansı) — müzikten ayrı

## Kaynaklar ve lisans
- Kenney (kenney.nl) paketleri: Sci-fi Sounds, Impact Sounds, Digital Audio, Interface Sounds. Lisans: CC0 (kamu malı); ticari kullanım serbest, isim vermek zorunlu değil (verilmesi iyi olur: "Sound effects: Kenney.nl").
- Sonniss GDC Game Audio Bundle (çok kaliteli, ücretsiz, ticari kullanım serbest, kendi lisansı: telifsiz, isim gerekmez): indirme sitesi bot korumalı (Cloudflare), Claude indiremiyor. Kullanıcı tarayıcıdan indirmeli (her parça ~2.5-3.5 GB). İndirilince klasör yolunu verirsen Claude içinden seçer.
- Diğer seçenekler: freesound.org (her sesin lisansı ayrı: CC0 olanları seç, CC-BY isim ister, NC ticari yasak), Zapsplat (ücretsiz hesap, isim ister), Pixabay sesleri (ticari serbest).

## SADE TASARIM (2026-12-06, kullanıcı: yeni patlamalar aşırı yorucu / yoğun, eski sesler sade olduğu için daha iyi)
Kural: sık duyulan ses (ateş, isabet, gemi patlaması) sade, kısa, kısık, yankısız; zengin ses sadece seyrek anlarda.
- Ateş, isabet: eski kod sesleri aynen (gerçek ses kalktı).
- Gemi patlaması: eski "gümp" aynen; altına çok kısık, tizi kesilmiş (1400 Hz), 0.2-0.3 sn'de kesilen gerçek doku. Bas katmanı, yankı kalktı.
- Boss / büyük patlama: tek patlama + yumuşak bas, gecikmeli ek patlamalar kalktı, ses yarıya indi.
- Can kaybı, kalkan: gerçek ses kısık ve kısa; güçlendirme, tıklama, bölüm sonu kısıldı, yankı yok.
- Kullanılmayan dosyalar (shot, hit, thump-a) `SOURCES/SOUND/unused/`.

- (2026-12-06, kullanıcı) Kalkan ve güçlendirme alma sesleri eskisi daha iyi: eski koda döndü.
