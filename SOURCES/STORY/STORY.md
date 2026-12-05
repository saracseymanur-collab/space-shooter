# SPACE SHOOTER — STORY & NARRATIVE DESIGN V1.0

> Onaylanan hikâye belgesi (2026-11-05, kullanıcı + ChatGPT ile kararlaştırıldı). Oyundaki metinler bu belgeye göre adım adım güncellenecek.
> Eski (ilk) hikâye metinleri en altta "ESKİ VERSİYON" bölümünde.

## GÜNCEL (2026-12-04): 2→3 GEÇİŞİ, TERSANE
Madenin savaş gemisi üretim hattı olduğu burada öğrenilir (ışıklar sıra sıra yanar, yüzlerce yarım düşman gemisi).
1. The Rock Titan falls. Inside its wreckage, you find a faded emblem. It belongs to Astra's lost colony.
2. Deeper inside, the lights come on. This was never just a mine. It was their shipyard.
3. Their orders came from deep inside the nebula. Whoever commands this war is hiding there.

## GÜNCEL (2026-12-04): AĞABEYİN TANITIMI, SEÇENEK D (kullanıcı + ChatGPT; aşağıdaki eski giriş / ipucu / son metinlerinin yerine geçer)
Sorun: ağabey finalden önce hiç tanıtılmıyordu, "...see you among the stars" oyuncuya bir şey ifade etmiyordu.
Karar: ağabey ve söz girişte TAM verilir, sonra ağabey resmen ÖLÜ İLAN EDİLİR (anlatıcı "öldü" demez, "ölü ilan edildi" der: finalde yalan söylemiş olmaz). Oyuncu kapanmış bir trajedi olarak bilir, geri dönmesini beklemez. İpuçlarında söz parçalanır, finalde tam cümle ve aynı görsel geri gelir (visual callback).
İki twist: 1) ağabey yaşıyor (L19'da tahmin edilebilir, doğrulanmaz) 2) savaştığın isyanın lideri o (final).
Ağabey koloni filosunun eskort pilotuydu, Astra'yı korumak için kaldı; gemisi bizimkiyle aynı model.
İsim yok ("You", "your brother"). Aradaki süre metinde söylenmez ("Years passed"); arka plan: söz anında küçük kardeş ~6 yaşında (G2 görseli), aradan ~20 yıl geçer (kullanıcı kararı 2026-12-04; metinde yazılmaz): ağabeyin kokpit ışığında onu ilk bakışta tanıyamaması inandırıcı.

GİRİŞ (10 panel; görsel):
1. Humanity found a new world. Far beyond the stars, they called it Astra. (intro-1-v5)
2. YENİ: When the colony ships left, your brother flew with them to protect Astra. Before he left, he made you a promise: "See you among the stars." (söz anı ending-g2-v2: epilogla aynı görsel) (2026-12-04 akşam: 2. ve 3. panel yer değiştirdi, ilk cümle değişti; önce "Your brother was one of the pilots sent to protect Astra." 3. paneldeydi: koloni kurulmuş gösterilip Dünya'daki vedaya geri dönülüyordu, "For a while" ile Dark Wave arası bölünüyordu)
3. Thousands went to build a new home. For a while, they succeeded. (intro-2-v2; ardından aynı kasaba gece: Dark Wave)
4. Then came the Dark Wave. Astra went silent. No one answered. (intro-3-v2)
5. A few search ships were sent. None made it through. Too far. Too costly. So they stopped looking. (intro-search-v4)
6. YENİ: Years passed. Astra was declared lost. Thousands were declared dead. Your brother was among them. (görsel yok; ileride anma sahnesi üretilebilir)
7. Then one faint signal reached home: "Is anyone out there?" (intro-4-v2 dinleme istasyonu)
8. A rescue fleet was sent. You were among them. But someone else had heard the call too.
9. They turned it into a trap. Your fleet was destroyed. You alone survived.
10. The enemy is heading for your home. No reinforcements. No way back. Only you can stop them.

İPUÇLARI:
- L14 kişisel mesaj (gönderen ve tarih belli değil): "...if this ever reaches home, / tell them we are still here. / I'm still waiting. / I haven't forgotten my promise." (söz cümlesi YOK; bir söz var, kimin olduğu belli değil)
- L19 bozuk sinyal: UNKNOWN TRANSMISSION "...among the stars..." (boss'un gemisinden geliyormuş gibi gösterilmez)

SONLAR (değişenler):
- Son A 4: "Your brother. Declared dead. The leader of the rebellion. Alive all these years."
- Son B 5: "Your brother. Declared dead. Alive all these years. He lowered his weapons the moment he recognized you."
- Son B 6: "The call was his. He only wanted to keep a promise."
- İki sonun sonu: "You came to save one planet. Maybe you saved two." (g8) → "See you among the stars." (girişteki söz anı, birebir aynı görsel, kadraj, yaklaşma yok) → THE END. Son A'da tutulmuş söz, Son B'de veda.
- Müzik notu (ses işine): girişte ve sonda aynı melodi; Son B'de yavaş, yalnız piyano.

## 1. PROJECT OVERVIEW

iPhone için geliştirilen, dikey ekranlı, üç şeritli bir uzay shooter oyunu.

**Oynanış:**
- Oyuncu sağa veya sola kaydırarak üç sabit şerit arasında hareket eder.
- Gemi otomatik ateş eder.
- Oyuncu ateş etme veya ateşi durdurma kontrolüne sahip değildir.
- Oyun 4 bölgeden ve toplam 20 bölümden oluşur.
- Her bölgede 5 bölüm bulunur. Beşinci bölüm boss savaşıdır.
- Hikâye kısa sinematik metin panelleriyle anlatılır.
- Her panel mobil ekranda rahat okunabilecek şekilde kısa olmalıdır.
- Oyun metinlerinin tamamı İngilizcedir.
- Hikâye genel olarak gizemli, melankolik ve sinematik bir bilimkurgu tonuna sahiptir.

**Bölgeler:**

| Region | Name | Boss |
|---|---|---|
| 1 | Deep Space | Void Vanguard |
| 2 | Asteroid Belt | Rock Titan |
| 3 | Nebula | Command Center |
| 4 | Black Hole | Void Leader |

**Ana hikâye teması:**

İnsanların bilinmezlik karşısında duyduğu korku, terk edilmenin yarattığı öfke, yanlış anlaşılmalar, intikam ve bağışlama.

Oyun başlangıçta sıradan bir insanlık-düşman çatışması gibi görünür. Ancak ilerledikçe oyuncu, savaştığı düşmanların aslında kayıp bir insan kolonisinden geldiğini öğrenir.

Sonunda düşman liderinin, yıllar önce kaybolan kendi ağabeyi olduğu ortaya çıkar.

Oyuncu finalde, düşman gemisinden gelen son iletişim çağrısını yanıtlayıp yanıtlamamayı seçer.

Bu seçim iki farklı sona yol açar.

---

# 2. THE WORLD — EVRENİN ARKA PLANI

## 2.1. İki gezegen

Hikâyede iki ana gezegen bulunur.

**Home Planet (Ana Gezegen)**

İnsanlığın ana yerleşim gezegeni. Dünya değildir. Gezegenin özel ismi henüz belirlenmedi.

İleri uzay teknolojisine ve yıldızlararası yolculuk yapabilecek kapasiteye sahiptir.

**Astra**

Ana gezegenden çok uzakta bulunan, insanlığın keşfettiği yaşanabilir bir gezegen.

Binlerce insan yeni bir hayat ve yeni bir medeniyet kurmak amacıyla Astra'ya yerleşir.

İlk yıllarda koloni başarılı olur.

## 2.2. The Dark Wave

Astra'nın yakınında yaşanan büyük bir kozmik olay, gezegenin koruyucu manyetik alanının çökmesine ve yoğun radyasyon fırtınalarına neden olur.

Bu felakete insanlar **The Dark Wave** adını verir.

Felaketin sonuçları:

- Astra'nın iletişim altyapısı çöker.
- Yörüngedeki iletişim uyduları ve vericiler zarar görür.
- Gezegenle ana gezegen arasındaki bağlantı tamamen kesilir.
- Kolonistlerin bir kısmı hayatını kaybeder.
- Hayatta kalanların bazıları yoğun radyasyon ve uzun süreli çevresel etkiler sonucunda kalıcı biyolojik değişimler geçirir.
- Astra'ya ulaşan bazı uzay rotaları tehlikeli hale gelir.

Mutasyonlar bulaşıcı değildir.

Mutasyona uğrayan insanlar farklı görünmeye başlasa da insan kimliklerini, zekâlarını, hafızalarını ve duygularını korurlar.

Değişimleri, yeni çevre koşullarına uyum sağlamalarını da mümkün kılar.

Dark Wave yalnızca Astra'yı ve çevresini etkiler. Ana gezegene ulaşmaz.

## 2.3. Ana gezegenin tepkisi

Ana gezegen Astra ile bütün iletişimini kaybeder.

İlk arama girişimleri başarısız olur. Bölgede kalan tehlikeler, büyük mesafe ve yüksek maliyet nedeniyle daha kapsamlı kurtarma çalışmaları yapılmaz.

Zaman geçtikçe Astra resmî olarak kayıp koloni ilan edilir.

Ana gezegendeki insanlar kolonistlerin öldüğüne inanır.

**Önemli:** Ana gezegendekiler Astra'da insanların hayatta kaldığını veya mutasyona uğradığını bilmez.

Onları fiziksel değişimleri nedeniyle reddetmiş değillerdir.

Ancak koloniyi yeterince araştırmadan kayıp kabul etmeleri, hikâyenin en önemli ahlaki hatalarından biridir.

## 2.4. Astra'daki hayatta kalanlar

Astra'da binlerce kişi yaşamaya devam eder.

Hayatta kalanlar yıllar içinde yeni yaşam koşullarına uyum sağlar, yerleşimlerini onarır ve yeni bir toplum kurarlar.

Bazı insanlar ana gezegenin bir gün kendilerini bulacağına inanmayı sürdürür.

Diğerleri, yardım gelmemesini kasıtlı bir terk ediliş olarak yorumlar.

Yıllar boyunca gönderilen yardım çağrılarının cevapsız kalması, toplumdaki öfkeyi büyütür.

Sonunda koloninin içinde ideolojik bir bölünme yaşanır.

### Barışçıl kolonistler

Savaş istemeyen, Astra'da yaşamlarını sürdürmeye çalışan insanlardır.

Ana gezegenle yeniden iletişim kurmak ve barışçıl ilişkiler geliştirmek isterler.

### Void Rebellion

Astra'nın terk edildiğine inanan, zamanla radikalleşmiş silahlı hareket.

Ana gezegenden intikam almak ve onu zorla ele geçirmek isterler.

Bütün Astra halkını temsil etmezler.

İsyana katılanların arasında ideolojik olarak intikam isteyenler ve grubun baskısı altında hareket edenler bulunur.

**Void Leader**, bu hareketin lideridir.

Başlangıçta insanları korumaya çalışan bir kolonistken yıllar boyunca yaşanan kayıplar, umutsuzluk ve öfke sonucunda radikalleşmiştir.

## 2.5. Void Leader'ın gizli kimliği

Void Leader, oyuncunun ana karakterinin yıllar önce Astra'ya yerleşmiş **ağabeyidir**.

Dark Wave felaketinden sonra onun da öldüğü düşünülmüştür.

Ana karakterin bir ağabeyi olduğu ve ağabeyinin Astra'da kaybolduğu bilgisi girişte açıkça verilmez.

Bu bağlantı, oyun ilerledikçe küçük ve belirsiz ipuçlarıyla hazırlanır.

Kimliği, final boss savaşının sonunda ortaya çıkar.

---

# 3. THE SIGNAL — OLAYLARI BAŞLATAN SİNYAL

Yıllar sonra Astra'daki barışçıl kolonistler, eski iletişim altyapısının bir kısmını yeniden çalıştırmayı başarır.

Ana gezegene gerçek bir yardım mesajı gönderirler:

**"Is anyone out there?"**

Ancak Void Rebellion bu sinyali ele geçirir.

İsyancılar, mesajın kurtarma görevi başlatacağını anlar ve bunu askerî bir tuzağa dönüştürür.

Sinyal gönderilmeden ya da ana gezegene ulaşmadan önce, Void Rebellion'ın savaş filosu hazırlıklarını tamamlamıştır.

İsyancılar, kurtarma filosunun izlemesi beklenen rotada gizlenir.

Planlarının iki amacı vardır:

1. Kurtarma filosunu yok etmek ve ana gezegenin askerî kapasitesini zayıflatmak.
2. Kurtarma gemilerinin taşıdığı güvenli geçiş kodlarını ele geçirerek ana gezegene saldırı düzenlemek.

Böylece keşif filosuyla isyancıların karşılaşması tesadüf değildir.

**Pusu, önceden planlanmış bir operasyondur.**

**Karar (2026-11-11, kullanıcı):** İlk sinyal masum insanların bir şekilde ulaştırdığı gerçek bir yardım çağrısıdır; isyancılar bunu fark edip lehlerine kullanır. Oyunda: girişte (Panel 04-06) sinyalin "Is anyone out there?" olduğu ve başkalarının da duyduğu söylenir; 3→4 geçişinde (2 mesaj) çağrının gerçek olduğu ve isyancıların onu tuzağa çevirdiği açığa çıkar; finaldeki INCOMING TRANSMISSION uyarısı bu ilk tuzağa bağlanır.

---

# 4. THE HERO — ANA KARAKTER

Oyuncu, ana gezegenin gönderdiği keşif ve kurtarma filosundaki savaş pilotlarından biridir.

Başlangıçta görevi Astra'dan gelen sinyali araştırmak ve mümkünse hayatta kalanlara ulaşmaktır.

Kahramanın ağabeyi yıllar önce Astra'ya yerleşmiştir, ancak bu bilgi başlangıç sinemasında oyuncuya açıklanmaz.

Ana karakterin kardeşini arama motivasyonu, hikâyenin başlıca hareket noktası değildir.

Başlangıçta önceliği askerî görevini tamamlamaktır.

Kurtarma filosu, Void Rebellion tarafından pusuya düşürülür.

Büyük bir savaş yaşanır ve oyuncunun dışındaki bütün filo yok edilir.

Kahramanın gemisi hayatta kalır ancak uzun menzilli iletişim sistemi hasar görür.

Bu nedenle ana gezegene uyarı gönderemez veya destek çağıramaz.

Düşman filosunun ana gezegene doğru ilerlediğini öğrenir.

Artık tek amacı saldırıyı durdurmaktır.

**Oyun burada başlar.**

---

# 5. NARRATIVE STRUCTURE

Hikâye dört aşamada ilerler:

### ACT I — MYSTERY

Düşman kim?

Oyuncu kendisini pusuya düşüren bilinmeyen saldırganları takip eder.

### ACT II — SUSPICION

Düşman neden Astra ile bağlantılı?

Oyuncu, düşmanın teknoloji ve sembollerinin kayıp koloniyle bağlantılı olduğunu keşfeder.

### ACT III — REVELATION

Düşmanlar aslında insan.

Oyuncu, Astra'nın yok olmadığını ve karşısındaki ordunun felaketten sağ kurtulan insanlardan oluştuğunu öğrenir.

### ACT IV — CHOICE

Düşman lideri kim ve savaş nasıl bitmeli?

Oyuncu Void Leader'ı yener.

Son anda gelen iletişim çağrısını yanıtlayıp yanıtlamayacağına karar verir.

Seçim, Void Leader'ın hayatta kalıp kalmayacağını belirler.

---

# 6. INTRO CINEMATIC

**Zaman:** Oyun başlamadan önce.

**Panel sayısı:** 8 (03B 2026-11-09'da eklendi)

### PANEL 01

Humanity found a new world.

Far beyond the stars, they called it Astra.

### PANEL 02

Thousands went to build a new home.

For a while, they succeeded.

### PANEL 03

Then came the Dark Wave.

Astra went silent.

No one answered.

### PANEL 03B (2026-11-09 eklendi: insanlığın ayıbı)

A few search ships were sent. None made it through.

Too far. Too costly.

So they stopped looking.

### PANEL 04

Years passed.

Astra was declared lost.

Until one faint signal reached home: "Is anyone out there?"

### PANEL 05

A rescue fleet was sent.

You were among them.

But someone else had heard the call too.

### PANEL 06

They turned it into a trap.

Your fleet was destroyed.

You alone survived.

### PANEL 07

The enemy is heading for your home.

No reinforcements. No way back.

Only you can stop them.

**Anlatı notu:**

Bu sinematikte mutasyon, isyan ve kardeş hakkında hiçbir açıklama yapılmaz.

Oyuncu, Astra'nın yok olduğunu ve bilinmeyen bir düşmanın ana gezegene saldırdığını düşünür.

---

# 7. REGION 1 — DEEP SPACE

**Levels:** 1–5

**Boss:** Void Vanguard

**Narrative theme:** The Ambush

Void Vanguard, Void Rebellion'ın öncü savaş filosudur.

Kurtarma filosuna yapılan pusuyu yöneten askerî güçtür.

Oyuncu bu bölgede düşman gemilerini yok eder ve ana saldırı filosunun izini sürer.

Düşmanların kimliği hakkında henüz hiçbir kesin bilgi yoktur.

## TRANSITION 1 → 2

The vanguard is destroyed. Home is safe, for now.

But their ships were built somewhere.

Their trail leads into the asteroid belt, to the source.

**Hikâye işlevi:**

Oyuncu ilk büyük zaferini kazanır: Dünya'ya giden öncü filo yok edilmiştir. Artık bir filo kovalanmaz; oyuncu tehdidin kaynağına, gemilerin üretildiği gizli maden üssüne gider. (2026-11-29, kullanıcı kararı; eski metin "the main fleet retreated... you have no choice but to follow" prologue'daki "düşman evine gidiyor" ile çelişiyordu.)

---

# 8. REGION 2 — ASTEROID BELT

**Levels:** 6–10

**Boss:** Rock Titan

**Narrative theme:** The Hidden Base

Asteroid Belt, Void Rebellion'ın gizli maden ve üretim bölgesidir.

Astra'daki insanların uzun yıllar boyunca kaynak çıkarmak ve teknolojilerini geliştirmek için kullandıkları bir bölgedir.

İsyancılar bu kaynakları savaş gemileri ve silah üretmek için kullanmıştır.

Bölge aynı zamanda savaş filosunun savunma noktalarından biridir.

### Rock Titan

Rock Titan, eskiden koloninin hayatta kalmasını sağlamak için kullanılan devasa bir madencilik makinesidir.

Void Rebellion onu zırhlı bir savaş makinesine dönüştürmüştür.

Oyuncu boss'u yendikten sonra enkazında Astra kolonisine ait eski bir sembol keşfeder.

## TRANSITION 2 → 3

The Rock Titan falls.

Inside its wreckage, you find a faded emblem.

It belongs to Astra's lost colony.

**Hikâye işlevi:**

Oyuncu ilk kez düşmanların kayıp Astra kolonisiyle bağlantılı olduğunu anlar.

Ancak bunun nedenini henüz bilmez.

---

# 9. REGION 3 — NEBULA

**Levels:** 11–15

**Boss:** Command Center

**Narrative theme:** The Lost Truth

Nebula, Void Rebellion'ın ana komuta ve iletişim merkezini gizlediği bölgedir.

Bulutsunun elektromanyetik özellikleri nedeniyle merkezin tespit edilmesi zordur.

### Command Center

Void Rebellion'ın askerî koordinasyon, iletişim ve veri arşivlerinin bulunduğu devasa uzay üssüdür.

Oyuncu merkezi yok ettikten sonra korunan arşiv kayıtlarının bir kısmına ulaşır.

Bu kayıtlar, Astra'nın gerçek geçmişini ortaya çıkarır.

Aynı zamanda Void Rebellion'ın bütün Astra halkını temsil etmediği anlaşılır.

## TRANSITION 3 → 4

Bu geçiş, hikâyenin ilk büyük açıklamasıdır.

Üç panel kullanılır.

### REVELATION PANEL 01

Astra was never dead.

The Dark Wave changed its people.

But thousands survived.

### REVELATION PANEL 02

(Oyunda 2026-11-29: "They waited for rescue. No one came. As the years passed, their hope turned into anger." Zaman aralığı açık karar olduğu için "decades" kullanılmadı.)

They waited for rescue.

Years became decades.

Hope turned into anger.

### REVELATION PANEL 03

Not everyone chose revenge.

A rebellion rose among the survivors.

Their leader is waiting near the black hole.

**Hikâye işlevi:**

Oyuncu artık düşmanların gerçek kimliğini bilir.

Savaştığı gemiler, yıllar önce kaybolan insanların torunları ve hayatta kalanları tarafından kullanılmaktadır.

Ancak bu noktada Void Leader'ın oyuncunun ağabeyi olduğu hâlâ bilinmez.

Oyuncunun amacı bütün Astra kolonisini yok etmek değil, savaşı yöneten lideri durdurmak haline gelir.

---

# 10. THE BROTHER CLUES — KARDEŞİN KİMLİĞİNE DAİR İPUÇLARI

Kardeş sürprizi doğrudan açıklanmamalıdır.

Oyuncunun finalde önceki ipuçlarını hatırlayabilmesi için tekrar eden, kişisel bir motif kullanılacaktır.

Bu motif iki kardeşin çocukluklarından kalan bir cümledir:

**"See you among the stars."**

Bu cümle oyunda birkaç kez görünür ancak anlamı finalden önce açıklanmaz.

## CLUE 1 — ASTEROID BELT

> **KALDIRILDI (2026-11-30, kullanıcı):** sektör 2'de ağabeyle hiçbir bağ yok, cümle burada sebepsiz duruyordu. 2→3 geçişinde artık sadece Astra amblemi var; cümle ilk kez L14'te (komuta merkezi verisi) görülür. Aşağıdaki metin tarihçe.

Rock Titan'ın enkazındaki eski Astra kayıtlarından birinde bozulmuş kişisel bir ses veya metin mesajının son kısmı bulunur.

"...see you among the stars."

Kaydın kime ait olduğu bilinmez.

Bu sıradan bir eski koloni mesajı gibi görünür.

Oyuncu için sadece küçük ve gizemli bir ayrıntıdır.

Bu ipucu, Astra sembolüyle birlikte bulunabilir.

## CLUE 2 — NEBULA

Command Center arşivlerinde eski kolonistlerden birine ait kişisel mesaj keşfedilir.

Mesajın son cümlesi yine aynıdır:

"See you among the stars."

Ancak mesajın tamamı hasarlı veya şifrelidir.

Oyuncu bu sözün eskiden birinin ailesine gönderdiği mesajın parçası olduğunu öğrenir.

Bu kişinin ismi veya Void Leader ile bağlantısı açıklanmaz.

**Önemli anlatı kararı:**

Oyuncuya burada doğrudan "Senin ağabeyin" denmez.

Kardeş bağı final için saklanır.

## CLUE 3 — FINAL BOSS

Void Leader'ın gemisi savaş sonunda ağır hasar alır.

Bilinmeyen bir iletişim çağrısı gelir.

Oyuncu çağrıyı yanıtladığında veya görmezden geldiğinde kardeşin kimliği farklı yollarla ortaya çıkar.

Önceki iki ipucunun anlamı bu noktada anlaşılır.

---

# 11. REGION 4 — BLACK HOLE

**Levels:** 16–20

**Boss:** Void Leader

**Narrative theme:** The Last Stand

Void Leader, Void Rebellion'ın lideridir.

Astra'nın felaketinden sağ kurtulmuştur.

Yıllarca yardım beklemiş, zamanla ana gezegene karşı büyük bir nefret geliştirmiştir.

Hayatta kalan insanların bir kısmını kendi ideolojisi altında birleştirmiştir.

Ona göre ana gezegen, Astra'dakileri ölüme terk etmiş ve unutmuştur.

Bu nedenle ana gezegene saldırmayı bir intikam ve adalet mücadelesi olarak görmektedir.

Ancak bu inanç onu masum insanlara saldıran bir askerî lidere dönüştürmüştür.

**Gizli kimliği:** Oyuncunun ağabeyi.

Oyuncu, final savaşına kadar bunu öğrenmez.

## Final boss savaşının bitişi

Void Leader'ın gemisi ağır hasar alır.

Silah sistemleri devre dışı kalır.

Oyuncunun gemisi son darbeyi indirebilecek konumdadır.

Tam bu anda düşman gemisinden bir iletişim çağrısı gelir.

Oyuncu ilk kez hikâyenin gidişatını doğrudan değiştiren bir karar verir.

---

# GÜNCEL FİNAL AKIŞI (2026-11-29, kullanıcıyla konuşuldu; aşağıdaki 11-14 bölümlerinin final kısmının yerine geçer)

**Tanınma sözsüz olur, önce ağabey tanır.**

1. Final boss savaşı: ağabeyin gemisi kızıl, derme çatma zırhla kaplı. Boss savaş boyunca hiçbir şey söylemez (eski "see you among the stars" mesajı ve "I didn't come this far to lose you too" yazısı kaldırıldı; 3. faz yazısı: HE WON'T GO DOWN QUIETLY).
2. Zırh tamamen dökülür (boss'un canı bittiğinde): altından ana karakterin gemisiyle aynı model, Astra amblemli eski bir koloni gemisi çıkar (AN ASTRA COLONY SHIP). Ağabey yıllar önce kolonistlerle bu gemiyle gitmişti. Silahları hâlâ çalışır.
3. Şok: ana karakter sıradan bir Astralıyı vurmak istemez, ateşi keser (YOU HOLD YOUR FIRE). Savaş modundan çıkınca kokpiti aydınlanır.
4. Ağabey (hâlâ silahlı, kokpiti karanlık: sen onun yüzünü göremezsin) son darbe için yaklaşır. Aydınlanan kokpitte kardeşinin yüzünü görür ve durur. Tanıyan ilk o olduğu için arayan da o.
5. Seçim kartı: INCOMING TRANSMISSION · Signal origin: Enemy flagship. · His guns are still aimed at you. · Enemy transmissions have been used as traps before. · Do you answer? → **ANSWER / WEAPONS ON**. İkisi de makul: ignore korku/tuzak şüphesiyle anlaşılır. Tema: Dünya Astra'nın çağrısına cevap vermedi; şimdi oyuncu aynı ikilemde.
6. ANSWER → Son A (tanınma ağabeyin kendi sesinden). WEAPONS ON → kokpit kararır, sen önce ateş edersin, o karşılık vermez, gemisi parçalanıp kara deliğe düşer → Son B (cevap vermediğin için onu duymazsın; gerçek anlatıcıdan gelir).

**Son A (ANSWER):**
1. You answer. Static. Then a voice you haven't heard in years.
2. "Your cockpit lit up. I saw your face. I almost fired."
3. "...I told you I'd see you among the stars."
4. Your brother. Lost on Astra. Presumed dead. The leader of the rebellion. Alive all these years.
5. "We waited for them. For years. No one came." "I came."
6. "I told myself it was for them. The pods. The mines. It stopped being for them a long time ago." (2026-12-05 eklendi: teslim olması sadece kardeşe değil, yenilgiye, vicdana ve Astra halkına verdiği zarara da dayansın; L9 kapsüllerindeki esirlere ve madenlere bağlanır)
7. He lowers his weapons. One final order: "Stand down."
8. The rebellion ends. Together, you send a message home. Astra's survivors are finally found.
9. "Come home."
10. You came to save one planet. Maybe you saved two.
11. "See you among the stars." (söz anı görseli)
12. THE END

**Son B (WEAPONS ON):**
1. You don't answer. Your lights go dark. Your weapons come back online.
2. You fire first. He never fires back.
3. His ship breaks apart and falls toward the black hole.
4. What you never knew: when your cockpit lit up, he saw your face.
5. Your brother. Lost on Astra. Presumed dead. Alive all these years. He lowered his weapons the moment he recognized you.
6. The call was his. He only wanted to say: "...see you among the stars."
7. Without their leader, the rebels surrender. You send the truth back home. Astra's survivors are finally found.
8. "Come home." But one person never will.
9. You came to save one planet. Maybe you saved two.
10. THE END

---

# 12. THE FINAL CHOICE — İNTERAKTİF KARAR

Bu karar, oyun boyunca kullanılan kaydırma mekaniğinden farklıdır.

Boss savaşı durur ve ekran üzerinde iki seçim görünür.

### FINAL PROMPT

INCOMING TRANSMISSION

Signal origin: Enemy flagship.

Warning: Enemy transmissions have been used as traps before.

Do you answer?

**ANSWER**

**IGNORE**

### Tasarım mantığı

Oyuncuya "Save / Kill" gibi açık bir ahlaki tercih sunulmaz.

Çağrıyı kimin yaptığı belli değildir.

Oyuncu bunun yeni bir tuzak olduğunu düşünebilir.

Çünkü hikâyenin başında kurtarma filosunun yok edilmesine de manipüle edilmiş bir iletişim sinyali sebep olmuştur.

Seçimin ana teması:

**Can you trust a signal from the enemy?**

Bu, hikâyenin başındaki olay ile finali birbirine bağlar.

---

# 13. ENDING A — ANSWER

**Ending title:** Reunion

Oyuncu iletişim çağrısını yanıtlar.

Düşman gemisinden tanıdık bir ses gelir.

Bir süre sonra karşısındaki kişinin yıllar önce kaybolan ağabeyi olduğunu öğrenir.

## PANEL 01

You accept the transmission.

A familiar voice breaks through the static.

## PANEL 02

"You... I know that voice."

"Is it really you?"

## PANEL 03

Your brother.

Lost on Astra. Presumed dead.

Alive all these years.

## PANEL 04

"We waited for them."

"For years. No one came."

## PANEL 05

"I thought you were gone."

"But I'm here now."

## PANEL 06

For the first time, the Void Leader lowers his weapons.

He gives one final order.

"Stand down."

## PANEL 07

The rebellion ends.

Together, you send a message home.

Astra's survivors are finally found.

## PANEL 08

"Come home."

## PANEL 09

You came to save one planet.

Maybe you saved two.

THE END

### Ending A'nın anlamı

Oyuncu savaşı kazanmakla kalmaz, ağabeyini de kurtarır.

Void Leader'ın yıllardır sürdürdüğü öfke, ana gezegenden gelen birinin gerçekten kendisini aradığını anlamasıyla kırılır.

Ancak bu karar bütün geçmişini silmez.

Savaştan sonra sorumluluğuyla yüzleşmesi gerekir.

Kardeşler birlikte Astra'nın hayatta kalan halkıyla yeniden iletişim kurar.

Ana gezegene kayıtlar gönderilir ve yeniden birleşme süreci başlar.

Bu son umut, bağışlama ve aile bağlarını temsil eder.

---

# 14. ENDING B — IGNORE

**Ending title:** Silence

Oyuncu iletişim çağrısını görmezden gelir.

Void Leader'ın gemisine son darbeyi indirir.

Düşman lideri ölür.

Daha sonra geminin enkazından bir kişisel kayıt kurtarılır.

Bu kayıt, Void Leader'ın gerçek kimliğini ortaya çıkarır.

## PANEL 01

You ignore the transmission.

One final shot.

The Void Leader is gone.

## PANEL 02

The enemy fleet falls silent.

Without their leader, the remaining rebels surrender.

## PANEL 03

In the wreckage, you find a recording.

A final message, never delivered.

## PANEL 04

"See you among the stars."

A familiar childhood promise.

Then one last line:

"Little brother."

## PANEL 05

The truth hits harder than any weapon.

Your brother was alive.

Until now.

## PANEL 06

You send the truth back home.

Astra's survivors are finally found.

## PANEL 07

"Come home."

But one person never will.

## PANEL 08

You came to save one planet.

Maybe you saved two.

THE END

### Ending B'nin anlamı

Oyuncu görevini başarıyla tamamlar.

Ana gezegen kurtulur.

Void Rebellion sona erer.

Astra'daki hayatta kalanların varlığı dünyaya duyurulur ve yeniden birleşme süreci başlar.

Ancak oyuncu çok önemli bir kişiyi kaybetmiştir.

Kardeşinin yıllardır hayatta olduğunu yalnızca ölümünden sonra öğrenir.

Bu son, güvensizliğin ve iletişimsizliğin yarattığı geri döndürülemez kaybı temsil eder.

---

# 15. THE MEANING OF "COME HOME"

"Come home" her iki finalde de korunur.

Fakat anlamı oyuncunun seçimine göre değişir.

### Ending A

Ağabey hayattadır.

Kardeşler yeniden birleşir.

"Come home" hem ağabeye hem de Astra'daki bütün hayatta kalan insanlara gönderilen bir davettir.

Bir aile yeniden bir araya gelir.

İki toplum yeniden iletişim kurar.

### Ending B

Ağabey hayatını kaybetmiştir.

Ana gezegen Astra'daki insanların varlığını öğrenir.

"Come home" yine bütün hayatta kalanlara gönderilir.

Ancak kahramanın ağabeyi artık asla eve dönemeyecektir.

Bu nedenle aynı cümle, birinci sonda umut, ikinci sonda ise umutla karışık pişmanlık taşır.

**Önemli:** Ana gezegenin tüm mutasyona uğramış insanları sorgusuz kabul etmesi yerine, yeniden temas ve güvenli dönüş sürecini başlatması daha mantıklıdır.

Astra'da kalmak isteyenler kalabilir.

Ana gezegene dönmek isteyenler için güvenli dönüş imkânı yaratılır.

---

# 16. THEMATIC PARALLEL — HİKÂYENİN ANA PARALELLİĞİ

Hikâyenin başında Astra'dan bir sinyal gelir:

"Is anyone out there?"

Bu sinyal, hayatta kalan insanların yıllardır duyulmayı bekleyen çağrısıdır.

Void Rebellion bu çağrıyı bir tuzağa dönüştürür.

Kurtarma filosu yok edilir.

Hikâyenin sonunda oyuncuya yeni bir sinyal gelir.

Bu kez düşman liderinin gemisinden.

Oyuncu aynı temel soruyla karşı karşıyadır:

**Will you answer?**

Yanıt verirse geçmişteki iletişimsizlik döngüsünü kırar.

Yanıt vermezse savaşı kazanır ama kişisel olarak aynı kaybı yeniden yaşar.

Hikâyenin en önemli düşüncesi:

**Sometimes, the difference between war and peace is simply answering a call.**

---

# 17. NARRATIVE IMPLEMENTATION NOTES FOR CLAUDE

Bu hikâye mevcut oynanışın basitliğini bozmadan uygulanmalıdır.

### Zorunlu sinematik anlar

1. Oyun başında 7 panellik giriş.
2. Bölüm 5 sonunda ilk bölge geçişi.
3. Bölüm 10 sonunda ikinci bölge geçişi ve ilk kişisel ipucu.
4. Bölüm 15 sonunda büyük gerçek ve ikinci kişisel ipucu.
5. Bölüm 20'de boss savaşının ardından interaktif karar.
6. Seçime göre iki farklı final sineması.

### Teknik tasarım kuralları

- Hikâye panelleri kısa ve mobil ekran için okunabilir olmalı.
- Oyuncunun ana kontrol mekaniği değişmemeli.
- Final boss'un canı sıfıra indiğinde doğrudan patlama animasyonu çalışmamalı.
- Boss önce yenilmiş ve savunmasız duruma geçmeli.
- Son çağrı ekranda görünmeli.
- Oyun karar sırasında duraklatılmalı.
- Oyuncunun seçimine göre ilgili son oynatılmalı.
- ANSWER seçeneğinde boss hayatta kalmalı.
- IGNORE seçeneğinde boss yok edilmeli.
- Her iki sonda da ana gezegen ve Astra halkının kurtuluş ihtimali korunmalı.
- Void Leader'ın kimliği finalden önce açıkça belirtilmemeli.
- "See you among the stars" ipuçları aynı ifade olarak tekrar etmeli.
- Finalde "Come home" ve "Maybe you saved two" ifadeleri korunmalı.

---

# 18. OPEN CREATIVE DECISIONS

Henüz kesinleştirilmemiş ayrıntılar:

**1. Ana gezegenin adı**

Earth yerine özgün bir bilimkurgu gezegen ismi kullanılacak.

**2. Kardeşlerin isimleri**

Oyuncu karakteri ve Void Leader'ın gerçek isimleri henüz belirlenmedi.

**3. Dark Wave'in tam bilimsel açıklaması**

Genel mantık belli. Gerekirse daha tutarlı bir bilimkurgu açıklaması geliştirilebilir.

**4. Hikâyedeki zaman aralığı**

Astra'nın kaybolmasından oyunun başlamasına kadar kaç yıl geçtiği henüz belirlenmedi.

Bu süre, kardeşlerin yaşları ve mutasyonların seviyesiyle tutarlı olmalı.

**5. Kardeş ipuçlarının kesin sunumu**

"See you among the stars" ifadesi kararlaştırıldı.

Ancak ipuçlarının ses kaydı, görsel kayıt veya kısa metin paneli olarak nasıl gösterileceği belirlenecek.

**6. Finalde ağabeyin dönüşümü**

Kardeşini tanımasının neden teslim olmaya yeteceği inandırıcı biçimde kurulmalı. (2026-12-05 ÇÖZÜLDÜ: Son A'ya 'I told myself it was for them. The pods. The mines...' paneli eklendi.)

Yalnızca aile bağına değil, yenilgiye, daha önceki şüphelerine ve Astra halkına verdiği zararı fark etmesine dayanmalı.

---

# 19. FINAL STORY SUMMARY

Humanity colonized a distant planet called Astra.

When a catastrophic event known as the Dark Wave struck, all contact was lost. The home planet eventually declared the colony dead.

But Astra survived.

Its people changed. Some rebuilt their lives. Others turned their grief into anger.

Years later, a desperate signal reached the home planet.

A rescue fleet was sent.

It was an ambush.

One pilot survived.

Hunting the attackers across deep space, an asteroid belt, a nebula, and the edge of a black hole, the pilot slowly uncovered the truth.

The enemy was human.

The rebellion was born from the very colony everyone believed had died.

At the end of the journey, the pilot defeated the Void Leader.

Then came one final transmission.

A choice.

Answer the call, and discover a brother long thought dead — with one last chance to bring him home.

Ignore it, and win the war, only to discover the truth too late.

Either way, the forgotten people of Astra would finally be heard.

But only one choice could bring both brothers home.

**You came to save one planet.**

**Maybe you saved two.**

THE END

---

# ESKİ VERSİYON (oyunda şu an duran metinler, 2026-11-05 itibarıyla)

Neden değişti: girişte düşmanların mutasyona uğramış insanlar olduğu açıkça söyleniyordu (sürpriz baştan veriliyordu); "Come home" finaline rağmen tüm koloni kötü görünüyordu; "Two planets. One night." — çok uzak iki gezegenin aynı gece aynı felaketi yaşaması mantıksızdı; bölge geçişlerinde hiç ipucu yoktu.

**Giriş:**
1. Humanity discovered a new planet: Astra. Thousands of settlers set out with hope.
2. Then the Dark Wave came. No one was ready. Two planets. One night.
3. Those stranded on Astra transformed. Mutated. They could never return home — they were not welcomed.
4. From the ruins, rage was born. They built the Void Colony. First to survive. Then for revenge.
5. Now they are coming. The planet is weak. The army is gone.
6. Only you remain. And that has to be enough.

**Bölge geçişleri:**
- 1→2: The advance fleet has been destroyed. But the main fleet retreated into the asteroid belt. You have no choice but to follow.
- 2→3: The asteroid belt is clear. But the Void Colony's command center is hidden deep in the nebula. This ends there.
- 3→4: The command center is down. Only their leader remains. They're waiting for you near the black hole.

**Final:**
1. The Void Leader is gone — swallowed by the black hole it called home.
2. Without their leader, the Void Colony's fleet stops. Then, one by one, they lower their weapons.
3. They were never monsters. Only survivors — abandoned, changed, and afraid.
4. A new message is sent toward Astra. Not a warning this time. Two words: "Come home."
5. You came to save one planet. Maybe you saved two.
6. THE END
