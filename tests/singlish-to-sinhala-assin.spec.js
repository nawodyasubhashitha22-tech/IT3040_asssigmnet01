const { test, expect } = require("@playwright/test");

const SITE_URL = "https://www.swifttranslator.com/";


async function openSite(page) {
  await page.goto(SITE_URL, { waitUntil: "domcontentloaded" });
}

function getInputLocator(page) {
  return page.getByPlaceholder("Input Your Singlish Text Here.");
}

function getOutputLocator(page) {
  return page.locator('.card:has-text("Sinhala") .bg-slate-50').first();
}


async function readOutput(locator) {
  const t = await locator.textContent();
  return (t || "").replace(/\r\n/g, "\n");
}

function normalize(s) {
  return (s || "").replace(/\r\n/g, "\n").trim();
}

// --------- Test Data (Positive test data) ----------
const positiveCases = [
  {
    id: "Pos_Fun_0001",
    input: "oyaa kaaladha inne?",
    expected: "ඔයා කාලද ඉන්නේ?"
  },
  {
    id: "Pos_Fun_0002",
    input: "mama heta enavaa.",
    expected: "මම හෙට එනවා."
  },
  {
    id: "Pos_Fun_0003",
    input: "mama dhannee naee.",
    expected: "මම දන්නේ නෑ."
  },

  {
    id: "Pos_Fun_0004",
    input: "oyaalaa enavadha?",
    expected: "ඔයාලා එනවද?"
  },

   {
    id: "Pos_Fun_0005",
    input: "mama dhannee naee.",
    expected: "මම දන්නේ නෑ."
  },

  {
    id: "Pos_Fun_0006",
    input: "Rs. 5343",
    expected: "Rs. 5343"
  },

  {
    id: "Pos_Fun_0007",
    input: "chuttak chuttak",
    expected: "චුට්ටක් චුට්ටක්"
  },

  {
    id: "Pos_Fun_0008",
    input: "chuttak mama ehema karanavaa.",
    expected: "චුට්ටක් මම එහෙම කරනවා."

  },

  {
    id: "Pos_Fun_0009",
    input: "mama yanavaa, haebaeyi vahinavaa.",
    expected: "මම යනවා, හැබැයි වහිනවා."
  },

  {
    id: "Pos_Fun_0010",
    input: "oyaa enavaanam mama innavaa.",
    expected: "ඔයා එනවානම් මම ඉන්නවා."
  },

  {
    id: "Pos_Fun_0011",
    input: "mama gedhara yanavaa, heethuva vahina nisaa dhaenma yannee naehae",
    expected: "මම ගෙදර යනවා, හේතුව වහින නිසා දැන්ම යන්නේ නැහැ"
  },

   {
    id: "Pos_Fun_0012",
    input: "mata kiri packet 2kg siini oonee.",
    expected: "මට කිරි packet 2kg සීනි ඕනේ."
  },

  {
    id: "Pos_Fun_0013",
    input: "ela machan! supiri vaedak..",
    expected: "එල මචන්! සුපිරි වැඩක්.."
  },

  {
    id: "Pos_Fun_0014",
    input: "pathum Colombo yanna leetvunaa.",
    expected: "පතුම් Colombo යන්න ලේට්වුනා."
  },

  {
    id: "Pos_Fun_0015",
    input: "api ennee nae, oyaalaath epaa.",
    expected: "අපි එන්නේ නැ, ඔයාලාත් එපා."
  },

  {
    id: "Pos_Fun_0016",
    input: "mama gedhara yanavaa.oyaa enavadha?",
    expected: "මම ගෙදර යනවා.ඔයා එනවද?"
  },

  {
    id: "Pos_Fun_0017",
    input: "karuNaa karalaa magee lipinaya eyaata WhatsApp karanna.",
    expected: "කරුණා කරලා මගේ ලිපිනය එයාට WhatsApp කරන්න."
  },

  {
    id: "Pos_Fun_0018",
    input: "mata adha tikak nidhimathayi, ee nisaa api passee kathaa karamu.",
    expected: "මට අද ටිකක් නිදිමතයි, ඒ නිසා අපි පස්සේ කතා කරමු."
  },

  {
    id: "Pos_Fun_0019",
    input: "kamalta office enna late vennee traffic nisaa.eyaata zoom meeting ekak thiyennee link eka whatsapp karanna",
    expected: "කමල්ට office එන්න late වෙන්නේ traffic නිසා.එයාට zoom meeting එකක් තියෙන්නේ link එක whatsapp කරන්න"
  },

  {
    id: "Pos_Fun_0020",
    input: "dhitvaa suLi kuNaatuva samaga aethi vuu gQQvathura saha naayayaeem heethuven maarga vinaashayata pathva aethi athara in balapaeemata lakvuuvan soya mee vanavitath meheyum kriyathmaka vanavaa.vidhesmaadhYA penvaa dhennee sulikunaatuvee balapaeema thavaduratath shriilankavata pahava gos naethi bavayi.mee athara avathaen vuu janathaava sadhahaa pihitaviimata bohoodhenaa  viyali aahara,paaniya jalaya ekathu karamin sahana vaedasatahan kriyaathmaka kara aethi bava janaaDhipathithumaa pavasaa sitiyaa.",
    expected: "දිට්වා සුළි කුණාටුව සමග ඇති වූ ගංවතුර සහ නායයෑම් හේතුවෙන් මාර්ග විනාශයට පත්ව ඇති අතර ඉන් බලපෑමට ලක්වූවන් සොය මේ වනවිටත් මෙහෙයුම් ක්‍රියත්මක වනවා.විදෙස්මාද්‍ය පෙන්වා දෙන්නේ සුලිකුනාටුවේ බලපෑම තවඩුරටත් ශ්‍රීලන්කවට පහව ගොස් නැති බවයි.මේ අතර අවතැන් වූ ජනතාව සදහා පිහිටවීමට බොහෝදෙනා  වියලි ආහර,පානිය ජලය එකතු කරමින් සහන වැඩසටහන් ක්‍රියාත්මක කර ඇති බව ජනාධිපතිතුමා පවසා සිටියා."
  },

  {
    id: "Pos_Fun_0021",
    input: "api trip eka Kandy valata yamudha? dhesaembar 25 udhee 7.30 AM venakota  vahanaya ready venna oonee.dhaham hariyatama udhee 4.30ta apee gedhara enavaa kivvaa.sumalta kaemathinam dhesambar 24 havasa apee gedhara enna puluvan.hotel eka book karana vaedee mama apee kandy inna maamata Bhaara dhunnaa.eyaa eeka gaena hariyatamabalaaganii.bonna oona unta eekata api collection ekak dhaamu.matanam oovaayee gihillaa bonnana nam baee.apee maamath inna nisaa mama upaasaka vagee inna onee nee.ehemayi kiyalaa nikan innath baee.mama kookatath mata bonna black lable ekak aragena enne.kavuruth eekatanam paninna laeesthivenna epaa.ubala ganna boothal valata mama paninneth naee.magee boothaleeta ubala ennath epaa.",
    expected: "අපි trip එක Kandy වලට යමුද? දෙසැම්බර් 25 උදේ 7.30 AM වෙනකොට  වහනය ready වෙන්න ඕනේ.දහම් හරියටම උදේ 4.30ට අපේ ගෙදර එනවා කිව්වා.සුමල්ට කැමතිනම් දෙසම්බර් 24 හවස අපේ ගෙදර එන්න පුලුවන්.hotel එක book කරන වැඩේ මම අපේ kandy ඉන්න මාමට භාර දුන්නා.එයා ඒක ගැන හරියටමබලාගනී.බොන්න ඕන උන්ට ඒකට අපි collection එකක් දාමු.මටනම් ඕවායේ ගිහිල්ලා බොන්නන නම් බෑ.අපේ මාමත් ඉන්න නිසා මම උපාසක වගේ ඉන්න ඔනේ නේ.එහෙමයි කියලා නිකන් ඉන්නත් බෑ.මම කෝකටත් මට බොන්න black ලබ්ලෙ එකක් අරගෙන එන්නෙ.කවුරුත් ඒකටනම් පනින්න ලෑස්තිවෙන්න එපා.උබල ගන්න බෝතල් වලට මම පනින්නෙත් නෑ.මගේ බෝතලේට උබල එන්නත් එපා."
  },

  {
    id: "Pos_Fun_0022",
    input: "karuNaakaralaa mata podi udhavvak karanna puLuvandha? oyaata puLuvannam naalandhee gaena kiyana oya boru kathaa vishvaasa nokara inna.mokadha eka dheyak allagena boruvata kaeegahana eka apee ratee mooda minissungee haeti.api iskoolayak vidhihata hodha garuthvayak thiyaagena hitapu aya.lookayee lQQkaava kiyana namath ekkama aehena anith nama thamaa naalandhee kiyannee.ehema apita gahana boru mada oyaalaa vishvaasa karanna epaa.apita igaennuvee guru dhevivaru.eyaalaa thamaa avurudhu siiyaka apee aBhimaanaya godanaeguvee.eevaa oyavage podi viidiyoo kaeeli pahakin naethivenavaa kiyalaa hithana mooda minissungee kathaavalata raevatenna epaa.",
    expected: "කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද? ඔයාට පුළුවන්නම් නාලන්දේ ගැන කියන ඔය බොරු කතා විශ්වාස නොකර ඉන්න.මොකද එක දෙයක් අල්ලගෙන බොරුවට කෑගහන එක අපේ රටේ මෝඩ මිනිස්සුන්ගේ හැටි.අපි ඉස්කෝලයක් විදිහට හොද ගරුත්වයක් තියාගෙන හිටපු අය.ලෝකයේ ලංකාව කියන නමත් එක්කම ඇහෙන අනිත් නම තමා නාලන්දේ කියන්නේ.එහෙම අපිට ගහන බොරු මඩ ඔයාලා විශ්වාස කරන්න එපා.අපිට ඉගැන්නුවේ ගුරු දෙවිවරු.එයාලා තමා අවුරුදු සීයක අපේ අභිමානය ගොඩනැගුවේ.ඒවා ඔයවගෙ පොඩි වීඩියෝ කෑලි පහකින් නැතිවෙනවා කියලා හිතන මෝඩ මිනිස්සුන්ගේ කතාවලට රැවටෙන්න එපා."
  },

  {
    id: "Pos_Fun_0023",
    input: "ela machQQ! supiri!! adoo vaedak baaragaththaanam eeka hariyata karapankoo bQQ. appatasiri, mata beheth bonna amathaka vuNaa kiyahankoo. siraavata, ela kiri machQQ. eka poddak amaaruyi vagee. dhaen ithin monavadha karannee? api heta set vemu needha machQQ?",
    expected: "එල මචං! සුපිරි!! අඩෝ වැඩක් බාරගත්තානම් ඒක හරියට කරපන්කෝ බං. අප්පටසිරි, මට බෙහෙත් බොන්න අමතක වුණා කියහන්කෝ. සිරාවට, එල කිරි මචං. එක පොඩ්ඩක් අමාරුයි වගේ. දැන් ඉතින් මොනවද කරන්නේ? අපි හෙට සෙට් වෙමු නේද මචං?"
  },

  {
    id: "Pos_Fun_0024",
    input: "samaavenna, eeka athvaeradhiimak nisaa mama aaye kadee giyaa. oyaata puLuvannam karuNaakara magee visthara tika chek karalaa balanna. magee PIN ekayi OTP verify karanna oonee nisaa baeQQkuvata kool ekak dhaemmaa. eyaalaa mata kathaakaralaa harima vistharee kivvata passee thamaa magee sallimata aayeth araganna puluvan vuneeeeth ma baeluvaa mokadha mee magee salli ganna baeri kiyala.kavadhaa venakan athee sathee naethuva inna veyidha kiyalaa bayavelaa hitiyee mama.eekanisaamayi mama aapahu vathaavak eheta kathaakaree.kavudha dhannee apee salli kavuruhari horen aragenavathdha kiyalaa.",
    expected: "සමාවෙන්න, ඒක අත්වැරදීමක් නිසා මම ආයෙ කඩේ ගියා. ඔයාට පුළුවන්නම් කරුණාකර මගේ විස්තර ටික චෙක් කරලා බලන්න. මගේ PIN එකයි OTP verify කරන්න ඕනේ නිසා බැංකුවට කෝල් එකක් දැම්මා. එයාලා මට කතාකරලා හරිම විස්තරේ කිව්වට පස්සේ තමා මගේ සල්ලිමට ආයෙත් අරගන්න පුලුවන් වුනේඒත් ම බැලුවා මොකද මේ මගේ සල්ලි ගන්න බැරි කියල.කවදා වෙනකන් අතේ සතේ නැතුව ඉන්න වෙයිද කියලා බයවෙලා හිටියේ මම.ඒකනිසාමයි මම ආපහු වතාවක් එහෙට කතාකරේ.කවුද දන්නේ අපේ සල්ලි කවුරුහරි හොරෙන් අරගෙනවත්ද කියලා."
  },

];

