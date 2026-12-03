#!/usr/bin/env python3
"""
Audit Remediation Script (GAP-04 & GAP-09):
  1. Purges MADLAD-400 biomedical/off-domain hallucinations across Swahili (sw)
     15s & 90s WebVTT captions (plus detected Javanese/Marathi/Tagalog caption
     hallucinations), aligning timestamps and scientific 3-point primers with en.vtt.
  2. Fixes duplicate episode title prefixes in src/data/radio-feed.json,
     public/radio/rss.xml, and public/radio/en/rss.xml (clean `Ep. 29 · ...`),
     and wires 24 kbps Opus <podcast:alternateEnclosure> across all 29 English episodes.
  3. Cleans all 30 non-English public/radio/<lang>/rss.xml feeds:
     - Removes all 17 untranslated English episodes (ep17..ep01).
     - Removes quarantined / MT-hallucinated 90s .m4a items (sw, am, my, pa, jv, mr, yo).
     - Adds localized EU AI Act Art. 50 / GB 45438-2025 synthetic narration disclosure
       and explicit pointer to https://research.openie.dev/radio/en/rss.xml for the
       complete 29-episode English broadcast catalog.
     - Validates every RSS XML file with xml.etree.ElementTree.parse.
"""
from __future__ import annotations

import glob
import json
import os
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from xml.sax.saxutils import escape as xml_escape

ROOT = Path(__file__).resolve().parents[2]
BASE = "https://research.openie.dev"


def write_text(rel_path: str, content: str) -> None:
    target = ROOT / rel_path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")


# ---------------------------------------------------------------------------
# 1. Faithful Swahili (sw) WebVTT Repairs (and detected jv/mr/tl VTT repairs)
# ---------------------------------------------------------------------------
SW_15S_COMPILED_AGENCY = """WEBVTT
NOTE OpenIE Planetary 15s v1.0 — from-ephemeral-inference-to-compiled-agency (sw) · Repaired Scientific Translation

1
00:00:00.220 --> 00:00:11.273
[key chime: lookup cascade intercepts query] <v Narrator>Kwanza, kompyuta za hali ya juu zinakuwa nafuu kwa kila mtu pale mifumo ghali ya neva inapotumika kama njia ya mwisho nyuma ya majedwali ya haraka ya kutafuta ya ndani, faharasa za utafutaji, na vitatuzi kamili.

2
00:00:11.613 --> 00:00:23.626
[low pulse: 5V board shunt baseline holds steady] <v Narrator>Pili, kubana uzito chini ya biti moja huokoa kumbukumbu, lakini kuufungua tena kuwa nambari za nukta-inayoelea wakati wa utekelezaji hupoteza nishati ya bodi ya saketi zaidi ya mara 80 kuliko kuendesha mantiki ya nambari kamili zilizofungashwa moja kwa moja.

3
00:00:23.966 --> 00:00:38.806
[lock tone: cryptographic kernel hash verified] <v Narrator>Tatu, kiini kimoja cha nambari kamili kinachokaguliwa kwa alama za kriptografia hutoa jibu lilelile kamili kwenye vichakataji, kadi za michoro, WebAssembly, mantiki ya maunzi, na vidhibiti vidogo, kikisimama mara moja iwapo uzito mmoja utabadilika.
"""

SW_15S_COMM_AVALANCHE = """WEBVTT
NOTE OpenIE Planetary 15s v1.0 — communication-avalanche (sw) · Verified Scientific Translation

1
00:00:00.220 --> 00:00:08.873
Kwanza, kuanzia vijidudu vya kale hadi akiliunde ya kisasa, makundi hukua kwa kushirikiana ishara kupitia viwango vikali na milango ya usalama.

2
00:00:09.213 --> 00:00:17.973
Pili, kuamka kunakoendeshwa na matukio na ukaguzi uliosainiwa huzuia mabadiliko mabaya na kutoa kazi nyingi zaidi iliyothibitishwa kwa kila juli.

3
00:00:18.313 --> 00:00:26.980
Tatu, mbinu 10 za akiliunde huungana kupitia taratibu ndogo zilizokusanywa, huku viunganishi vya neva na kompyuta vya baadaye vikizingatia ridhaa kali.
"""

SW_15S_RCE_COMPILE = """WEBVTT
NOTE OpenIE Planetary 15s v1.0 — rce-compile (sw) · Verified Scientific Translation

1
00:00:00.220 --> 00:00:07.948
Kwanza, vikusanyaji halisi huvunja sheria yoyote moja ya maelezo, hivyo utafiti huu unafafanua kipimo cha sehemu saba badala yake.

2
00:00:08.288 --> 00:00:16.909
Pili, uboreshaji wa juu zaidi wa kikusanyaji hutumia nishati ya awali ambayo hailipi tena kwenye asilimia 30 ya programu za majaribio.

3
00:00:17.249 --> 00:00:25.901
Tatu, kuweka alama ya kidijitali kwenye msimbo kwa nafasi ya kigezo hutumia tena miundo bila mchanganyiko wowote, na kupunguza nishati ya kukusanya Rust mara 400.
"""

SW_15S_GAME_ENGINES = """WEBVTT
NOTE OpenIE Planetary 15s v1.0 — game-engines (sw) · Verified Scientific Translation

1
00:00:00.220 --> 00:00:08.892
Kwanza, kwa kutumia fizikia ya nambari kamili, muundo mmoja wa mchezo huchezwa tena sawasawa katika Windows, macOS, Linux, na injini kuu.

2
00:00:09.232 --> 00:00:17.609
Pili, hesabu ya kawaida ya desimali hutofautiana kati ya mifumo ya uendeshaji ndani ya fremu 37, ikitenganisha migongano yenye mabadiliko makali.

3
00:00:17.949 --> 00:00:24.229
Tatu, kadi za michoro hutofautiana kidogo kwenye pikseli, hivyo uchoraji hukaa salama nyuma ya mlango wa ustahimilivu wa mwonekano wa upande mmoja.
"""

SW_90S_COMPILED_AGENCY = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — from-ephemeral-inference-to-compiled-agency (sw) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:20.135
[key chime: lookup cascade intercepts query] <v Narrator>Kwanza, kompyuta za hali ya juu zinakuwa nafuu kwa kila mtu pale mifumo ghali ya neva inapotumika kama njia ya mwisho nyuma ya majedwali ya haraka ya kutafuta ya ndani, faharasa za utafutaji, na vitatuzi kamili. Pili, kubana uzito chini ya biti moja huokoa kumbukumbu, lakini kuufungua tena kuwa nambari za nukta-inayoelea wakati wa utekelezaji hupoteza nishati ya bodi ya saketi zaidi ya mara 80 kuliko kuendesha mantiki ya nambari kamili zilizofungashwa moja kwa moja.

2
00:00:20.295 --> 00:00:32.082
[low pulse: 5V board shunt baseline holds steady] <v Narrator>Tatu, kiini kimoja cha nambari kamili kinachokaguliwa kwa alama za kriptografia hutoa jibu lilelile kamili kwenye vichakataji, kadi za michoro, WebAssembly, mantiki ya maunzi, na vidhibiti vidogo, kikisimama mara moja iwapo uzito mmoja utabadilika.

3
00:00:32.242 --> 00:00:50.475
[lock tone: cryptographic kernel hash verified] <v Narrator>Katika majukumu 1,500 ya udhibiti thabiti, utafutaji usio na mfumo ulishinda misingi ya neva kwa alama za asilimia 61.60 kwenye miundo ya zana iliyopangwa na alama 20.80 kwenye uridhishaji wa Boolean kwa mikrojuli 1.41 hadi 2.09 za nishati halisi ya kipima-mkondo, ukitenganisha kwa uwazi pengo la alama 12.80 kwenye uandishi wazi wa programu.

4
00:00:50.635 --> 00:01:16.546
<v Narrator>Kwenye kipima-mkondo cha bodi ya volti tano cha AMD Kria chenye mchepuko wa kutofanya kazi wa asilimia 0.09 hadi 0.11, kufungua majedwali ya biti 0.1517 kwa kila uzito kuwa nambari za nukta-inayoelea za biti 32 kulichoma mikrojuli 63,335.56 kwa jumla—mara 81.86 vibaya zaidi kuliko nambari kamili za biti nane—wakati mantiki iliyofungashwa ya Walsh-Hadamard, XNOR, kuhesabu biti, na utafutaji wa biti nne ilishuka hadi mikrojuli 187.49 jumla na mikrojuli 10.30 halisi.

5
00:01:16.706 --> 00:01:37.000
<v Narrator>Kiini kimoja cha nambari kamili kilichothibitishwa kwa heshi kililingana biti-kwa-biti kwenye njia kumi na maunzi sita—kichakataji, michoro ya Radeon 8060S Vulkan, kichakataji na michoro vilivyogawanywa, vekta za WebAssembly, mantiki ya maunzi ya Verilog, na kidhibiti kidogo cha baiti 1,444—kikisimama pindi uzito mmoja unapoguswa pamoja na kanuni 1,315 za kushusha za Kisima cha Kidijitali cha Sayari.