// --------- Test Data (Negative test data) ----------
const negativeCases = [
  {
    id: "Neg_Fun_0001",
    input: "mam 🏃gedhara.",
    expected: "මමගෙදර."
  },
  {
    id: "Neg_Fun_0002",
    input: "mAmA gEdHaRa yAnAvA..",
    expected: "මම ගෙදර යනවා."
  },

  {
    id: "Neg_Fun_0003",
    input: "kadeyata#yanavadha?",
    expected: "කඩේට යනවාද?"
  },

  {
    id: "Neg_Fun_0004",
    input: "mmmmaaaa ggggeeeedddharrrraaa",
    expected: "මම ගෙදර"
  },
  
  {
    id: "Neg_Fun_0005",
    input: "api 🚗 yamu kiyala 📢 karanna.",
    expected: "අපි 🚗 යමු කියලා 📢 කරන්න"
  },

  {
    id: "Neg_Fun_0006",
    input: "mama + gedhara = yanavaa.",
    expected: "mama + gedhara = yanavaa."
  },

  {
    id: "Neg_Fun_0007",
    input: "(mama [gedhara {enavaa}",
    expected: "(මම) [ගෙදර] {එනවා}"
  },

  {
    id: "Neg_Fun_0008",
    input: "mAmA gEdHaRa yAnAvA. mAmA gEdHaRa yAnAvA. mAmA gEdHaRa yAnAvA. hArI hArI hArI !!! 🛑🛑🛑 mAtA rAeEtA kAnnA bAth oOnEe kIyAlA gEdHaRa kIyAnnA. sIrAavAtA eLa kIrI mAchAn vAedAk bAArAgAtthAAnAm eEkA kArAnnA. hArIhArIhArI aPi pAssEe kAthAA kArAmU pArIssAmIn. dHaEn vAhInAvA e nIsAA mAmA gEdHaRa InnEe. mAtA bAyA hIthEnAvA mEekA lOkU kUnAatUvAk vEeyI kIyAlA. vAessA UnAth aPI yAnnA EpAEyI.",
    expected: "මම ගෙදර යනවා. මම ගෙදර යනවා. මම ගෙදර යනවා. හරි හරි හරි !!! 🛑🛑🛑 මට රෑට කන්න බත් ඕනේ කියලා ගෙදර කියන්න. සිරාවට එල කිරි මචං වැඩක් බාරගත්තානම් ඒක කරන්න. හරි හරි හරි අපි පස්සේ කතා කරමු පරිස්සමින්. දැන් වහිනවා ඒ නිසා මම ගෙදර ඉන්නේ. මට බය හිතෙනවා මේක ලොකු කුණාටුවක් වෙයි කියලා. වැස්ස වුණත් අපි යන්න එපැයි."
  },

  {
    id: "Neg_Fun_0009",
    input: "mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama ",
    expected: "මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම"
  },

  {
    id: "Neg_Fun_0010",
    input: "maaaaaamaaaaaa gaaaaaaeeeedhaaaaaaraaaaaa yaaaaaanaaaaavaaaaaa. maaaaaataaaaaa raaaaaaeetaaaaaa kaaaaaannaaaaa baaaaaath ooooooneeeeeee kiiiiyaaaaalaaaa gaaaaaeeeedhaaaaaaraaaaaa kiiiiyaaaaannaaaaa. sIIIIraaaaaavaaaaataaaaaa eeeeeelaaaaa kIIIIrIIIII mAAAAAchAAAAAn vAAAAAedAAAAAk bAAAAArAgAtthAAAAAnAm eeeeeekAAAAA kAAAAArAAAAAn nAAAAA. hArIhArIhArI aPi pAssEe kAthAA kArAmU pArIssAmIn. dhaEn vAhInAvA e nIsAA mAmA gEdHaRa InnEe. mAtA bAyA hIthEnAvA mEekA lOkU kUnAatUvAk vEeyI kIyAlA.",
    expected: "මම ගෙදර යනවා. මට රෑට කන්න බත් ඕනේ කියලා ගෙදර කියන්න. සිරාවට එල කිරි මචං වැඩක් බාරගත්තානම් ඒක කරන්න. හරි හරි හරි අපි පස්සේ කතා කරමු පරිස්සමින්. දැන් වහිනවා ඒ නිසා මම ගෙදර ඉන්නේ. මට බය හිතෙනවා මේක ලොකු කුණාටුවක් වෙයි කියලා."
  },

  {
    id: "Neg_UI_0011",
    input: "mama udeema aaharunu vagee mama kussiyaṭa giyaa. kussiyeedhaen kiri packet ekak saha 2kg seeni oonee tea hadhanna. mama iiyee kade giye naehae e nisaa badu adhui. karuNaakara poddak inna mama heta ude paandharama gihin badu aran ennam. dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura nisaa paara vahalaa thiyenne. nimaali office enna late vennee traffic nisaa kiyala mata kiyanna. mama dhaen vaeda karanavaa, e nisaa poddak late veyi. Documents tika attach karalaa mata email ekak evanna ASAP kiyala mama eyaata kivvaa. Teams meeting ekee link eka WhatsApp karanna puluvandha kiyala eyaa ahuvaa. magee PC ekee OS eka upgrade karanna oonee nisaa Zoom meeting ekata enna baee. api trip eka Kandy valata yamudha kiyala okkoma hithan inne. dhesaembar 25 ude 7.30 AM ekata vahanaya ready venna oonee. Rs. 5000 pamaNaviyadham veyi kiyala hithanavaa. Kandy valata gihilla api Kandy Lake eka balanna yamu. api ude paandharama pitath venna oonee traffic nisaa. oyaalath enavadha meeka balanna? api okkoma ekathu velaa yamu. samaavenna, eeka athvaeradhiimak nisaa mama aye kade giyaa. oyaata puLuvannam karuNaakara magee details tika check karalaa balanna. magee PIN saha OTP verify karanna oonee nisaa bankuvata call ekak dammaa. karuNaakaralaa mata podi udhavvak karanna puLuvandha kiyala eyaa magee lipinaya ahuvaa. sthuthiee obata godak udhavvaata. api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa. ela machan! supiri vaedak meeka. api ude paandharama pitath velaa gihilla bath kaeema kanna oonee. oyaa hari, ehenam api yamu. mata raeeta kanna bath oonee kiyala gedhara kiyanna. api passee kathaa karamu meeka gQQna. mama heta enavaa kiyala mathaka thiyaganna. api iiLaGa sathiyee gedhara yamu kiyala hithuvaa. mama dhaen vaeda karanavaa nisaa nidhimathayi. oyaa eeka hariyata kiyavalaa naehae neda? anee eeka dhiyan mata ada raeeta. siraavata, ela kiri machan vaedak baaragaththaanam eeka karanna.",
    expected: "මම උදේම ඇහැරුණු වගේ මම කුස්සියට ගියා. කුස්සියේ දැන් කිරි පැකට් එකක් සහ 2kg සීනි ඕනේ ටී හදන්න. මම ඊයේ කඩේ ගියේ නැහැ ඒ නිසා බඩු අඩුයි. කරුණාකර පොඩ්ඩක් ඉන්න මම හෙට උදේ පාන්දරම ගිහින් බඩු අරන් එන්නම්. දිත්ව සුළි කුණාටුව සමඟ ඇති වූ ගංවතුර නිසා පාර වහලා තියෙන්නේ. නිමාලි ඔෆීස් එන්න ලේට් වෙන්නේ ට්‍රැෆික් නිසා කියලා මට කියන්න. මම දැන් වැඩ කරනවා, ඒ නිසා පොඩ්ඩක් ලේට් වෙයි. Documents ටික attach කරලා මට email එකක් එවන්න ASAP කියලා මම එයාට කිව්වා. Teams meeting එකේ link එක WhatsApp කරන්න පුලුවන්ද කියලා එයා ඇහුවා. මගේ PC එකේ OS එක upgrade කරන්න ඕනේ නිසා Zoom meeting එකට එන්න බෑ. අපි ට්‍රිප් එක මහනුවර (Kandy) වලට යමුද කියලා ඔක්කොම හිතන් ඉන්නේ. දෙසැම්බර් 25 උදේ 7.30 AM එකට වාහනය රෙඩි වෙන්න ඕනේ. රු. 5000 පමණ වියදම් වෙයි කියලා හිතනවා. මහනුවරට ගිහිල්ලා අපි නුවර වැව (Kandy Lake) බලන්න යමු. අපි උදේ පාන්දරම පිටත් වෙන්න ඕනේ ට්‍රැෆික් නිසා. ඔයාලත් එනවාද මේක බලන්න? අපි ඔක්කොම එකතු වෙලා යමු. සමාවෙන්න, ඒක අත්වැරදීමක් නිසා මම ආයෙ කඩේ ගියා. ඔයාට පුළුවන්නම් කරුණාකර මගේ විස්තර (details) ටික චෙක් කරලා බලන්න. මගේ PIN සහ OTP verify කරන්න ඕනේ නිසා බැංකුවට කෝල් එකක් දැම්මා. කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද කියලා එයා මගේ ලිපිනය ඇහුවා. ස්තූතියි ඔබට ගොඩක් උදව්වට. අපි කෑම කන්න යනවා සහ පස්සේ චිත්‍රපටයකුත් බලනවා. එල මචං! සුපිරි වැඩක් මේක. අපි උදේ පාන්දරම පිටත් වෙලා ගිහිල්ලා බත් කෑම කන්න ඕනේ. ඔයා හරි, එහෙනම් අපි යමු. මට රෑට කන්න බත් ඕනේ කියලා ගෙදර කියන්න. අපි පස්සේ කතා කරමු මේක ගැන. මම හෙට එනවා කියලා මතක තියාගන්න. අපි ඊළඟ සතියේ ගෙදර යමු කියලා හිතුවා. මම දැන් වැඩ කරනවා නිසා නිදිමතයි. ඔයා ඒක හරියට කියවලා නැහැ නේද? අනේ ඒක දියන් මට අද රෑට. සිරාවට, එල කිරි මචං වැඩක් බාරගත්තානම් ඒක කරන්න."
  },

];