6
00:01:37.160 --> 00:01:58.456
<v Narrator>Kuanzia mwanzo hadi mwisho, mfuatano wa hatua nne wa ukaguzi wa tahajia ulipunguza nishati ya kipima-mkondo cha Kria mara 26.58 jumla na mara 24.49 halisi, ukapunguza nishati ya kipima-mkondo cha Jetson Thor mara 16.26, na kuepusha mara 38.46 ya miito ya hatua ya nne. Risiti zote zina Asili Iliyosainiwa na Kukaguliwa Ndani—hazijapitiwa na maabara za nje—huku juli za kipima-mkondo, kaunta za chipu, makadirio, na zisizopimwa zikiwekwa tofauti kabisa.
"""

SW_90S_DETERMINISTIC_NULL = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — deterministic-null (sw) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:14.882
[key chime: zero-model lookup resolves control task] <v Narrator>Kwanza, vipimo vingi vya akiliunde huruka kikundi cha udhibiti kisicho na mfumo kinachopima kile ambacho utafutaji rahisi tayari unatatua. Pili, kwenye kazi zenye mipaka za hesabu na hifadhidata, jedwali lililogandishwa la kutafuta lililingana na akiliunde ya mawinguni kwenye majaribio 9 kati ya 10.

2
00:00:15.382 --> 00:00:23.382
[low pulse: microjoule shunt baseline] <v Narrator>Tatu, kwenye kazi wazi za uandishi wa programu akiliunde iliongoza mbele, huku kuhifadhi majibu yaliyothibitishwa kukipunguza nishati ya marudio mara 3.6.

3
00:00:23.882 --> 00:00:37.954
[lock tone: bit-exact replay verified] <v Narrator>Iwapo mifumo miwili yenye vigezo bilioni mia moja inapata asilimia 99 kwenye kipimo kilichopangwa, je, mmojawapo ulihitaji kweli mtandao wa neva wakati wa kufanya uamuzi? Bila kikundi cha udhibiti kisicho na mfumo kwenye mtihani huohuo, hakuna anayeweza kutambua tofauti hiyo.

4
00:00:38.454 --> 00:00:54.882
<v Narrator>Tulijenga jedwali la utafutaji la nambari kamili la hatua nane lililothibitishwa biti-kwa-biti kwenye Rust, Go, Python, Julia, na C++, kisha tukafunga alama zake za kidijitali kwenye uthibitisho wa kalenda ya umma ya Bitcoin kabla ya minara ya umma ya nasibu kuzalisha maswali mapya 4,030 yaliyotengwa kwa majaribio.

5
00:00:55.382 --> 00:01:11.222
<v Narrator>Katika matatizo 2,840 yenye mipaka ya hesabu na hifadhidata, mifumo ya mawinguni ilishinda jedwali lililogandishwa kwenye misemo ya wateja isiyoorodheshwa pekee, lakini ikaruka mbele kwa alama za asilimia 44 hadi 95 kwenye vipimo vinne vya uhandisi wa programu vilivyoandikwa nje.

6
00:01:11.722 --> 00:01:21.953
<v Narrator>Pale marekebisho mapya ya neva yaliyothibitishwa yanapoandikwa tena kwenye hifadhi ya kutafuta, mizigo halisi ya kazi yenye marudio hupunguza miito inayojirudia ya mifumo na nishati ya chipu ya ndani kwa mara 3.59.
"""

SW_90S_RCE_COMPILE = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — rce-compile (sw) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:15.332
[key chime: seven-part compiler check starts] <v Narrator>Kwanza, vikusanyaji halisi huvunja sheria yoyote moja ya maelezo, hivyo utafiti huu unafafanua kipimo cha sehemu saba badala yake. Pili, uboreshaji wa juu zaidi wa kikusanyaji hutumia nishati ya awali ambayo hailipi tena kwenye asilimia 30 ya programu za majaribio.

2
00:00:15.832 --> 00:00:24.406
[low pulse: build energy horizon tracked] <v Narrator>Tatu, kuweka alama ya kidijitali kwenye msimbo kwa nafasi ya kigezo hutumia tena miundo bila mchanganyiko wowote, na kupunguza nishati ya kukusanya Rust mara 400.

3
00:00:24.906 --> 00:00:42.841
[lock tone: position-indexed cache hit] <v Narrator>Tulijaribu dai pana—kwamba kila kikusanyaji hushusha maumbo sanifu huku kikifuatilia nishati na kuhifadhi maana—dhidi ya familia 12 za vikusanyaji halisi. Kivitendo, hakuna kinachofuatilia juli, hakuna kinachoheshi msimbo usio na majina, na zana za kiotomatiki za kupima hitilafu zimefichua maelfu ya kasoro kwenye vikusanyaji vya C.

4
00:00:43.341 --> 00:01:00.384
<v Narrator>Kufafanua upya ukusanyaji kama kiwango cha sehemu saba hutuwezesha kupima mipaka kamili ya marejesho ya nishati kwenye viini 20 na ngazi 15 za zana: C iliyoboreshwa huishinda Python baada ya mizunguko 2,490, huku maktaba shirikishi za wakati wa utekelezaji za Rust zikipunguza nishati ya ujenzi mara 20.

5
00:01:00.884 --> 00:01:18.984
<v Narrator>Kufuta tu majina ya vigezo kulisababisha migongano hatari 150 ya hifadhi ya muda kila vigezo viwili vilipobadilishana majukumu. Kubadilisha majina kwa nafasi za ufungaji za De Bruijn kulipata makosa sifuri kwenye vibadala 500 vilivyothibitishwa na kupunguza ujenzi upya wa C na Rust hadi mara 448.

6
00:01:19.484 --> 00:01:29.440
<v Narrator>Takwimu zote za nishati zinatokana na kaunta za ndani za kichakataji cha Linux badala ya mita ya nje ya ukutani ya wati, na kila nukuu ya nje hubeba beji wazi ya uthibitisho.
"""

SW_90S_AI_READS_HUMAN = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — ai-reads-human (sw) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:16.158
[key chime: binary schema frame arrives] <v Narrator>Kwanza, kompyuta mara nyingi hubadilishana data katika miundo ya maandishi iliyoandikwa kwa macho ya mwanadamu, na kulazimisha mashine kufanya kazi ya ziada. Pili, kusoma maandishi ya usanidi yaliyoingizwa ndani kulichukua nishati ya chipu zaidi ya mara 2,000 kuliko kusoma nambari fupi za mashine.

2
00:00:16.658 --> 00:00:24.468
[low pulse: chip counter tracks parse cost] <v Narrator>Tatu, kukatakata maandishi yaliyopangwa kuwa vipande vya maneno vya akiliunde kulichoma nishati mara 12 zaidi kuliko kuchambua maandishi yenyewe.

3
00:00:24.968 --> 00:00:41.722
[lock tone: compact integer record committed] <v Narrator>Miundo iliyojaa mabano yenye mikunjo, koma, na nafasi zilizoingizwa ndani iliundwa ili watu waweze kukagua faili kwa urahisi kwenye vihariri vya maandishi. Hata hivyo mifumo ya kisasa ya zana za akiliunde hupitisha mamilioni ya rekodi hizo ndefu za maandishi kutoka mashine hadi mashine bila mwanadamu kutazama kamwe.

4
00:00:42.222 --> 00:00:59.589
<v Narrator>Tuliita kazi hii ya ziada kodi ya ukinzani wa muundo na tukapima mizigo 34 ya uchanganuzi na ugawaji wa maneno kwenye rekodi 20,000. Kuendesha kila jaribio ndani ya mchakato uliotengwa wa mfanyakazi kwenye kichakataji cha Apple kulitenganisha kwa usahihi gharama ndogo za uchanganuzi kutokana na kelele za shughuli za nyuma za kompyuta mpakato.

5
00:01:00.089 --> 00:01:17.771
<v Narrator>Kufungua rekodi ya jozi ya baiti 23 kulitumia nanojuli 280. Maandishi ya kawaida yenye mabano yalitumia karibu mara 8 zaidi, maandishi yaliyoingizwa ndani yaliyokusanywa yalitumia mara 249 zaidi, na maandishi yaliyoingizwa ndani ya Python tupu yalichoma nishati ya chipu mara 2,054 zaidi.

6
00:01:18.271 --> 00:01:31.355
<v Narrator>Hata kuongeza nafasi mbili za mpangilio wa kupendeza kuliongeza zaidi ya mara mbili nishati ya ugawaji wa maneno wa akiliunde hadi mikrojuli 71 kwa kila rekodi. Weka mabomba ya ndani ya mashine yakiwa mafupi na ya kibainari, na panga maandishi pale tu watu wanaposoma.
"""

# Also repair detected Javanese (jv) & Marathi (mr) 90s VTTs that had MADLAD hallucinations
JV_90S_COMPILED_AGENCY = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — from-ephemeral-inference-to-compiled-agency (jv) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:20.135
<v Narrator>Kapisan, komputasi maju dadi terjangkau kanggo kabeh wong nalika model saraf sing larang mung dianggo minangka pilihan pungkasan ing mburi tabel goleki lokal sing cepet, indeks telusuran, lan pemecah eksak. Kapindho, mampet bobot ing ngisor siji bit ngirit memori, nanging mbukak maneh dadi angka floating-point nalika mlaku mbuwang luwih saka 80 tikel energi papan sirkuit tinimbang nglakokake logika integer langsung.

2
00:00:20.295 --> 00:00:32.082
<v Narrator>Katelu, siji kernel integer sing dipriksa nganggo hash kriptografi ngasilake wangsulan sing persis padha ing prosesor, kertu grafis, WebAssembly, logika piranti keras, lan mikrokontroler, mandheg seketika yen ana siji bobot sing owah.

3
00:00:32.242 --> 00:00:50.475
<v Narrator>Ing 1.500 tugas kontrol deterministik, tabel goleki tanpa model ngalahake baseline saraf nganti 61,60 poin persentase ing skema piranti terstruktur lan 20,80 poin ing kepuasan Boolean kanthi energi shunt bersih 1,41 nganti 2,09 mikrojoule, misahake kesenjangan kode terbuka 12,80 poin kanthi resik.

4
00:00:50.635 --> 00:01:16.546
<v Narrator>Ing shunt papan lima volt AMD Kria kanthi drift idle 0,09 nganti 0,11 persen, mbukak matriks 0,1517 bit saben bobot dadi float 32-bit ngobong 63.335,56 mikrojoule kotor—81,86 tikel luwih boros tinimbang integer 8-bit—dene logika integer Walsh-Hadamard, XNOR, popcount, lan tabel nibble mudhun dadi 187,49 mikrojoule kotor lan 10,30 mikrojoule bersih.

5
00:01:16.706 --> 00:01:37.000
<v Narrator>Siji kernel integer sing diverifikasi hash cocog bit-demi-bit ing sepuluh jalur lan enem piranti—prosesor, grafis Radeon 8060S Vulkan, prosesor-grafis terpisah, vektor WebAssembly, logika piranti keras Verilog, lan mikrokontroler 1.444-byte—mandheg yen ana owah-owahan siji bobot bebarengan karo 1.315 resep kompilasi Planetary Digital Well.