// --------- Tests ----------
test("open swifttranslator", async ({ page }) => {
  await openSite(page);

  const pageTitle = await page.title();
  console.log("page title is:", pageTitle);

  await expect(page).toHaveURL(SITE_URL);
  await expect(page).toHaveTitle(/Translator/i);
});

test.describe("SwiftTranslator – Positive Functional", () => {
  for (const tc of positiveCases) {
    test(`${tc.id} – should match expected Sinhala output`, async ({ page }) => {
      await openSite(page);

      const inputArea = getInputLocator(page);
      const outputBox = getOutputLocator(page);

      await inputArea.waitFor({ state: "visible", timeout: 10000 });
      await inputArea.fill(tc.input);

      await expect
        .poll(async () => normalize(await readOutput(outputBox)), {
          timeout: 20000,
          message: `Output did not match for ${tc.id}`
        })
        .toBe(normalize(tc.expected));
    });
  }
});

test.describe("SwiftTranslator – Negative Functional", () => {
  for (const tc of negativeCases) {
    test(`${tc.id} – should match expected Sinhala output`, async ({ page }) => {
      await openSite(page);

      const inputArea = getInputLocator(page);
      const outputBox = getOutputLocator(page);

      await inputArea.waitFor({ state: "visible", timeout: 10000 });
      await inputArea.fill(tc.input);

      await expect
        .poll(async () => normalize(await readOutput(outputBox)), {
          timeout: 20000,
          message: `Output did not match for ${tc.id}`
        })
        .toBe(normalize(tc.expected));
    });
  }
});