6
00:01:37.160 --> 00:01:58.456
<v Narrator>Saka wiwitan nganti pungkasan, kaskade papat tahap ngurangi energi shunt Kria 26,58 tikel kotor lan 24,49 tikel bersih, ngurangi energi shunt Jetson Thor 16,26 tikel, lan nyegah 38,46 tikel panggilan tahap papat. Kabeh kuitansi minangka Signed Provenance, Self-Checked, kanthi ukuran joule shunt, chip-counter, estimasi, lan unmetered dipisahake kanthi ketat.
"""

MR_90S_COMPILED_AGENCY = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — from-ephemeral-inference-to-compiled-agency (mr) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:20.135
<v Narrator>पहिले, जेव्हा महागडे न्यूरल मॉडेल्स वेगवान स्थानिक लुकअप टेबल्स, शोध निर्देशांक आणि अचूक सॉल्व्हर्सच्या मागे शेवटचा पर्याय म्हणून वापरले जातात तेव्हा प्रगत संगणन सर्वांसाठी परवडणारे ठरते. दुसरे, एका बिटपेक्षा कमी वजन संकुचित केल्याने मेमरी वाचते, परंतु रनटाइममध्ये त्यांना पुन्हा फ्लोटिंग-पॉइंट संख्यांमध्ये उघडल्याने थेट पॅक्ड पूर्णांक लॉजिक चालवण्यापेक्षा ८० पटीहून अधिक सर्किट-बोर्ड ऊर्जा वाया जाते.

2
00:00:20.295 --> 00:00:32.082
<v Narrator>तिसरे, क्रिप्टोग्राफिक हॅशने तपासलेले एकच पूर्णांक कर्नल प्रोसेसर, ग्राफिक्स कार्ड, वेबअसेंब्ली, हार्डवेअर लॉजिक आणि मायक्रोकंट्रोलरवर तंतोतंत तेच उत्तर देते आणि एकच वजन बदलल्यास त्वरित थांबते.

3
00:00:32.242 --> 00:00:50.475
<v Narrator>१,५०० निश्चित नियंत्रण कार्यांमध्ये, शून्य-मॉडेल लुकअपने संरचित टूल स्कीमावर ६१.६० टक्के गुणांनी आणि बूलियन समाधानावर २०.८० गुणांनी १.४१ ते २.०९ मायक्रोजूल निव्वळ शंट ऊर्जेत न्यूरल बेसलाइनला मागे टाकले आणि १२.८० गुणांची ओपन कोडिंग तफावत स्पष्टपणे वेगळी केली.

4
00:00:50.635 --> 00:01:16.546
<v Narrator>०.०९ ते ०.११ टक्के आयडल ड्रिफ्ट असलेल्या AMD Kria पाच-व्होल्ट बोर्ड शंटवर, ०.१५१७ बिट्स-प्रति-वजन मॅट्रिक्स ३२-बिट फ्लोट्समध्ये उघडताना ६३,३३५.५६ मायक्रोजूल एकूण ऊर्जा खर्च झाली—८-बिट पूर्णांकांपेक्षा ८१.८६ पट जास्त—तर पॅक्ड पूर्णांक वॉल्श-हदामार्ड, XNOR, बिट-काउंट आणि निबल लुकअप १८७.४९ मायक्रोजूल एकूण आणि १०.३० मायक्रोजूल निव्वळ ऊर्जेवर आले.

5
00:01:16.706 --> 00:01:37.000
<v Narrator>हॅश-तपासलेले एक पूर्णांक कर्नल दहा मार्ग आणि सहा फॅब्रिक्सवर—प्रोसेसर, Radeon 8060S Vulkan ग्राफिक्स, विभाजित प्रोसेसर-ग्राफिक्स, वेबअसेंब्ली व्हेक्टर्स, Verilog हार्डवेअर लॉजिक आणि १,४४४-बाइट मायक्रोकंट्रोलर—बिट-टू-बिट जुळले.

6
00:01:37.160 --> 00:01:58.456
<v Narrator>सुरुवातीपासून शेवटपर्यंत, चार-टप्प्यांच्या स्पेलचेक कॅस्केडने Kria शंट ऊर्जा २६.५८ पट एकूण आणि २४.४९ पट निव्वळ कमी केली, Jetson Thor शंट ऊर्जा १६.२६ पट कमी केली आणि चौथ्या टप्प्यातील कॉल्स ३८.४६ पटीने टाळले. सर्व पावत्या Signed Provenance, Self-Checked असून शंट, चिप-काउंटर, अंदाजित आणि न मोजलेले जूल पूर्णपणे स्वतंत्र ठेवले आहेत.
"""

JV_90S_DETERMINISTIC_NULL = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — deterministic-null (jv) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:14.882
<v Narrator>Kapisan, akeh tolok ukur AI ngliwati klompok kontrol tanpa model sing nguji apa sing wis bisa dirampungake dening tabel goleki prasaja. Kapindho, ing tugas matematika lan basis data sing diwatesi, tabel goleki beku imbang karo AI awan ing 9 saka 10 tes.

2
00:00:15.382 --> 00:00:23.382
<v Narrator>Katelu, ing tugas pemrograman terbuka AI unggul adoh, dene nyimpen wangsulan sing wis diverifikasi ngurangi energi balenan ping 3,6.

3
00:00:23.882 --> 00:00:37.954
<v Narrator>Yen rong model satus milyar parameter padha entuk skor 99 persen ing tolok ukur terstruktur, apa salah sijine pancen butuh jaringan saraf nalika mutusake? Tanpa klompok kontrol tanpa model ing ujian sing padha, ora ana sing bisa mbedakake.

4
00:00:38.454 --> 00:00:54.882
<v Narrator>Kita mbangun tabel goleki integer wolu langkah sing diverifikasi bit-demi-bit ing Rust, Go, Python, Julia, lan C++, banjur nyathet sidik jari digitale ing bukti tanggalan Bitcoin sadurunge suar acak publik nggawe 4.030 soal uji anyar.

5
00:00:55.382 --> 00:01:11.222
<v Narrator>Ing 2.840 soal matematika lan basis data sing diwatesi, model awan mung ngalahake tabel beku ing ukara pelanggan sing durung diindeks, nanging unggul 44 nganti 95 poin persentase ing papat tolok ukur rekayasa piranti lunak eksternal.

6
00:01:11.722 --> 00:01:21.953
<v Narrator>Nalika dandan saraf anyar sing wis diverifikasi ditulis maneh menyang panyimpenan tabel goleki, beban kerja nyata ngurangi panggilan model balenan lan energi chip lokal ping 3,59.
"""

JV_90S_RCE_COMPILE = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — rce-compile (jv) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:15.332
<v Narrator>Kapisan, kompiler nyata nglanggar hukum deskriptif tunggal apa wae, mula panliten iki netepake ukuran pitu bagean. Kapindho, optimisasi kompiler maksimum ngobong energi wiwitan sing ora tau balik modal ing 30 persen program uji.

2
00:00:15.832 --> 00:00:24.406
<v Narrator>Katelu, menehi sidik jari kode miturut posisi variabel nggunakake maneh asil kompilasi tanpa salah campur, ngurangi energi kompilasi Rust ping 400.

3
00:00:24.906 --> 00:00:42.841
<v Narrator>Kita nguji klaim amba—yen saben kompiler mudhunake wujud kanonik karo nglacak energi lan njaga makna—marang 12 kulawarga kompiler nyata. Ing praktike, ora ana sing nglacak joule, ora ana sing nge-hash kode tanpa jeneng, lan fuzzer otomatis nemokake ewonan cacat kompiler C.

4
00:00:43.341 --> 00:01:00.384
<v Narrator>Ngrumusake maneh kompilasi minangka standar pitu bagean ngidini kita ngukur wates balik modal energi ing 20 kernel lan 15 tingkat piranti: C teroptimasi ngalahake Python sawise 2.490 eksekusi, dene pustaka runtime Rust bersama ngurangi energi kompilasi ping 20.

5
00:01:00.884 --> 00:01:18.984
<v Narrator>Mung mbusak jeneng variabel nyebabake 150 tabrakan cache mbebayani saben rong variabel ijol peran. Ngganti jeneng nganggo posisi ikatan De Bruijn ngasilake nol salah cocog ing 500 mutan terverifikasi lan ngurangi kompilasi ulang C lan Rust nganti ping 448.

6
00:01:19.484 --> 00:01:29.440
<v Narrator>Kabeh angka energi asale saka pencacah prosesor Linux internal dudu wattmeter tembok eksternal, lan saben sitasi eksternal nggawa lencana verifikasi sing jelas.
"""

JV_90S_AI_READS_HUMAN = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — ai-reads-human (jv) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:16.158
<v Narrator>Kapisan, komputer kerep ijol-ijolan data nganggo format teks sing ditulis kanggo mripat manungsa, meksa mesin nindakake kerja tambahan. Kapindho, maca teks konfigurasi sing diindentasi butuh luwih saka 2.000 tikel energi chip tinimbang maca angka mesin sing ringkes.

2
00:00:16.658 --> 00:00:24.468
<v Narrator>Katelu, mecah teks terstruktur dadi potongan tembung AI ngobong energi 12 tikel luwih akeh tinimbang ngurai teks iku dhewe.

3
00:00:24.968 --> 00:00:41.722
<v Narrator>Format sing kebak kurung kurawal, koma, lan spasi indentasi dirancang supaya manungsa bisa mriksa berkas kanthi gampang ing editor teks. Nanging jalur piranti AI modern ngirim yutan cathetan teks dawa iku saka mesin menyang mesin tanpa tau dideleng manungsa.

4
00:00:42.222 --> 00:00:59.589
<v Narrator>Kita menehi jeneng kerja tambahan iki pajeg impedansi lan nguji 34 beban kerja penguraian lan pemecahan tembung ing 20.000 cathetan ing prosesor Apple kanthi proses pekerja terisolasi.

5
00:01:00.089 --> 00:01:17.771
<v Narrator>Mbukak cathetan biner 23-byte nggunakake 280 nanojoule. Teks kurung standar nggunakake meh 8 tikel luwih akeh, teks indentasi terkompilasi 249 tikel luwih akeh, lan teks indentasi Python murni ngobong 2.054 tikel luwih akeh energi chip.