test("Pos_UI_0001 – Clearing input clears Sinhala output immediately", async ({ page }) => {
  await openSite(page);

  const inputArea = getInputLocator(page);
  const outputBox = getOutputLocator(page);

  await inputArea.waitFor({ state: "visible", timeout: 10000 });

  
  await inputArea.fill("api heta hambemu.");

  
  await expect
    .poll(async () => normalize(await readOutput(outputBox)), {
      timeout: 20000,
      message: "No output produced"
    })
    .not.toBe("");

  
  await inputArea.fill("");

  
  await expect
    .poll(async () => normalize(await readOutput(outputBox)), {
      timeout: 15000,
      message: "Output did not clear after clearing the input"
    })
    .toBe("");
});

test("Neg_UI_0001 – should respond within time for long gibberish input", async ({ page }) => {
  await openSite(page);

  const inputArea = getInputLocator(page);
  const outputBox = getOutputLocator(page);

  await inputArea.waitFor({ state: "visible", timeout: 10000 });

  const before = normalize(await readOutput(outputBox));
  const start = Date.now();

  await inputArea.fill(
    "ffnfnmlfnmltn fjnbfkrrh rkhmmlm tmhl5my5lye5lymolkjuyml hmyljmlt jtnhrenno nhkrehohnmkhmtm h5khm5olho 5o"
  );

  
  await expect
    .poll(async () => normalize(await readOutput(outputBox)) !== before, {
      timeout: 1000,
      message: "UI did not respond within 2000ms"
    })
    .toBe(true);

  const elapsed = Date.now() - start;
  expect(elapsed).toBeLessThanOrEqual(2000);
});