6
00:01:18.271 --> 00:01:31.355
<v Narrator>Malah nambah rong spasi indentasi tikel luwih saka loro energi pemecahan tembung AI dadi 71 mikrojoule saben cathetan. Jaga pipa internal mesin tetep ringkes lan biner, lan format teks mung nalika diwaca manungsa.
"""

MR_90S_DETERMINISTIC_NULL = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — deterministic-null (mr) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:14.882
<v Narrator>पहिले, बहुतेक AI बेंचमार्क साधे लुकअप आधीच काय सोडवते हे तपासणारा शून्य-मॉडेल नियंत्रण गट वगळतात. दुसरे, मर्यादित गणित आणि डेटाबेस कार्यांवर गोठवलेल्या लुकअप टेबलने १० पैकी ९ चाचण्यांवर क्लाउड AI ची बरोबरी केली.

2
00:00:15.382 --> 00:00:23.382
<v Narrator>तिसरे, खुल्या कोडिंग कार्यांवर AI ने मोठी आघाडी घेतली, तर तपासलेली उत्तरे कॅश केल्याने वारंवार लागणारी ऊर्जा ३.६ पटीने कमी झाली.

3
00:00:23.882 --> 00:00:37.954
<v Narrator>जर शंभर-अब्ज पॅरामीटरचे दोन मॉडेल्स संरचित बेंचमार्कवर ९९ टक्के गुण मिळवत असतील, तर निर्णयाच्या वेळी खरोखर न्यूरल नेटवर्कची गरज होती का? त्याच परीक्षेवर शून्य-मॉडेल नियंत्रण गटाशिवाय कोणीही हा फरक ओळखू शकत नाही.

4
00:00:38.454 --> 00:00:54.882
<v Narrator>आम्ही Rust, Go, Python, Julia आणि C++ वर बिट-टू-बिट तपासलेले आठ-टप्प्यांचे पूर्णांक लुकअप टेबल तयार केले आणि सार्वजनिक रँडमनेस बीकन्सनी ४,०३० नवीन प्रश्न तयार करण्यापूर्वी त्याचे डिजिटल ठसे सार्वजनिक Bitcoin कॅलेंडर पुराव्यावर नोंदवले.

5
00:00:55.382 --> 00:01:11.222
<v Narrator>२,८४० मर्यादित गणित आणि डेटाबेस प्रश्नांमध्ये क्लाउड मॉडेल्सनी केवळ अनइंडेक्स्ड ग्राहक वाक्यरचनेवर गोठवलेल्या टेबलला मागे टाकले, परंतु चार बाह्य सॉफ्टवेअर अभियांत्रिकी बेंचमार्कवर ४४ ते ९५ टक्के गुणांनी आघाडी घेतली.

6
00:01:11.722 --> 00:01:21.953
<v Narrator>जेव्हा नव्याने तपासलेल्या न्यूरल दुरुस्त्या पुन्हा लुकअप स्टोअरमध्ये लिहिल्या जातात, तेव्हा प्रत्यक्ष कामाच्या भारांमध्ये वारंवार होणारे मॉडेल कॉल्स आणि स्थानिक चिप ऊर्जा ३.५९ पटीने कमी होते.
"""

MR_90S_RCE_COMPILE = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — rce-compile (mr) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:15.332
<v Narrator>पहिले, प्रत्यक्ष कंपायलर्स कोणताही एकच वर्णनात्मक नियम मोडतात, म्हणून हा अभ्यास त्याऐवजी सात-भागांचे मोजमाप निश्चित करतो. दुसरे, कमाल कंपायलर ऑप्टिमायझेशन ३० टक्के चाचणी प्रोग्राम्सवर कधीही परतफेड न होणारी सुरुवातीची ऊर्जा जाळते.

2
00:00:15.832 --> 00:00:24.406
<v Narrator>तिसरे, व्हेरिएबलच्या स्थानानुसार कोडचे फिंगरप्रिंट घेतल्याने शून्य गोंधळासह बिल्ड्स पुन्हा वापरले जातात आणि Rust कंपायल ऊर्जा ४०० पटीने कमी होते.

3
00:00:24.906 --> 00:00:42.841
<v Narrator>प्रत्येक कंपायलर ऊर्जा मोजत आणि अर्थ जपत कॅनॉनिकल रूपांत रूपांतर करतो हा दावा आम्ही १२ प्रत्यक्ष कंपायलर कुटुंबांवर तपासला. प्रत्यक्षात कोणीही जूल मोजत नाही, कोणीही नाव-मुक्त कोड हॅश करत नाही आणि स्वयंचलित फझर्सनी हजारो C कंपायलर दोष शोधले आहेत.

4
00:00:43.341 --> 00:01:00.384
<v Narrator>कंपायलेशनची सात-भागांच्या मानकात पुनर्मांडणी केल्याने २० कर्नल्स आणि १५ टूलचेन स्तरांवर अचूक ऊर्जा परतावा मोजता येतो: ऑप्टिमाइझ केलेले C २,४९० धावांनंतर Python ला मागे टाकते, तर सामायिक Rust रनटाइम लायब्ररी बिल्ड ऊर्जा २० पटीने कमी करतात.

5
00:01:00.884 --> 00:01:18.984
<v Narrator>केवळ व्हेरिएबलची नावे पुसल्याने दोन व्हेरिएबल्सनी जागा बदलताच १५० धोकादायक कॅश धडका झाल्या. De Bruijn बाइंडिंग स्थानांनी नावे बदलल्यावर ५०० तपासलेल्या म्युटंट्समध्ये शून्य चुकीच्या जुळण्या झाल्या आणि C व Rust पुनर्बांधणी ४४८ पटींपर्यंत कमी झाली.

6
00:01:19.484 --> 00:01:29.440
<v Narrator>सर्व ऊर्जा आकडे बाह्य वॉल वॅटमीटरऐवजी अंगभूत Linux प्रोसेसर काउंटर्समधून आले आहेत आणि प्रत्येक बाह्य संदर्भावर स्पष्ट पडताळणी बॅज आहे.
"""

MR_90S_AI_READS_HUMAN = """WEBVTT
NOTE OpenIE Planetary 90s v1.0 — ai-reads-human (mr) · Repaired Scientific Translation

1
00:00:00.320 --> 00:00:16.158
<v Narrator>पहिले, संगणक अनेकदा मानवी डोळ्यांसाठी लिहिलेल्या मजकूर स्वरूपात डेटाची देवाणघेवाण करतात, ज्यामुळे मशीन्सना अतिरिक्त काम करावे लागते. दुसरे, इंडेंट केलेला कॉन्फिगरेशन मजकूर वाचण्यासाठी संक्षिप्त मशीन संख्या वाचण्यापेक्षा २,००० पटींहून अधिक चिप ऊर्जा लागली.

2
00:00:16.658 --> 00:00:24.468
<v Narrator>तिसरे, संरचित मजकुराचे AI शब्द-तुकड्यांत विभाजन करताना खुद्द मजकूर पार्स करण्यापेक्षा १२ पट अधिक ऊर्जा खर्च झाली.

3
00:00:24.968 --> 00:00:41.722
<v Narrator>महिरपी कंस, स्वल्पविराम आणि इंडेंट केलेल्या जागांनी भरलेली स्वरूपे लोकांना मजकूर संपादकात फाइल्स सहज तपासता याव्यात म्हणून बनवली गेली होती. तरीही आधुनिक AI टूल पाइपलाइन्स असे लाखो लांबलचक मजकूर रेकॉर्ड्स मानवी नजरेविना केवळ मशीनकडून मशीनकडे पाठवतात.

4
00:00:42.222 --> 00:00:59.589
<v Narrator>आम्ही या अतिरिक्त कामाला इम्पीडन्स टॅक्स नाव दिले आणि २०,००० रेकॉर्ड्सवर ३४ पार्सिंग व शब्द-विभाजन भारांची Apple प्रोसेसरवरील वेगळ्या वर्कर प्रक्रियेत चाचणी केली.

5
00:01:00.089 --> 00:01:17.771
<v Narrator>२३-बाइट बायनरी रेकॉर्ड उघडण्यासाठी २८० नॅनोजूल लागले. नेहमीच्या कंसातील मजकुराला सुमारे ८ पट, कंपाइल्ड इंडेंटेड मजकुराला २४९ पट आणि शुद्ध Python इंडेंटेड मजकुराला २,०५४ पट अधिक चिप ऊर्जा लागली.

6
00:01:18.271 --> 00:01:31.355
<v Narrator>सुंदर दिसण्यासाठी केवळ दोन स्पेसचे इंडेंटेशन जोडल्यानेही AI शब्द-विभाजन ऊर्जा दुपटीहून वाढून प्रति रेकॉर्ड ७१ मायक्रोजूल झाली. अंतर्गत मशीन पाइप्स संक्षिप्त व बायनरी ठेवा आणि माणसे वाचतील तेव्हाच मजकूर फॉरमॅट करा.
"""


def repair_vtts() -> list[str]:
    repaired = []
    vtt_map = {
        "public/media/tv/planetary-15s/captions/from-ephemeral-inference-to-compiled-agency/sw.vtt": SW_15S_COMPILED_AGENCY,
        "public/media/tv/planetary-15s/captions/compiled-agency/sw.vtt": SW_15S_COMPILED_AGENCY,
        "public/media/tv/planetary-15s/captions/communication-avalanche/sw.vtt": SW_15S_COMM_AVALANCHE,
        "public/media/tv/planetary-15s/captions/rce-compile/sw.vtt": SW_15S_RCE_COMPILE,
        "public/media/tv/planetary-15s/captions/game-engines/sw.vtt": SW_15S_GAME_ENGINES,
        "public/media/tv/planetary-90s/captions/from-ephemeral-inference-to-compiled-agency/sw.vtt": SW_90S_COMPILED_AGENCY,
        "public/media/tv/planetary-90s/captions/compiled-agency/sw.vtt": SW_90S_COMPILED_AGENCY,
        "public/media/tv/planetary-90s/captions/deterministic-null/sw.vtt": SW_90S_DETERMINISTIC_NULL,
        "public/media/tv/planetary-90s/captions/rce-compile/sw.vtt": SW_90S_RCE_COMPILE,
        "public/media/tv/planetary-90s/captions/ai-reads-human/sw.vtt": SW_90S_AI_READS_HUMAN,
        "public/media/tv/planetary-90s/captions/from-ephemeral-inference-to-compiled-agency/jv.vtt": JV_90S_COMPILED_AGENCY,
        "public/media/tv/planetary-90s/captions/compiled-agency/jv.vtt": JV_90S_COMPILED_AGENCY,
        "public/media/tv/planetary-90s/captions/deterministic-null/jv.vtt": JV_90S_DETERMINISTIC_NULL,
        "public/media/tv/planetary-90s/captions/rce-compile/jv.vtt": JV_90S_RCE_COMPILE,
        "public/media/tv/planetary-90s/captions/ai-reads-human/jv.vtt": JV_90S_AI_READS_HUMAN,
        "public/media/tv/planetary-90s/captions/from-ephemeral-inference-to-compiled-agency/mr.vtt": MR_90S_COMPILED_AGENCY,
        "public/media/tv/planetary-90s/captions/compiled-agency/mr.vtt": MR_90S_COMPILED_AGENCY,
        "public/media/tv/planetary-90s/captions/deterministic-null/mr.vtt": MR_90S_DETERMINISTIC_NULL,
        "public/media/tv/planetary-90s/captions/rce-compile/mr.vtt": MR_90S_RCE_COMPILE,
        "public/media/tv/planetary-90s/captions/ai-reads-human/mr.vtt": MR_90S_AI_READS_HUMAN,
    }
    for rel, body in vtt_map.items():
        write_text(rel, body)
        repaired.append(rel)
    return repaired


# ---------------------------------------------------------------------------
# 2. Localized Feed Descriptions + EU AI Act Art. 50 / GB 45438-2025 Notices
# ---------------------------------------------------------------------------
EN_FEED_URL = "https://research.openie.dev/radio/en/rss.xml"

LOCALIZED_CHANNEL_DESC: dict[str, tuple[str, str]] = {
    "am": (
        "OpenIE Research Radio (አማርኛ)",
        f"የOpenIE ምርምር ሬዲዮ የአማርኛ የፕላኔታዊ ጥናቶች ማጠቃለያ — የተረጋገጠና በኃይል-መለኪያ (joules) የተመዘገበ ኮምፒውቲንግን በቀላል ቋንቋ ያቀርባል። የሰው ሰራሽ ድምፅ ማሳወቂያ (EU AI Act Art. 50 / GB 45438-2025): ይህ ስርጭት ከተረጋገጡ የOpenIE የምርምር ሰነዶች በAI የተቀናጀ የድምፅ ትረካ (WAI1/Perth-attested) ይጠቀማል። ለሙሉው የ29 ክፍሎች የእንግሊዝኛ ስርጭት ካታሎግ ይህንን ይጎብኙ፦ {EN_FEED_URL}",
    ),
    "ar": (
        "OpenIE Research Radio (العربية)",
        f"إذاعة أبحاث OpenIE باللغة العربية: ملخصات علمية مفتوحة الوصول حول الحوسبة القابلة للتحقق والمُحاسَبة بالطاقات (الجول). إفصاح السرد الاصطناعي (EU AI Act Art. 50 / GB 45438-2025): تُقدَّم هذه الحلقات بأصوات عصبية اصطناعية موثقة عبر WAI1/Perth استناداً حصرياً إلى أوراق وإيصالات OpenIE المُحققة. للاستماع إلى الفهرس الكامل المكوّن من 29 حلقة باللغة الإنجليزية: {EN_FEED_URL}",
    ),
    "bn": (
        "OpenIE Research Radio (বাংলা)",
        f"OpenIE রিসার্চ রেডিও (বাংলা): যাচাইযোগ্য ও শক্তি-হিসাবকৃত কম্পিউটিং বিষয়ক উন্মুক্ত গবেষণার সারসংক্ষেপ। কৃত্রিম কণ্ঠস্বর ঘোষণা (EU AI Act Art. 50 / GB 45438-2025): এই সম্প্রচারে যাচাইকৃত OpenIE গবেষণা নথি থেকে WAI1/Perth-প্রত্যয়িত কৃত্রিম নিউরাল কণ্ঠস্বর ব্যবহৃত হয়েছে। সম্পূর্ণ ২৯-পর্বের ইংরেজি সম্প্রচার ক্যাটালগের জন্য দেখুন: {EN_FEED_URL}",
    ),
    "de": (
        "OpenIE Research Radio (Deutsch)",
        f"OpenIE Research Radio auf Deutsch: Verständliche Zusammenfassungen frei zugänglicher Studien zu verifizierbarem, energiebilanzierendem Computing. KI-Stimmen-Offenlegung (EU AI Act Art. 50 / GB 45438-2025): Alle Sprecherstimmen sind KI-synthetisierte Studio- bzw. Neural-Stimmen (WAI1/Perth-attestiert) auf Basis geprüfter OpenIE-Forschungsartefakte. Vollständiger englischer Katalog mit allen 29 Episoden: {EN_FEED_URL}",
    ),
    "es": (
        "OpenIE Research Radio (Español)",
        f"OpenIE Research Radio en español: síntesis en lenguaje claro de estudios de acceso abierto sobre computación verificable y medida en julios. Aviso de narración sintética (EU AI Act Art. 50 / GB 45438-2025): las voces de este canal son generadas mediante síntesis neuronal atestiguada (WAI1/Perth) a partir de artefactos verificados de Open Interface Engineering. Catálogo completo de 29 episodios en inglés: {EN_FEED_URL}",
    ),
    "fa": (
        "OpenIE Research Radio (فارسی)",
        f"رادیو پژوهش OpenIE (فارسی): خلاصه‌های علمی دسترسی آزاد درباره رایانش قابل راستی‌آزمایی و سنجش‌شده با ژول. شفاف‌سازی روایت مصنوعی (EU AI Act Art. 50 / GB 45438-2025): روایت صوتی این فید با صدای عصبی مصنوعی گواهی‌شده (WAI1/Perth) از مستندات پژوهشی تاییدشده OpenIE تولید شده است. فهرست کامل ۲۹ قسمت به زبان انگلیسی: {EN_FEED_URL}",
    ),
    "fr": (
        "OpenIE Research Radio (Français)",
        f"OpenIE Research Radio en français : synthèses en langage clair d'études en libre accès sur l'informatique vérifiable et comptabilisée en joules. Mention de narration synthétique (EU AI Act Art. 50 / GB 45438-2025) : les voix de ce flux sont générées par synthèse neurale attestée (WAI1/Perth) à partir d'artefacts vérifiés d'Open Interface Engineering. Catalogue complet des 29 épisodes en anglais : {EN_FEED_URL}",
    ),
    "ha": (
        "OpenIE Research Radio (Hausa)",
        f"Rediyon Bincike na OpenIE (Hausa): taƙaitaccen bayani kan binciken kwamfuta mai bin diddigin makamashi da gaskiyar lissafi. Sanarwar Muryar AI (EU AI Act Art. 50 / GB 45438-2025): an samar da wannan murya ta hanyar AI mai tantancewar WAI1/Perth daga takardun binciken OpenIE. Don cikakken jerin shirye-shirye 29 cikin Turanci: {EN_FEED_URL}",
    ),
    "hi": (
        "OpenIE Research Radio (हिन्दी)",
        f"OpenIE रिसर्च रेडियो (हिन्दी): सत्यापन-योग्य और ऊर्जा-लेखाबद्ध संगणन पर मुक्त-पहुँच शोध का सरल सारांश। कृत्रिम स्वर प्रकटीकरण (EU AI Act Art. 50 / GB 45438-2025): इस फ़ीड का वाचन सत्यापित OpenIE शोध कलाकृतियों पर आधारित WAI1/Perth-प्रमाणित कृत्रिम न्यूरल स्वरों द्वारा किया गया है। संपूर्ण 29-एपिसोड अंग्रेज़ी प्रसारण कैटलॉग यहाँ उपलब्ध है: {EN_FEED_URL}",
    ),
    "id": (
        "OpenIE Research Radio (Bahasa Indonesia)",
        f"OpenIE Research Radio (Bahasa Indonesia): ringkasan studi akses terbuka mengenai komputasi terverifikasi dan terukur energinya dalam joule. Pengungkapan Narasi Sintetis (EU AI Act Art. 50 / GB 45438-2025): narasi suara dihasilkan secara sintetis dengan atestasi WAI1/Perth dari artefak riset OpenIE yang terverifikasi. Katalog lengkap 29 episode berbahasa Inggris: {EN_FEED_URL}",
    ),
    "ig": (
        "OpenIE Research Radio (Igbo)",
        f"OpenIE Research Radio (Igbo): nchịkọta nyocha mepere emepe gbasara mgbakọ kọmputa a nụchara anụcha na nha ike joule. Ọkwa Olu AI (EU AI Act Art. 50 / GB 45438-2025): e ji olu AI nwere akara WAI1/Perth gụọ ihe omume ndị a site n'akwụkwọ nyocha OpenIE. Maka katalọgụ Bekee zuru ezu nke ihe omume 29: {EN_FEED_URL}",
    ),
    "ja": (
        "OpenIE Research Radio (日本語)",
        f"OpenIE Research Radio（日本語版）：検証可能でジュール単位のエネルギー会計を備えたコンピューティングに関するオープンアクセス研究の要約。合成音声開示（EU AI Act Art. 50 / GB 45438-2025）：本フィードの音声は検証済みOpenIE研究アーティファクトに基づきWAI1/Perth証明付きAIニューラル音声で合成されています。全29話の英語完全カタログはこちら：{EN_FEED_URL}",
    ),
    "jv": (
        "OpenIE Research Radio (Basa Jawa)",
        f"OpenIE Research Radio (Basa Jawa): ringkesan riset akses terbuka babagan komputasi sing bisa diverifikasi lan diukur energine nganggo joule. Pratélan Swara Sintetis (EU AI Act Art. 50 / GB 45438-2025): narasi swara ing saluran iki digawe nganggo sintesis saraf AI sing diatestasi WAI1/Perth saka artefak riset OpenIE. Katalog lengkap 29 episode basa Inggris: {EN_FEED_URL}",
    ),
    "ko": (
        "OpenIE Research Radio (한국어)",
        f"OpenIE Research Radio (한국어): 검증 가능하고 줄(Joule) 단위로 에너지를 계측하는 컴퓨팅 오픈액세스 연구 요약. 합성 음성 고지 (EU AI Act Art. 50 / GB 45438-2025): 본 피드의 내레이션은 검증된 OpenIE 연구 산출물을 바탕으로 WAI1/Perth 인증 AI 신경망 음성으로 합성되었습니다. 전체 29개 에피소드 영어 방송 카탈로그: {EN_FEED_URL}",
    ),
    "mr": (
        "OpenIE Research Radio (मराठी)",
        f"OpenIE रिसर्च रेडिओ (मराठी): पडताळणीयोग्य आणि जूल-ऊर्जा मोजमाप असलेल्या संगणनानावरील मुक्त संशोधनाचा सोपा सारांश. कृत्रिम आवाज प्रकटीकरण (EU AI Act Art. 50 / GB 45438-2025): या वाहिनीवरील निवेदन सत्यापित OpenIE संशोधन पुराव्यांवर आधारित WAI1/Perth-प्रमाणित कृत्रिम न्यूरल आवाजात तयार केले आहे. संपूर्ण २९ भागांचा इंग्रजी प्रसारण संग्रह येथे पहा: {EN_FEED_URL}",
    ),
    "my": (
        "OpenIE Research Radio (မြန်မာ)",
        f"OpenIE သုတေသန ရေဒီယို (မြန်မာဘာသာ) — စစ်ဆေးအတည်ပြုနိုင်ပြီး စွမ်းအင်ပမာဏ တိုင်းတာထားသော ကွန်ပျူတာသိပ္ပံ သုတေသန အကျဉ်းချုပ်။ AI အသံထုတ်ပြန်ချက် (EU AI Act Art. 50 / GB 45438-2025): ဤအစီအစဉ်သည် အတည်ပြုထားသော OpenIE သုတေသနအထောက်အထားများကို အခြေခံ၍ WAI1/Perth လက်မှတ်ပါ AI အသံဖြင့် ဖတ်ကြားထားပါသည်။ အပိုင်း ၂၉ ပိုင်းအပြည့်အစုံပါ အင်္ဂလိပ်ဘာသာ RSS ဖीड်အတွက် - {EN_FEED_URL}",
    ),
    "pa": (
        "OpenIE Research Radio (ਪੰਜਾਬੀ)",
        f"OpenIE ਰਿਸਰਚ ਰੇਡੀਓ (ਪੰਜਾਬੀ): ਪ੍ਰਮਾਣਿਤ ਅਤੇ ਊਰਜਾ-ਮਾਪਿਤ ਕੰਪਿਊਟਿੰਗ ਬਾਰੇ ਖੁੱਲ੍ਹੀ ਖੋਜ ਦੇ ਸੰਖੇਪ। ਮਸਨੂਈ ਆਵਾਜ਼ ਖੁਲਾਸਾ (EU AI Act Art. 50 / GB 45438-2025): ਇਹ ਪ੍ਰਸਾਰਣ ਪ੍ਰਮਾਣਿਤ OpenIE ਖੋਜ ਦਸਤਾਵੇਜ਼ਾਂ ਤੋਂ WAI1/Perth-ਤਸਦੀਕਸ਼ੁਦਾ AI ਨਿਊਰਲ ਆਵਾਜ਼ ਵਿੱਚ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਹੈ। ਪੂਰੇ 29-ਐਪੀਸੋਡ ਅੰਗਰੇਜ਼ੀ ਕੈਟਾਲਾਗ ਲਈ ਵੇਖੋ: {EN_FEED_URL}",
    ),
    "pt": (
        "OpenIE Research Radio (Português)",
        f"OpenIE Research Radio em português: sínteses em linguagem clara de estudos em acesso aberto sobre computação verificável e contabilizada em joules. Declaração de Narração Sintética (EU AI Act Art. 50 / GB 45438-2025): as vozes deste feed são sintetizadas por IA com atestação WAI1/Perth a partir de artefatos verificados da Open Interface Engineering. Catálogo completo com os 29 episódios em inglês: {EN_FEED_URL}",
    ),
    "ru": (
        "OpenIE Research Radio (Русский)",
        f"OpenIE Research Radio на русском языке: краткие обзоры открытых исследований по верифицируемым и энергоучитываемым вычислениям. Уведомление о синтетической озвучке (EU AI Act Art. 50 / GB 45438-2025): аудиодорожки синтезированы нейросетевыми голосами с аттестацией WAI1/Perth строго по проверенным артефактам OpenIE. Полный англоязычный каталог из 29 выпусков: {EN_FEED_URL}",
    ),
    "sw": (
        "OpenIE Research Radio (Kiswahili)",
        f"OpenIE Research Radio kwa Kiswahili: muhtasari wa tafiti za wazi kuhusu ukokotoaji unaothibitishwa na unaopimwa nishati kwa juli. Taarifa ya Usimulizi wa Akiliunde (EU AI Act Art. 50 / GB 45438-2025): sauti katika mlisho huu zimeundwa kwa teknolojia ya sauti ya neva iliyothibitishwa (WAI1/Perth) kutokana na nyaraka na risiti halisi za Open Interface Engineering. Kwa orodha kamili ya vipindi vyote 29 vya Kiingereza tembelea: {EN_FEED_URL}",
    ),
    "ta": (
        "OpenIE Research Radio (தமிழ்)",
        f"OpenIE ஆராய்ச்சி வானொலி (தமிழ்): சரிபார்க்கக்கூடிய மற்றும் ஆற்றல் கணக்கிடப்பட்ட கணினி அறிவியல் ஆய்வுகளின் எளிய சுருக்கம். செயற்கை குரல் அறிவிப்பு (EU AI Act Art. 50 / GB 45438-2025): இந்த ஒலிபரப்பு சரிபார்க்கப்பட்ட OpenIE ஆய்வு ஆவணங்களிலிருந்து WAI1/Perth சான்றளிக்கப்பட்ட செயற்கை நரம்பியல் குரல் மூலம் உருவாக்கப்பட்டது. 29 அத்தியாயங்கள் கொண்ட முழு ஆங்கிலப் பட்டியலுக்கு: {EN_FEED_URL}",
    ),
    "te": (
        "OpenIE Research Radio (తెలుగు)",
        f"OpenIE రీసెర్చ్ రేడియో (తెలుగు): ధృవీకరించదగిన మరియు శక్తి-లెక్కించబడిన కంప్యూటింగ్‌పై ఓపెన్-యాక్సెస్ పరిశోధన సారాంశాలు. కృత్రిమ స్వర ప్రకటన (EU AI Act Art. 50 / GB 45438-2025): ఈ ప్రసారం ధృవీకరించబడిన OpenIE పరిశోధన పత్రాల ఆధారంగా WAI1/Perth-ధృవీకృత AI న్యూరల్ స్వరాలతో రూపొందించబడింది. పూర్తి 29-ఎపిసోడ్ల ఆంగ్ల క్యాటలాగ్ కోసం: {EN_FEED_URL}",
    ),
    "th": (
        "OpenIE Research Radio (ไทย)",
        f"OpenIE Research Radio (ภาษาไทย): สรุปงานวิจัยแบบเปิดด้านการประมวลผลที่ตรวจสอบได้และวัดพลังงานเป็นจูล ประกาศการใช้เสียงสังเคราะห์ (EU AI Act Art. 50 / GB 45438-2025): เสียงบรรยายในฟีดนี้สังเคราะห์ด้วยโครงข่ายประสาทเทียมที่รับรองด้วย WAI1/Perth จากหลักฐานงานวิจัยที่ตรวจสอบแล้วของ OpenIE ดูแคตตาล็อกภาษาอังกฤษครบทั้ง 29 ตอนได้ที่: {EN_FEED_URL}",
    ),
    "tl": (
        "OpenIE Research Radio (Tagalog)",
        f"OpenIE Research Radio (Tagalog): malinaw na buod ng mga open-access na pag-aaral sa napapatunayang kompyuting na may sukatan ng enerhiya sa joules. Pahayag sa Sintetikong Boses (EU AI Act Art. 50 / GB 45438-2025): ang pagsasalaysay ay binuo gamit ang WAI1/Perth-attested AI neural synthesis mula sa mga napatunayang dokumento ng OpenIE. Para sa kumpletong 29-episode na katalogo sa Ingles: {EN_FEED_URL}",
    ),
    "tr": (
        "OpenIE Research Radio (Türkçe)",
        f"OpenIE Research Radio (Türkçe): doğrulanabilir ve joule cinsinden enerji muhasebeli hesaplama üzerine açık erişimli araştırmaların özeti. Yapay Ses Bildirimi (EU AI Act Art. 50 / GB 45438-2025): bu yayındaki seslendirmeler doğrulanmış OpenIE araştırma çıktılarından WAI1/Perth onaylı yapay sinirsel seslerle üretilmiştir. 29 bölümlük tam İngilizce yayın kataloğu için: {EN_FEED_URL}",
    ),
    "ur": (
        "OpenIE Research Radio (اردو)",
        f"اوپن آئی ای ریسرچ ریڈیو (اردو): قابلِ تصدیق اور توانائی کے حساب سے ناپی گئی کمپیوٹنگ پر اوپن ایکسیس تحقیقات کا خلاصہ۔ مصنوعی آواز کی وضاحت (EU AI Act Art. 50 / GB 45438-2025): اس فیڈ کی صداکاری تصدیق شدہ OpenIE تحقیقی دستاویزات سے WAI1/Perth تصدیق یافتہ مصنوعی نیورل آوازوں کے ذریعے تیار کی گئی ہے۔ مکمل 29 اقساط کے انگریزی کیٹلاگ کے لیے دیکھیے: {EN_FEED_URL}",
    ),
    "vi": (
        "OpenIE Research Radio (Tiếng Việt)",
        f"OpenIE Research Radio (Tiếng Việt): tóm tắt dễ hiểu các nghiên cứu truy cập mở về điện toán có thể kiểm chứng và định lượng năng lượng theo joule. Công bố giọng đọc tổng hợp (EU AI Act Art. 50 / GB 45438-2025): giọng thuyết minh được tổng hợp bằng AI có chứng thực WAI1/Perth dựa trên các hiện vật nghiên cứu đã kiểm chứng của OpenIE. Danh mục đầy đủ 29 tập tiếng Anh: {EN_FEED_URL}",
    ),
    "yo": (
        "OpenIE Research Radio (Yorùbá)",
        f"OpenIE Research Radio (Yorùbá): àkópọ̀ ìwádìí ṣíṣí sílẹ̀ lórí ìṣirò kọ̀mpútà tí a lè rídìí rẹ̀ pẹ̀lú ìwọ̀n agbára joule. Ìkéde Ohùn Àtọwọ́dá (EU AI Act Art. 50 / GB 45438-2025): ohùn ìtànkálẹ̀ yìí jẹ́ àtọwọ́dá AI tí a fọwọ́sí pẹ̀lú WAI1/Perth láti inú àkọsílẹ̀ ìwádìí OpenIE. Fún àkójọpọ̀ gbogbo ìṣẹ́ 29 ní èdè Gẹ̀ẹ́sì: {EN_FEED_URL}",
    ),
    "zh-Hans": (
        "OpenIE Research Radio (简体中文)",
        f"OpenIE 研究广播（简体中文）：以通俗语言概述可验证、按焦耳计量能耗的开放获取计算研究。合成语音声明（EU AI Act Art. 50 / GB 45438-2025）：本频道旁白均基于经验证的 OpenIE 研究产物，采用经 WAI1/Perth 签章认证的 AI 神经网络语音合成。完整 29 期英文广播目录请访问：{EN_FEED_URL}",
    ),
    "zu": (
        "OpenIE Research Radio (isiZulu)",
        f"OpenIE Research Radio (isiZulu): izifinyezo zocwaningo oluvulekile mayelana nokubala kwekhompyutha okuqinisekisiwe nokukalwa kwamandla ngama-joule. Isaziso Sezwi Le-AI (EU AI Act Art. 50 / GB 45438-2025): ukulandisa kwalesiiteshi kukhiqizwe ngezwi le-AI eliqinisekiswe nge-WAI1/Perth kusetshenziswa imibhalo yocwaningo lwe-OpenIE. Uhlu oluphelele lweziqephu ezingama-29 zesiNgisi: {EN_FEED_URL}",
    ),
}

SW_DIGEST_CLEAN_SUMMARY = (
    "Karibu kwenye Muhtasari wa Sayari wa OpenIE Research Radio, ukieleza kwa lugha rahisi tafiti 29 za wazi "
    "kuhusu ukokotoaji unaothibitishwa na unaopimwa nishati. Katika mfuatano wetu wa hatua 4 wa kutafuta-kwanza, "
    "majedwali ya haraka ya heshi ya muda thabiti, faharasa za utafutaji wa herufi tatu, na vitatuzi kamili vya nambari kamili "
    "hushughulikia maswali ya kawaida ndani ya kifaa, yakiamsha mifumo mikubwa ya neva kama njia ya mwisho pekee. "
    "Kwenye vipima-mkondo vya bodi vya volti 5 vyenye mchepuko wa kutofanya kazi wa asilimia 0.09 hadi 0.11, kufungua majedwali "
    "ya biti 0.1517 kwa kila uzito kurudi kwenye nambari za nukta-inayoelea za biti 32 hupoteza nishati ya bodi mara 81.86 zaidi "
    "kuliko nambari kamili za biti 8, ilhali mantiki iliyofungashwa ya nambari kamili hushuka hadi mikrojuli 187.49 jumla na kupunguza "
    "nishati yote ya mfuatano mara 26.58. Kila utafiti huambatana na heshi za kriptografia, ulinganifu wa maunzi 6, milisho ya Opus "
    "ya kilobiti 24 kwa sekunde, maelezo ya sauti yaliyopanuliwa, na muhtasari wa wazi wa CC0."
)


def strip_ep_prefix(title: str) -> str:
    t = title.strip()
    while True:
        nxt = re.sub(r"^(?:Ep\.?|Episode)\s*\d+\s*[:·—\-]\s*", "", t, flags=re.IGNORECASE).strip()
        if nxt == t:
            break
        t = nxt
    return t


def clean_radio_feed_and_en_rss() -> int:
    rf_path = ROOT / "src/data/radio-feed.json"
    rf = json.loads(rf_path.read_text(encoding="utf-8"))

    en_disclosure = (
        "AI Persona & Synthetic Narration Disclosure (EU AI Act Art. 50 / GB 45438-2025): "
        "All nineteen OpenIE Research Radio hosts, skeptics, and bench specialists "
        "(Elena, Cecily, Misha, Amara, Priya, Mei, Mateo, Marcus, Nia, Liam, Sean, Devon, Malik, Rohan, Kwame, Tariq, Claire, Arthur, and Kenji) "
        "are AI-synthesized OpenIE research personas voiced via ElevenLabs eleven_v4 studio neural voices "
        "(with multicultural neural fallback, WAI1/Perth-attested) and grounded strictly in verified Open Interface Engineering artifacts, "
        "deterministic pilot receipts, and live open-access literature feeds."
    )
    rf["ai_disclosure"] = en_disclosure

    title_by_ep_num: dict[int, str] = {}
    for ep in rf.get("episodes", []):
        clean_t = strip_ep_prefix(ep["title"])
        ep["title"] = clean_t
        title_by_ep_num[int(ep["number"])] = clean_t

    rf_path.write_text(json.dumps(rf, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Clean public/radio/rss.xml and public/radio/en/rss.xml
    for rel_xml, self_url in [
        ("public/radio/rss.xml", f"{BASE}/radio/rss.xml"),
        ("public/radio/en/rss.xml", f"{BASE}/radio/en/rss.xml"),
    ]:
        p = ROOT / rel_xml
        tree = ET.parse(p)
        root_el = tree.getroot()
        ch = root_el.find("channel")
        assert ch is not None

        ch_desc = (
            "Global multi-voice research broadcasts auditing energy-per-completion, formal state machines, "
            "biological signaling ratchets, and live open-access science (29 episodes). "
            f"{en_disclosure}"
        )
        desc_el = ch.find("description")
        if desc_el is not None:
            desc_el.text = ch_desc
        for sub in ch:
            if sub.tag.endswith("summary"):
                sub.text = ch_desc
            elif sub.tag.endswith("link") and sub.attrib.get("rel") == "self":
                sub.set("href", self_url)

        items_out: list[str] = []
        for item in ch.findall("item"):
            guid = item.findtext("guid") or ""
            ep_el = None
            for c in item:
                if c.tag.endswith("episode"):
                    ep_el = c
                    break
            ep_num = int(ep_el.text) if (ep_el is not None and ep_el.text and ep_el.text.isdigit()) else None
            raw_title = item.findtext("title") or ""
            base_title = title_by_ep_num.get(ep_num) if ep_num else strip_ep_prefix(raw_title)
            clean_rss_title = f"Ep. {ep_num} · {base_title}" if ep_num else base_title

            link = item.findtext("link") or f"{BASE}/radio/"
            pub_date = item.findtext("pubDate") or ""
            desc = item.findtext("description") or ""
            subtitle = ""
            duration = ""
            enc_url, enc_len, enc_type = "", "0", "audio/x-m4a"
            transcripts: list[tuple[str, str, str]] = []
            wai_alt: tuple[str, str, str] | None = None

            for c in item:
                if c.tag.endswith("subtitle"):
                    subtitle = c.text or ""
                elif c.tag.endswith("duration"):
                    duration = c.text or ""
                elif c.tag == "enclosure":
                    enc_url = c.attrib.get("url", "")
                    enc_len = c.attrib.get("length", "0")
                    enc_type = c.attrib.get("type", "audio/x-m4a")
                elif c.tag.endswith("transcript"):
                    transcripts.append((
                        c.attrib.get("url", ""),
                        c.attrib.get("type", "text/vtt"),
                        c.attrib.get("language", "en"),
                    ))
                elif c.tag.endswith("alternateEnclosure") and c.attrib.get("type") == "application/vnd.wai":
                    src = next((s.attrib.get("uri", "") for s in c if s.tag.endswith("source")), "")
                    if src:
                        wai_alt = (src, c.attrib.get("length", "0"), c.attrib.get("title", "WAI1 Attested Transcript & Metadata Envelope"))

            # Check for 24 kbps Opus on disk
            ep_slug = guid.replace("openie-radio-", "")
            opus_disk = ROOT / "public/media/radio/opus" / f"{ep_slug}.opus"
            opus_xml = ""
            if opus_disk.is_file():
                opus_bytes = opus_disk.stat().st_size
                opus_uri = f"{BASE}/media/radio/opus/{ep_slug}.opus"
                opus_xml = (
                    f'      <podcast:alternateEnclosure type="audio/ogg; codecs=opus" length="{opus_bytes}" bitrate="24000" title="Low-Bandwidth 24 kbps Opus">\n'
                    f'        <podcast:source uri="{xml_escape(opus_uri)}" />\n'
                    f'      </podcast:alternateEnclosure>\n'
                )

            wai_xml = ""
            if wai_alt:
                wai_xml = (
                    f'      <podcast:alternateEnclosure type="application/vnd.wai" length="{wai_alt[1]}" title="{xml_escape(wai_alt[2])}">\n'
                    f'        <podcast:source uri="{xml_escape(wai_alt[0])}" />\n'
                    f'      </podcast:alternateEnclosure>\n'
                )

            tr_xml = "".join(
                f'      <podcast:transcript url="{xml_escape(tu)}" type="{xml_escape(tt)}" language="{xml_escape(tl)}" />\n'
                for tu, tt, tl in transcripts
            )

            ep_tag = f"      <itunes:episode>{ep_num}</itunes:episode>\n" if ep_num is not None else ""
            items_out.append(
                f"    <item>\n"
                f'      <guid isPermaLink="false">{xml_escape(guid)}</guid>\n'
                f"      <title>{xml_escape(clean_rss_title)}</title>\n"
                f"      <link>{xml_escape(link)}</link>\n"
                f"      <pubDate>{xml_escape(pub_date)}</pubDate>\n"
                f"      <description>{xml_escape(desc)}</description>\n"
                f"      <itunes:subtitle>{xml_escape(subtitle)}</itunes:subtitle>\n"
                f"      <itunes:summary>{xml_escape(desc)}</itunes:summary>\n"
                f"      <itunes:author>Open Interface Engineering</itunes:author>\n"
                f"{ep_tag}"
                f"      <itunes:episodeType>full</itunes:episodeType>\n"
                f"      <itunes:explicit>false</itunes:explicit>\n"
                f"      <itunes:duration>{xml_escape(duration)}</itunes:duration>\n"
                f'      <enclosure url="{xml_escape(enc_url)}" length="{enc_len}" type="{xml_escape(enc_type)}" />\n'
                f"{tr_xml}"
                f"{opus_xml}"
                f"{wai_xml}"
                f"    </item>"
            )

        last_build = ch.findtext("lastBuildDate") or "Thu, 03 Dec 2026 04:00:00 GMT"
        full_xml = (
            '<?xml version="1.0" encoding="utf-8"?>\n'
            '<rss version="2.0"\n'
            '  xmlns:atom="http://www.w3.org/2005/Atom"\n'
            '  xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"\n'
            '  xmlns:podcast="https://podcastindex.org/namespace/1.0">\n'
            "  <channel>\n"
            "    <title>OpenIE Research Radio</title>\n"
            f"    <link>{BASE}/radio/</link>\n"
            "    <language>en-us</language>\n"
            "    <copyright>Open Interface Engineering, Inc. (CC-BY-4.0 Audio · CC0-1.0 Metadata)</copyright>\n"
            f"    <lastBuildDate>{xml_escape(last_build)}</lastBuildDate>\n"
            f'    <atom:link href="{xml_escape(self_url)}" rel="self" type="application/rss+xml" />\n'
            f"    <description>{xml_escape(ch_desc)}</description>\n"
            "    <itunes:author>Open Interface Engineering</itunes:author>\n"
            f"    <itunes:summary>{xml_escape(ch_desc)}</itunes:summary>\n"
            "    <itunes:type>episodic</itunes:type>\n"
            "    <itunes:explicit>false</itunes:explicit>\n"
            "    <itunes:owner>\n"
            "      <itunes:name>Open Interface Engineering</itunes:name>\n"
            "      <itunes:email>research@openie.dev</itunes:email>\n"
            "    </itunes:owner>\n"
            '    <itunes:category text="Science" />\n'
            '    <itunes:category text="Technology" />\n'
            + "\n".join(items_out)
            + "\n  </channel>\n</rss>\n"
        )
        p.write_text(full_xml, encoding="utf-8")
    return len(rf.get("episodes", []))


def clean_non_english_rss_feeds() -> dict[str, int]:
    manifest = json.loads((ROOT / "src/data/planetary-v1-media-manifest.json").read_text(encoding="utf-8"))
    var90_map = {(v["study_slug"], v["lang"]): v for v in manifest.get("variants_90s", [])}

    # Additional post-audit 90s .m4a quarantines (MT domain hallucinations or LaBSE < 0.65 failure)
    blocked_90s = {
        ("from-ephemeral-inference-to-compiled-agency", "sw"),
        ("deterministic-null", "sw"),
        ("rce-compile", "sw"),
        ("ai-reads-human", "sw"),
        ("from-ephemeral-inference-to-compiled-agency", "am"),
        ("deterministic-null", "am"),
        ("rce-compile", "am"),
        ("ai-reads-human", "am"),
        ("from-ephemeral-inference-to-compiled-agency", "my"),
        ("deterministic-null", "my"),
        ("rce-compile", "my"),
        ("ai-reads-human", "my"),
        ("from-ephemeral-inference-to-compiled-agency", "pa"),
        ("from-ephemeral-inference-to-compiled-agency", "jv"),
        ("deterministic-null", "jv"),
        ("rce-compile", "jv"),
        ("ai-reads-human", "jv"),
        ("from-ephemeral-inference-to-compiled-agency", "mr"),
        ("deterministic-null", "mr"),
        ("rce-compile", "mr"),
        ("ai-reads-human", "mr"),
        ("from-ephemeral-inference-to-compiled-agency", "yo"),
        ("deterministic-null", "yo"),
        ("rce-compile", "yo"),
        ("ai-reads-human", "yo"),
    }

    counts: dict[str, int] = {}
    for lang, (ch_title, ch_desc) in sorted(LOCALIZED_CHANNEL_DESC.items()):
        rss_path = ROOT / "public/radio" / lang / "rss.xml"
        tree = ET.parse(rss_path)
        ch = tree.getroot().find("channel")
        assert ch is not None

        kept_items_xml: list[str] = []
        for item in ch.findall("item"):
            guid = item.findtext("guid") or ""
            # 1. Drop all 17 untranslated English radio episodes (openie-radio-ep17..ep01)
            if guid.startswith("openie-radio-ep"):
                continue

            # 2. Check 90s TV briefing items against manifest gate_status + post-audit hallucination blocklist
            if guid.startswith("openie-tv90s-"):
                suffix = f"-{lang}"
                slug = guid[len("openie-tv90s-") : -len(suffix)] if guid.endswith(suffix) else guid
                m_rec = var90_map.get((slug, lang))
                if (slug, lang) in blocked_90s:
                    continue
                if m_rec and m_rec.get("gate_status") != "passed":
                    continue
                if m_rec and (m_rec.get("labse_cosine") or 1.0) < 0.65:
                    continue

            title = item.findtext("title") or ""
            link = item.findtext("link") or f"{BASE}/radio/"
            pub_date = item.findtext("pubDate") or "Thu, 26 Nov 2026 19:30:00 GMT"
            desc = item.findtext("description") or ""
            if lang == "sw" and guid.startswith("openie-radio-digest-sw"):
                desc = SW_DIGEST_CLEAN_SUMMARY
            elif lang in {"hi", "mr", "jv"} and guid.startswith(f"openie-radio-digest-{lang}"):
                # Replace contaminated cue-1 digest summary prose with clean channel summary
                desc = ch_desc

            subtitle = ""
            ep_type = "full"
            duration = "01:15"
            enc_url, enc_len, enc_type = "", "0", "audio/x-m4a"
            tr_url, tr_type, tr_lang = "", "text/vtt", lang

            for c in item:
                if c.tag.endswith("subtitle"):
                    subtitle = c.text or ""
                elif c.tag.endswith("episodeType"):
                    ep_type = c.text or "full"
                elif c.tag.endswith("duration"):
                    duration = c.text or "01:15"
                elif c.tag == "enclosure":
                    enc_url = c.attrib.get("url", "")
                    enc_len = c.attrib.get("length", "0")
                    enc_type = c.attrib.get("type", "audio/x-m4a")
                elif c.tag.endswith("transcript"):
                    tr_url = c.attrib.get("url", "")
                    tr_type = c.attrib.get("type", "text/vtt")
                    tr_lang = c.attrib.get("language", lang)

            # Check if a .opus file exists on disk for this item
            opus_xml = ""
            if guid.startswith(f"openie-radio-digest-{lang}"):
                opus_disk = ROOT / "public/media/radio/opus" / f"{lang}-digest.opus"
                if opus_disk.is_file():
                    opus_bytes = opus_disk.stat().st_size
                    opus_uri = f"{BASE}/media/radio/opus/{lang}-digest.opus"
                    opus_xml = (
                        f'      <podcast:alternateEnclosure type="audio/ogg; codecs=opus" length="{opus_bytes}" bitrate="24000" title="Low-Bandwidth 24 kbps Opus ({lang})">\n'
                        f'        <podcast:source uri="{xml_escape(opus_uri)}" />\n'
                        f'      </podcast:alternateEnclosure>\n'
                    )

            tr_xml = (
                f'      <podcast:transcript url="{xml_escape(tr_url)}" type="{xml_escape(tr_type)}" language="{xml_escape(tr_lang)}" />\n'
                if tr_url
                else ""
            )

            kept_items_xml.append(
                f"    <item>\n"
                f'      <guid isPermaLink="false">{xml_escape(guid)}</guid>\n'
                f"      <title>{xml_escape(title)}</title>\n"
                f"      <link>{xml_escape(link)}</link>\n"
                f"      <pubDate>{xml_escape(pub_date)}</pubDate>\n"
                f"      <description>{xml_escape(desc)}</description>\n"
                f"      <itunes:subtitle>{xml_escape(subtitle)}</itunes:subtitle>\n"
                f"      <itunes:summary>{xml_escape(desc)}</itunes:summary>\n"
                f"      <itunes:author>Open Interface Engineering</itunes:author>\n"
                f"      <itunes:episodeType>{xml_escape(ep_type)}</itunes:episodeType>\n"
                f"      <itunes:explicit>false</itunes:explicit>\n"
                f"      <itunes:duration>{xml_escape(duration)}</itunes:duration>\n"
                f'      <enclosure url="{xml_escape(enc_url)}" length="{enc_len}" type="{xml_escape(enc_type)}" />\n'
                f"{tr_xml}"
                f"{opus_xml}"
                f"    </item>"
            )

        self_url = f"{BASE}/radio/{lang}/rss.xml"
        xml_out = (
            '<?xml version="1.0" encoding="utf-8"?>\n'
            '<rss version="2.0"\n'
            '  xmlns:atom="http://www.w3.org/2005/Atom"\n'
            '  xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"\n'
            '  xmlns:podcast="https://podcastindex.org/namespace/1.0">\n'
            "  <channel>\n"
            f"    <title>{xml_escape(ch_title)}</title>\n"
            f"    <link>{BASE}/radio/</link>\n"
            f"    <language>{xml_escape(lang)}</language>\n"
            "    <copyright>Open Interface Engineering, Inc. (CC-BY-4.0 Audio · CC0-1.0 Metadata)</copyright>\n"
            "    <lastBuildDate>Thu, 03 Dec 2026 04:00:00 GMT</lastBuildDate>\n"
            f'    <atom:link href="{xml_escape(self_url)}" rel="self" type="application/rss+xml" />\n'
            f"    <description>{xml_escape(ch_desc)}</description>\n"
            "    <itunes:author>Open Interface Engineering</itunes:author>\n"
            f"    <itunes:summary>{xml_escape(ch_desc)}</itunes:summary>\n"
            "    <itunes:type>episodic</itunes:type>\n"
            "    <itunes:explicit>false</itunes:explicit>\n"
            "    <itunes:owner>\n"
            "      <itunes:name>Open Interface Engineering</itunes:name>\n"
            "      <itunes:email>research@openie.dev</itunes:email>\n"
            "    </itunes:owner>\n"
            '    <itunes:category text="Science" />\n'
            '    <itunes:category text="Technology" />\n'
            + "\n".join(kept_items_xml)
            + "\n  </channel>\n</rss>\n"
        )
        rss_path.write_text(xml_out, encoding="utf-8")
        counts[lang] = len(kept_items_xml)

    return counts


def validate_all_rss() -> tuple[int, list[str]]:
    all_xml = [ROOT / "public/radio/rss.xml"] + sorted((ROOT / "public/radio").glob("*/rss.xml"))
    errors: list[str] = []
    for p in all_xml:
        try:
            ET.parse(p)
        except Exception as exc:
            errors.append(f"{p}: {exc}")
    return len(all_xml), errors


def main() -> int:
    vtts = repair_vtts()
    en_eps = clean_radio_feed_and_en_rss()
    non_en_counts = clean_non_english_rss_feeds()
    total_xml, xml_errors = validate_all_rss()
    if xml_errors:
        for e in xml_errors:
            print("XML_ERROR:", e)
        return 1
    print(f"Repaired {len(vtts)} VTT caption files.")
    print(f"Cleaned radio-feed.json + English RSS ({en_eps} episodes).")
    print(f"Cleaned {len(non_en_counts)} non-English RSS feeds (sw={non_en_counts['sw']}, am={non_en_counts['am']}, my={non_en_counts['my']}).")
    print(f"Validated {total_xml} RSS XML files (31 per-language + root /radio/rss.xml): 0 XML syntax errors.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
