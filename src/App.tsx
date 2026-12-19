import { FormEvent, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Facebook, Instagram, Menu, X, Youtube } from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// Only create the client when the env vars are actually set (e.g. in Vercel).
// createClient() throws at import time when the URL is missing, which used to
// crash the whole app before React could mount and left a blank page.
const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

const ministries = [
  { title: 'Sunday School & Christian Education', text: 'Study Scripture, Orthodox teaching, and the sacraments.' },
  { title: 'Youth & Young Adults', text: 'Build friendships through mentoring, fellowship, and service.' },
  { title: 'Choir & Sacred Hymns', text: 'Learn and share the hymns used in worship.' },
  { title: 'Outreach & Charitable Service', text: 'Visit the sick, help neighbors in need, and take part in charitable work.' },
  { title: 'Hospitality & Volunteers', text: 'Welcome visitors and help prepare for church gatherings.' },
];

const ministriesTi = [
  { title: 'ትምህርቲ ሰንበት & ክርስቲያናዊ ትምህርቲ', text: 'ቅዱሳት መጻሕፍቲ፣ ኦርቶዶክሳዊ ትምህርቲን ምስጢራትን ንመሃር።' },
  { title: 'መንእሰያትን ዓበይቲ መንእሰያትን', text: 'ብምኽሪ፣ ሕብረትን ኣገልግሎትን ዕርክነት ንሃንጽ።' },
  { title: 'መዘምራን & ቅዱሳት መዝሙራት', text: 'ኣብ ኣምልኾ ዝጥቀሙ መዝሙራት ንመሃርን ንዘምርን።' },
  { title: 'ማሕበራዊ ኣገልግሎት', text: 'ንሕሙማት ንበጽሕ፣ ንደለዩ ጎረባብቲ ንሕግዝ፣ ኣብ ምጽዋት ንሳተፍ።' },
  { title: 'ምቕባል ኣጋይሽ & ተወለንተኛታት', text: 'ንኣጋይሽ ንቕበልን ንምድላው ኣኼባታት ቤተ ክርስቲያን ንሕግዝን።' },
];

const faithContent = {
  en: {
    traditionTitle: 'Ethiopian Orthodox Tewahedo',
    traditionText: 'We confess one God, the Father, the Son, and the Holy Spirit. Our Church belongs to the Oriental Orthodox family and receives its faith through Holy Scripture and the Apostolic Tradition handed down in the life of the Church.',
    pillarsTitle: 'The Five Pillars of Mystery',
    pillarsIntro: 'These five teachings express central truths of the faith. The Church confesses that Jesus Christ became human for our salvation, died, and rose again.',
    pillars: [
      ['The Holy Trinity', 'We worship one God in three Persons, the Father, the Son, and the Holy Spirit. Christ commands His disciples to baptize in the name of the Trinity (Matthew 28:19).'],
      ['The Incarnation', 'Tewahedo means “made one.” The eternal Word took flesh from the Virgin Mary. Jesus Christ is fully divine and fully human, united in one incarnate nature of God the Word (John 1:14).'],
      ['Baptism', 'Through water and the Holy Spirit, we are born into new life in Christ and received into the Church (John 3:5).'],
      ['Holy Communion', 'In the Divine Liturgy we receive the true Body and Blood of Christ and share in His life (John 6:53–56).'],
      ['The Resurrection', 'Christ’s Resurrection is the ground of our hope. We look for the bodily resurrection of the dead and the life to come (1 Corinthians 15:20–23).'],
    ],
    sacramentsTitle: 'The Seven Sacraments',
    sacramentsIntro: 'The Church calls these sacred rites mysteries because God gives grace through them. Baptism and Holy Communion appear among both the Five Pillars of Mystery and the Seven Sacraments.',
    sacraments: [
      ['Baptism', 'New birth through water and the Holy Spirit, into the life of the Church.'],
      ['Confirmation', 'In chrismation, the newly baptized are anointed with holy chrism and sealed with the gift of the Holy Spirit.'],
      ['Holy Communion', 'The faithful receive the Body and Blood of Christ in the Eucharist.'],
      ['Penance', 'Through repentance and confession, the faithful seek forgiveness and reconciliation.'],
      ['Anointing of the Sick', 'The Church prays and anoints the sick, asking God for mercy, healing, and strength.'],
      ['Holy Matrimony', 'The Church blesses the union of husband and wife and their shared life in Christ.'],
      ['Holy Orders', 'Through ordination, a bishop sets apart clergy to serve the Church.'],
    ],
    scriptureTitle: 'Scripture & Apostolic Tradition',
    scriptureText: 'The Ethiopian Orthodox Tewahedo Church traditionally counts 81 books in its biblical canon. The Church reads Scripture within the Apostolic Tradition it has received and shares through teaching, worship, and the lives of its saints.',
    saintsTitle: 'St. Mary and the saints',
    saintsText: 'We honor St. Mary as the Mother of God and ask for her prayers. We also honor the saints and ask for their intercession. Our parish is dedicated to Kidist Mariam and Abune Aragawi.',
    livingTitle: 'Living the faith',
    living: [
      ['Divine Liturgy', 'At Kidase, the congregation gathers for prayer, hymns, Scripture readings, and the Eucharist.'],
      ['Prayer & fasting', 'Fasting accompanies prayer, repentance, and care for others. The Church observes Wednesday and Friday fasts during much of the year, along with seasons such as Great Lent and the Nativity Fast.'],
      ['Feasts & service', 'Through feasts such as Fasika, Genna, and Timket, the Church commemorates Christ’s Resurrection, Nativity, and Baptism. The life of faith continues in hospitality, Christian education, and care for neighbors.'],
    ],
    furtherTitle: 'Further reading',
    visitTitle: 'Visit or ask a question',
    visitText: 'Join us in Atlanta or contact the parish with a question about worship, sacraments, or Christian education.',
  },
  ti: {
    traditionTitle: 'ኢትዮጵያዊት ኦርቶዶክስ ተዋሕዶ',
    traditionText: 'ኣብ ሓደ ኣምላኽ፣ ኣብ፣ ወልድን መንፈስ ቅዱስን ንኣምን። ቤተ ክርስቲያንና ኣባል ስድራ ኦርቶዶክስ ምብራቕ እያ፣ እምነታ ድማ ብቅዱሳት መጻሕፍቲን ኣብ ህይወት ቤተ ክርስቲያን ዝተመሓላለፈ ስርዓተ ሓዋርያትን ትቕበል።',
    pillarsTitle: 'ሓሙሽተ መሰረታዊ ምስጢራት እምነት',
    pillarsIntro: 'እዞም ሓሙሽተ ትምህርትታት ማእከላይ ሓቂ እምነትና ይገልጹ። ቤተ ክርስቲያን የሱስ ክርስቶስ ንድሕነትና ሰብ ኮይኑ፣ ሞይቱ ካብ ሞት ከም ዝተንስአ ትኣምን።',
    pillars: [
      ['ቅድስቲ ስላሴ', 'ኣብ፣ ወልድን መንፈስ ቅዱስን ዝኾኑ ሰለስተ ኣካላት ዘለዎ ሓደ ኣምላኽ ነምልኽ። ክርስቶስ ደቀ መዛሙርቱ ብስም ስላሴ ከጥምቑ ኣዚዝዎም (ማቴዎስ 28:19)።'],
      ['ስግደተ ክርስቶስ', 'ተዋሕዶ ማለት “ሓደ ኮይኑ” ማለት እዩ። እቲ ዘለዓለማዊ ቃል ካብ ድንግል ማርያም ስጋ ለበሰ። የሱስ ክርስቶስ ምሉእ ኣምላኽን ምሉእ ሰብን እዩ (ዮሃንስ 1:14)።'],
      ['ጥምቀት', 'ብማይን ብመንፈስ ቅዱስን ኣብ ክርስቶስ ሓድሽ ህይወት ንውለድ፣ ናብ ቤተ ክርስቲያን ድማ ንቕበል (ዮሃንስ 3:5)።'],
      ['ቅዱስ ቁርባን', 'ኣብ ቅዳሴ ናይ ክርስቶስ ሓቀኛ ስጋን ደምን ንቕበል፣ ኣብ ህይወቱ ድማ ንካፈል (ዮሃንስ 6:53–56)።'],
      ['ትንሳኤ', 'ትንሳኤ ክርስቶስ መሰረት ተስፋና እዩ። ትንሳኤ ስጋ ምዉታትን ህይወት ዘለኣለምን ንጽበ (1 ቆሮንቶስ 15:20–23)።'],
    ],
    sacramentsTitle: 'ሸውዓተ ምስጢራት ቤተ ክርስቲያን',
    sacramentsIntro: 'ቤተ ክርስቲያን እዞም ቅዱሳት ስርዓታት ምስጢራት ትብሎም፣ ምኽንያቱ ኣምላኽ ጸጋኡ ብእኦም ስለ ዝህብ። ጥምቀትን ቅዱስ ቁርባንን ኣብ ሓሙሽተ ምስጢራት እምነትን ኣብ ሸውዓተ ምስጢራትን ይርከቡ።',
    sacraments: [
      ['ጥምቀት', 'ብማይን መንፈስ ቅዱስን ሓድሽ ልደት፣ ናብ ህይወት ቤተ ክርስቲያን።'],
      ['ሜሮን', 'እቲ ዝተጠመቐ ሰብ ብቅዱስ ሜሮን ተቐብአ ናይ መንፈስ ቅዱስ ህያብ ይሕተም።'],
      ['ቅዱስ ቁርባን', 'እሙናት ኣብ ቅዳሴ ስጋን ደምን ክርስቶስ ይቕበሉ።'],
      ['ንስሓ', 'ብንስሓን ኑዛዜን እሙናት ምሕረትን ዕርቅን ይደልዩ።'],
      ['ቅብኣት ሕሙማት', 'ቤተ ክርስቲያን ንሕሙማት ትጽልየሎምን ትቐብኦምን፣ ምሕረት፣ ፈውስን ሓይልን ካብ ኣምላኽ ትልምን።'],
      ['ተኽሊል መርዓ', 'ቤተ ክርስቲያን ሓድነት ሰብኣይን ሰበይትን ትባርኽ፣ ናብ ክርስቶስ ዝተመርሐ ሓባራዊ ህይወቶም ድማ ትድግፍ።'],
      ['ስርዓተ ክህነት', 'ብምስያም ኤጲስቆጶስ ካህናት ንቤተ ክርስቲያን ከገልግሉ ይፍለዩ።'],
    ],
    scriptureTitle: 'ቅዱሳት መጻሕፍቲ & ስርዓተ ሓዋርያት',
    scriptureText: 'ኢትዮጵያዊት ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ብባህሊ 81 መጻሕፍቲ ኣብ ቀኖና መጽሓፍ ቅዱሳ ትቖጽር። ቤተ ክርስቲያን ንቅዱሳት መጻሕፍቲ ኣብ እቲ ዝተቐበለቶ ስርዓተ ሓዋርያት፣ ብትምህርቲ፣ ኣምልኾን ህይወት ቅዱሳንን ትርድኦ።',
    saintsTitle: 'ቅድስት ማርያምን ቅዱሳንን',
    saintsText: 'ንቅድስት ማርያም ከም ኣደ ኣምላኽ ነኽብራ፣ ጸሎታ ድማ ንልምን። ንቅዱሳን እውን ነኽብሮምን ምልጃኦም ንልምንን። ቤተ ክርስቲያንና ንቅድስት ማርያምን ኣቡነ ኣራጋዊን ዝተወፈየት እያ።',
    livingTitle: 'እምነትና ብህይወት ምንባር',
    living: [
      ['ቅዳሴ', 'ኣብ ቅዳሴ ማሕበረሰብ ንጸሎት፣ መዝሙር፣ ንባብ ቅዱሳት መጻሕፍቲን ቁርባንን ይእከብ።'],
      ['ጸሎትን ጾምን', 'ጾም ምስ ጸሎት፣ ንስሓን ንኻልኦት ምክንኻንን ይኸይድ። ቤተ ክርስቲያን ኣብ መብዛሕቲ ክፋል ዓመት ረቡዕን ዓርብን ትጾም፣ ከም ዓብዪ ጾምን ጾመ ልደትን ዝኣመሰሉ ወቕትታት እውን ትሕሉ።'],
      ['በዓላትን ኣገልግሎትን', 'ብበዓላት ከም ፋሲካ፣ ልደትን ጥምቀትን እምነት ትንሳኤ፣ ልደትን ጥምቀትን ክርስቶስ ትዝክር። ህይወት እምነት ብምቕባል ኣጋይሽ፣ ክርስቲያናዊ ትምህርቲን ምክንኻን ጎረባብትን ትቕጽል።'],
    ],
    furtherTitle: 'ተወሳኺ ንባብ',
    visitTitle: 'በጽሑና ወይ ሕቶ ሕተቱ',
    visitText: 'ኣብ ኣትላንታ ተጸንበሩና ወይ ብዛዕባ ኣምልኾ፣ ምስጢራት ወይ ክርስቲያናዊ ትምህርቲ ሕቶ እንተሃልዩኩም ንቤተ ክርስቲያን ርኸቡ።',
  },
};

const faithNavigation = {
  en: {
    heroEyebrow: 'Our faith',
    heroLine1: 'Ethiopian Orthodox',
    heroLine2: 'Tewahedo',
    pillars: 'Five Pillars',
    sacraments: 'Seven Sacraments',
    scripture: 'Scripture',
    worship: 'Worship & fasting',
    reading: 'Further reading',
    schedule: 'See the parish schedule',
    fasting: 'Ask a priest about fasting',
    seasonal: 'See seasonal programs',
    livingLinks: ['See the parish schedule', 'Ask a priest about fasting', 'See seasonal programs'],
    furtherLinks: [
      ['Ethiopian Orthodox Tewahedo Church · The Faith of the Church', 'https://www.ethiopianorthodox.org/english/faith.html'],
      ['Ethiopian Orthodox Tewahedo Church · Worship and fasting', 'https://www.ethiopianorthodox.org/english/ethiopian/worship.html'],
      ['Saint George Ethiopian Orthodox Tewahedo Church · Our Faith', 'https://www.saintgeorgeeotc.org/our-faith'],
      ['St. Mary’s Ethiopian Orthodox Tewahedo Church · The Seven Sacraments', 'https://www.ethiopianorthodoxchurch.org/services'],
    ],
  },
  ti: {
    heroEyebrow: 'እምነትና',
    heroLine1: 'ኢትዮጵያዊት ኦርቶዶክስ',
    heroLine2: 'ተዋሕዶ',
    pillars: 'ሓሙሽተ መሰረታዊ እምነታት',
    sacraments: 'ሸውዓተ ምስጢራት',
    scripture: 'ቅዱሳት መጻሕፍቲ',
    worship: 'ኣምልኾን ጾምን',
    reading: 'ተወሳኺ ንባብ',
    schedule: 'መደብ ቤተ ክርስቲያን ርአ',
    fasting: 'ብዛዕባ ጾም ካህን ሕተቱ',
    seasonal: 'ወቕታዊ መደባት ርአ',
    livingLinks: ['መደብ ቤተ ክርስቲያን ርአ', 'ብዛዕባ ጾም ካህን ሕተቱ', 'ወቕታዊ መደባት ርአ'],
    furtherLinks: [
      ['እምነት ኢትዮጵያዊት ኦርቶዶክስ ተዋሕዶ', 'https://www.ethiopianorthodox.org/english/faith.html'],
      ['ኣምልኾን ጾምን ቤተ ክርስቲያን', 'https://www.ethiopianorthodox.org/english/ethiopian/worship.html'],
      ['እምነት ቤተ ክርስቲያን ቅዱስ ጊዮርጊስ', 'https://www.saintgeorgeeotc.org/our-faith'],
      ['ሸውዓተ ምስጢራት ቤተ ክርስቲያን ቅድስት ማርያም', 'https://www.ethiopianorthodoxchurch.org/services'],
    ],
  },
};

const seasonalPrograms = [
  'Great Lent, Holy Week, & Fasika',
  'Advent Fast & Genna',
  'Timket',
  'Filseta',
  'Mahlete Tsige',
  'Meskel',
];

const seasonalProgramsTi = ['ዓብዪ ጾም፣ ሰሙነ ሕማማት & ፋሲካ', 'ጾመ ኣዳም & ልደት', 'ጥምቀት', 'ፍልሰታ', 'ማሕሌተ ጽጌ', 'መስቀል'];

const givingFunds = [
  { title: 'Membership Fee', text: 'Pay your church membership fee.' },
  { title: 'General Offering', text: 'Support the everyday needs and ministries of the parish.' },
  { title: 'Building Fund', text: 'Support the care and improvement of our church facilities.' },
  { title: 'Special Campaigns', text: 'Contribute to a designated parish campaign.' },
];

const givingFundsTi = [
  { title: 'ክፍሊት ኣባልነት', text: 'ክፍሊት ኣባልነት ቤተ ክርስቲያንኩም ክፈሉ።' },
  { title: 'ሓፈሻዊ ምጽዋት', text: 'ዕለታዊ ድሌታትን ኣገልግሎታትን ቤተ ክርስቲያን ንምድጋፍ።' },
  { title: 'ፈንድ ህንጻ', text: 'ንክንክንን ምምሕያሽን ኣባይቲ ቤተ ክርስቲያን ንምድጋፍ።' },
  { title: 'ፍሉይ ዘመተ', text: 'ንፍሉይ ፕሮጀክት ወይ ዘመተ ቤተ ክርስቲያን ኣበርክቱ።' },
];

const gallery = [
  'A community gathered in worship',
  'The beauty of sacred tradition',
  'Faith across generations',
  'Sacred worship and prayer',
  'Children growing in faith',
  'The joy of fellowship',
  'Tradition carried forward',
  'Serving with devotion',
  'A welcoming church family',
  'From the parish photo archive',
];

const galleryTi = ['ማሕበረሰብ ኣብ ኣምልኾ', 'ጽባቐ ቅዱስ ባህሊ', 'እምነት ካብ ወለዶ ናብ ወለዶ', 'ቅዱስ ኣምልኾን ጸሎትን', 'ቆልዑ ኣብ እምነት ይዓብዩ', 'ሓጎስ ሕብረት', 'ባህሊ ንደቂ ወለዶ ዝተላለፈ', 'ብፍቕሪ ምግልጋል', 'ሓጎስ ዝመልኦ ስድራቤት', 'ካብ ማህደር ስእሊ ቤተ ክርስቲያን'];

const gallerySources = [
  '/images/Picture1_Tsion_Mariam.jpg',
  '/images/Picture2_Tsion_Mariam.jpg',
  '/images/Picture3_Tsion_Mariam.jpg',
  '/images/Picture4_Tsion_Mariam.jpg',
  '/images/Picture5_Tsion_Mariam.jpg',
  '/images/Picture6_Tsion_Mariam.jpg',
  '/images/Picture7_Tsion_Mariam.jpg',
  '/images/Picture8_Tsion_Mariam.jpg',
  '/images/Picture9_Tsion_Mariam.jpg',
  '/images/image copy 2.png',
];

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=2040+Braeburn+Circle+SE+Atlanta+GA+30316';

const translations = {
  en: {
    language: 'Language', brand: 'Debre Tsion Church', brandSub: 'Orthodox Tewahedo Church of Tigray, Atlanta', navParish: 'Our Parish', navFaith: 'Our Faith', navWorship: 'Worship Schedule', navEvents: 'Feasts & Events', navMinistries: 'Ministries', navGallery: 'Photo Gallery', navContact: 'Contact Us', navGive: 'Donate Online',
    heroEyebrow: 'Atlanta, Georgia · A spiritual home', heroLine1: 'Welcome to', heroLine2: 'Debre Tsion', heroLine3: 'Church', heroSub: 'Debre Tsion Kidist Mariam & Abune Aragawi Orthodox Tewahedo Church', heroSchedule: 'Worship Schedule', heroDirections: 'Get Directions', heroContact: 'Contact Us', planVisit: 'Plan your first visit', learnStory: 'Learn our story', stripStrong: 'Sunday worship', stripText: 'Morning Prayers & Matins, Sunday at 5:00 AM Eastern Time', seeSchedule: 'See schedule',
    aboutTitle: 'About our church', aboutIntro: 'The parish began in Atlanta in 1998. Its mission is to share the Gospel of Jesus Christ and pass on the Orthodox Tewahedo faith through prayer, the Holy Sacraments, Christian education, and service to the community.', history: 'Church history and tradition', historyOne: 'Our parish began when founding clergy and families came together in Atlanta to establish a place of worship. The congregation first gathered at a local location and later moved to its current home. Important milestones include the first Divine Liturgy, parish establishment, church construction, and property acquisition.', historyTwo: 'Scripture and Apostolic Tradition guide the church’s worship. Parish life includes the Divine Liturgy, prayer, fasting, and honoring the Virgin Mary and the saints.', mission: 'Our mission & vision', missionOne: 'Our mission is to share the Gospel of Jesus Christ, uphold the faith and sacred traditions of the Ethiopian Orthodox Tewahedo Church, and nurture spiritual growth through worship, prayer, the Holy Sacraments, and Christian education. We serve our community with love, strengthen families, and guide the next generation in the Orthodox faith.', missionTwo: 'Our vision is to be a welcoming spiritual home where people grow closer to God, worship together in unity, and live out their faith through compassion and service, preserving our Orthodox Tewahedo heritage and passing it faithfully to future generations.', clergy: 'Clergy & leadership', pastoral: 'A pastoral welcome', welcome: 'Welcome to Debre Tsion Kidist Mariam and Abune Aragawi. Whether you are visiting for the first time or returning to worship with us, we invite you to join us for Kidase, learn the Orthodox Tewahedo faith with your family, and serve our neighbors in the love of Christ.', blessing: 'We invite you and your family to join us in prayer, fellowship, and service. May our Lord Jesus Christ grant you peace and bless your home.',
    faithTitle: 'Our faith & beliefs', faithIntro: 'Rooted in Scripture, Apostolic Tradition, and the teaching of the Ethiopian Orthodox Tewahedo Church.', worshipTitle: 'Worship schedule', worshipIntro: 'Weekly services, Eastern Time, worship in Tigrinya and English', sunday: 'Sunday worship', prayer: 'Prayer & teaching', special: 'Special services', matins: 'Morning Prayers & Matins, Sunday at 5:00 AM ET', kidase: 'Divine Liturgy (Kidase), Sunday at 6:30 AM', sundaySchool: 'Children’s & Youth Sunday School, Sunday at 9:00 AM', prayerMeeting: 'Prayer meeting, Thursday at 9:00 PM', bibleStudy: 'Bible study and spiritual teaching, by announcement', specialText: 'Feast-day and annual parish celebrations, baptisms, weddings, confession, and memorial services.', seasonalLink: 'See seasonal programs', scheduleNote: 'Service times can vary on feast days.', confirm: 'Confirm the liturgy time with the church',
    eventsTitle: 'Events & announcements', seasonal: 'Seasonal worship', upcoming: 'Upcoming dates', upcomingText: 'Contact the church for confirmed feast-day dates and program times.', upcomingLink: 'Ask about upcoming events', ministriesTitle: 'Ministries & groups', ministryLink: 'Ask about joining a ministry', galleryTitle: 'Media gallery', galleryVideo: 'Parish video', visitTitle: 'Plan your first visit', visitIntro: 'Join us for prayer and worship in Tigrinya and English. You can find the Sunday schedule above and confirm the Kidase start time with the church office.', address: 'Address and directions', expect: 'What to expect', faqKidase: 'What is Kidase?', faqKidaseText: 'Kidase is the Divine Liturgy. The service includes prayers, hymns, Scripture readings, and the celebration of Holy Communion.', faqCommunion: 'Can I receive Holy Communion?', faqCommunionText: 'Speak with a priest before receiving Communion. The priest can guide you on participation and preparation.', faqSchool: 'Is there Sunday School?', faqSchoolText: 'The parish schedule lists Sunday School for children and youth at 9:00 AM. Contact the church office for class and enrollment details.', contactTitle: 'Contact & directions', directions: 'Get directions', send: 'Send a message', phone: 'Phone', optional: '(optional)', help: 'How can we help?', sending: 'Sending…', sendMessage: 'Send your message', success: 'Thank you. Your message has been sent to the church office.', error: 'We could not send your message right now. Please email the church office directly.', giveTitle: 'Give to the church', giveIntro: 'Support worship, Christian education, and the life of our parish.', online: 'Online giving', secure: 'Choose a donation fund or Membership Fee, then continue to a secure checkout to complete your payment.', givingStatus: 'Online giving is coming soon.', contactGiving: 'Contact the church about giving', coming: 'Coming soon', footer: '© 2026 Debre Tsion Kidist Mariam & Abune Aragawi',
  },
  ti: {
    language: 'ቋንቋ', brand: 'ደብረ ጽዮን ቤተ ክርስቲያን', brandSub: 'ኢትዮጵያዊት ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ትግራይ፣ ኣትላንታ', navParish: 'ቤተ ክርስቲያንና', navFaith: 'እምነትና', navWorship: 'መደብ ኣምልኾ', navEvents: 'በዓላትን ፍጻመታትን', navMinistries: 'ኣገልግሎታት', navGallery: 'ማዕከል ስእሊ', navContact: 'ርኸቡና', navGive: 'ብኢንተርኔት ወፍዩ',
    heroEyebrow: 'ኣትላንታ፣ ጆርጂያ · መንፈሳዊ ቤት', heroLine1: 'እንቋዕ ብደሓን መጻእኩም ናብ', heroLine2: 'ደብረ ጽዮን', heroLine3: 'ቤተ ክርስቲያን', heroSub: 'ደብረ ጽዮን ቅድስት ማርያም & ኣቡነ ኣራጋዊ ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን', heroSchedule: 'መደብ ኣምልኾ', heroDirections: 'ኣካይዳ ርአ', heroContact: 'ርኸቡና', planVisit: 'ናይ መጀመርታ ምብጻሕካ ውጥን', learnStory: 'ታሪኽና ፍለጥ', stripStrong: 'ናይ ሰንበት ኣምልኾ', stripText: 'ጸሎተ ንግሆ & ማሕሌት፣ ሰንበት 5:00 ቅ.ቀ. ሰዓት ምብራቕ', seeSchedule: 'መደብ ርአ',
    aboutTitle: 'ብዛዕባ ቤተ ክርስቲያንና', aboutIntro: 'ቤተ ክርስቲያንና ኣብ 1998 ኣብ ኣትላንታ ተመስሪታ። ተልእኾኣ ወንጌል የሱስ ክርስቶስ ምክፋልን እምነት ኦርቶዶክስ ተዋሕዶ ብጸሎት፣ ቅዱሳት ምስጢራት፣ ክርስቲያናዊ ትምህርትን ኣገልግሎትን ምምሕልላፍን እዩ።', history: 'ታሪኽን ባህልን ቤተ ክርስቲያን', historyOne: 'መስረትቲ ካህናትን ስድራቤታትን ኣብ ኣትላንታ ተኣኪቦም ቦታ ኣምልኾ ኣቑሞም። እታ ማሕበረሰብ ኣብ ናይ ከባቢ ቦታ ጀሚራ ድሕሪኡ ናብ ሎሚ ዘለዋ ቤት ተሰጋጊራ።', historyTwo: 'ቅዱሳት መጻሕፍቲን ስርዓተ ሓዋርያትን ኣምልኾ ቤተ ክርስቲያን ይምርሑ። ህይወት ማሕበረሰብ ቅዳሴ፣ ጸሎት፣ ጾምን ክብሪ ንድንግል ማርያምን ቅዱሳንን ይሓትት።', mission: 'ተልእኾና & ራእይና', missionOne: 'ተልእኾና ወንጌል የሱስ ክርስቶስ ምክፋል፣ እምነትን ቅዱስ ባህልን ቤተ ክርስቲያን ኦርቶዶክስ ተዋሕዶ ምሕላውን መንፈሳዊ ዕቤት ምምዕባልን እዩ።', missionTwo: 'ራእይና ሰባት ናብ ኣምላኽ ዝቐርቡሉ፣ ብሓድነት ዝኣልዩሉን እምነቶም ብምሕረትን ኣገልግሎትን ዝነብሩሉን መንፈሳዊ ቤት ምዃን እዩ።', clergy: 'ካህናት & መሪሕነት', pastoral: 'ናይ ኣባ መልእኽቲ', welcome: 'ናብ ደብረ ጽዮን ቅድስት ማርያምን ኣቡነ ኣራጋዊን እንቋዕ ብደሓን መጻእኩም። ንመጀመርታ ግዜ ትመጽኡ ትኹኑ ወይ ናብ ኣምልኾ ትምለሱ፣ ንቅዳሴ ክትጽንበሩና ንዕድመኩም።', blessing: 'ንዓኹምን ስድራቤትኩምን ኣብ ጸሎት፣ ሕብረትን ኣገልግሎትን ክትጽንበሩና ንዕድም። ጎይታና የሱስ ክርስቶስ ሰላም ይሃብኩም።',
    faithTitle: 'እምነትና & እምነታትና', faithIntro: 'ኣብ ቅዱሳት መጻሕፍቲ፣ ስርዓተ ሓዋርያትን ትምህርቲ ኦርቶዶክስ ተዋሕዶን ዝተመስረተ።', worshipTitle: 'መደብ ኣምልኾ', worshipIntro: 'ሰሙናዊ ኣገልግሎታት፣ ብሰዓት ምብራቕ፣ ኣምልኾ ብትግርኛን እንግሊዝኛን', sunday: 'ናይ ሰንበት ኣምልኾ', prayer: 'ጸሎት & ትምህርቲ', special: 'ፍሉያት ኣገልግሎታት', matins: 'ጸሎተ ንግሆ & ማሕሌት፣ ሰንበት 5:00 ቅ.ቀ.', kidase: 'ቅዳሴ፣ ሰንበት 6:30 ቅ.ቀ.', sundaySchool: 'ትምህርቲ ሰንበት ንቆልዑን መንእሰያትን፣ ሰንበት 9:00 ቅ.ቀ.', prayerMeeting: 'ኣኼባ ጸሎት፣ ሓሙስ 9:00 ምሸት', bibleStudy: 'መጽሓፍ ቅዱስን መንፈሳዊ ትምህርትን፣ ብሓበሬታ', specialText: 'በዓላት ጎይታን ዓመታዊ በዓላት ማሕበረሰብን፣ ጥምቀት፣ መርዓ፣ ንስሓን ዝኽሪ ሓዘንን።', seasonalLink: 'ፕሮግራማት ወቕቲ ርአ', scheduleNote: 'ኣብ በዓላት ሰዓታት ኣገልግሎት ክልወጡ ይኽእሉ።', confirm: 'ሰዓት ቅዳሴ ካብ ቤተ ክርስቲያን ኣረጋግጹ',
    eventsTitle: 'ፍጻመታት & ሓበሬታታት', seasonal: 'ናይ ወቕቲ ኣምልኾ', upcoming: 'ዝመጹ ዕለታት', upcomingText: 'ንዝተረጋገጹ ዕለታት በዓላትን ሰዓታት ፕሮግራምን ቤተ ክርስቲያን ርኸቡ።', upcomingLink: 'ብዛዕባ ፍጻመታት ሕተቱ', ministriesTitle: 'ኣገልግሎታትን ጉጅለታትን', ministryLink: 'ብዛዕባ ኣገልግሎት ሕተቱ', galleryTitle: 'ማዕከል ስእሊ', galleryVideo: 'ቪድዮ ቤተ ክርስቲያን', visitTitle: 'ናይ መጀመርታ ምብጻሕካ ውጥን', visitIntro: 'ኣብ ጸሎትን ኣምልኾን ብትግርኛን እንግሊዝኛን ተጸንበሩና። መደብ ሰንበት ኣብ ላዕሊ ኣሎ፣ ሰዓት ቅዳሴ ካብ ቤተ ክርስቲያን ኣረጋግጹ።', address: 'ኣድራሻን ኣካይዳን', expect: 'እንታይ ክትጽበዩ ትኽእሉ', faqKidase: 'ቅዳሴ እንታይ እዩ?', faqKidaseText: 'ቅዳሴ እዩ። እቲ ኣገልግሎት ጸሎት፣ መዝሙር፣ ንባብ ቅዱሳት መጻሕፍቲን ምቕባል ቅዱስ ቁርባንን የጠቓልል።', faqCommunion: 'ቅዱስ ቁርባን ክቕበል ይኽእልዶ?', faqCommunionText: 'ቅድሚ ቁርባን ምቕባልኩም ምስ ካህን ተዛረቡ። ንተሳትፎን ምድላውን መምርሒ ክህበኩም እዩ።', faqSchool: 'ትምህርቲ ሰንበት ኣሎዶ?', faqSchoolText: 'ትምህርቲ ሰንበት ንቆልዑን መንእሰያትን 9:00 ቅ.ቀ. እዩ። ብዛዕባ ክፍልን ምዝገባን ቤተ ክርስቲያን ርኸቡ።', contactTitle: 'ርክብን ኣካይዳን', directions: 'ኣካይዳ ርአ', send: 'መልእኽቲ ስደዱ', phone: 'ስልኪ', optional: '(ኣማራጺ)', help: 'ከመይ ክንሕግዘኩም ንኽእል?', sending: 'ይስደድ ኣሎ…', sendMessage: 'መልእኽቲ ስደዱ', success: 'የቐንየልና። መልእኽትኹም ናብ ቤተ ክርስቲያን ተላኢኹ።', error: 'ሕጂ መልእኽትኹም ክንሰድድ ኣይከኣልናን። በጃኹም ብኢመይል ርኸቡና።', giveTitle: 'ንቤተ ክርስቲያን ወፍዩ', giveIntro: 'ኣምልኾን ክርስቲያናዊ ትምህርትን ህይወት ማሕበረሰብናን ንምድጋፍ።', online: 'ናይ ኢንተርኔት ምውፋይ', secure: 'ፈንድ ምውፋይ ወይ ክፍሊት ኣባልነት ምረጹ፣ እሞ ብውሑስ መንገዲ ክፍሊት ፈጽሙ።', givingStatus: 'ናይ ኢንተርኔት ምውፋይ ቀልጢፉ ክመጽእ እዩ።', contactGiving: 'ብዛዕባ ምውፋይ ርኸቡና', coming: 'ቀልጢፉ ክመጽእ እዩ', footer: '© 2026 ደብረ ጽዮን ቅድስት ማርያም & ኣቡነ ኣራጋዊ',
  },
};

type Language = keyof typeof translations;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const text = translations[language];
  const localizedMinistries = language === 'ti' ? ministriesTi : ministries;
  const faith = faithContent[language];
  const faithNav = faithNavigation[language];
  const localizedSeasonalPrograms = language === 'ti' ? seasonalProgramsTi : seasonalPrograms;
  const localizedGivingFunds = language === 'ti' ? givingFundsTi : givingFunds;
  const localizedGallery = language === 'ti' ? galleryTi : gallery;

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) {
      // Contact form isn't wired up yet (no Supabase env vars) — don't crash,
      // just tell the visitor to email the church office directly.
      setFormStatus('error');
      return;
    }
    setFormStatus('sending');
    const form = new FormData(event.currentTarget);
    const { error } = await supabase.from('contact_messages').insert({
      name: form.get('name'),
      email: form.get('email'),
      phone: form.get('phone') || null,
      message: form.get('message'),
    });
    setFormStatus(error ? 'error' : 'success');
    if (!error) event.currentTarget.reset();
  };

  return (
    <div className="site-shell">
      <header className="site-header" id="top">
        <div className="wrap">
          <div className="header-bar">
            <a className="brand" href="#top" onClick={closeMenu}>
              <img src="/images/debre_tsion_church_logo.png" alt="Debre Tsion Kidist Mariam church logo" />
              <span>{text.brand}<small>{text.brandSub}</small></span>
            </a>
            <div className="header-tools">
              <label className="language-picker"><span>{text.language}</span><select value={language} onChange={(event) => setLanguage(event.target.value as Language)} aria-label={text.language}><option value="en">English</option><option value="ti">ትግርኛ</option></select></label>
              <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
            </div>
          </div>
          <nav id="primary-navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
            <a href="#about" onClick={closeMenu}>{text.navParish}</a>
            <a href="#faith" onClick={closeMenu}>{text.navFaith}</a>
            <a href="#worship" onClick={closeMenu}>{text.navWorship}</a>
            <a href="#events" onClick={closeMenu}>{text.navEvents}</a>
            <a href="#ministries" onClick={closeMenu}>{text.navMinistries}</a>
            <a href="#gallery" onClick={closeMenu}>{text.navGallery}</a>
            <a href="#contact" onClick={closeMenu}>{text.navContact}</a>
            <a className="btn btn-nav" href="#give" onClick={closeMenu}>{text.navGive}</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <img className="hero-photo" src="/images/Picture6_Tsion_Mariam.jpg" alt="Clergy and young parishioners gathered for worship" />
          <div className="wrap hero-copy">
            <p className="eyebrow light">{text.heroEyebrow}</p>
            <h1>{text.heroLine1}<br />{text.heroLine2}<br /><em>{text.heroLine3}</em></h1>
            <p className="hero-sub">{text.heroSub}</p>
            <div className="actions">
              <a className="btn gold" href="#worship">{text.heroSchedule}</a>
              <a className="btn hero-outline" href={MAPS_URL} target="_blank" rel="noreferrer">{text.heroDirections}</a>
              <a className="btn hero-outline" href="#contact">{text.heroContact}</a>
            </div>
          </div>
        </section>

        <div className="strip">
          <div className="wrap strip-row">
            <p><strong>{text.stripStrong}</strong>, {text.stripText}</p>
            <a href="#worship">{text.seeSchedule}</a>
          </div>
        </div>

        <section id="about" className="section">
          <div className="wrap split">
            <div>
              <p className="section-num">01</p>
              <h2>{text.aboutTitle}</h2>
              <p>{text.aboutIntro}</p>
              <details>
                <summary>{text.history}</summary>
                <p>{text.historyOne}</p>
                <p>{text.historyTwo}</p>
              </details>
              <details>
                <summary>{text.mission}</summary>
                <p>{text.missionOne}</p>
                <p>{text.missionTwo}</p>
              </details>
            </div>
            <div className="card welcome-card">
              <h3>{text.clergy}</h3>
              <p className="card-label">{text.pastoral}</p>
              <p><strong>{language === 'en' ? 'In the name of the Father, the Son, and the Holy Spirit, one God. Amen.' : 'ብስም ኣብን ወልድን መንፈስ ቅዱስን፣ ሓደ ኣምላኽ። ኣሜን።'}</strong></p>
              <p>{text.welcome}</p>
              <p>{text.blessing}</p>
            </div>
          </div>
        </section>

        <section id="faith" className="faith-page">
          <div className="faith-hero">
            <div className="wrap">
              <p className="eyebrow">{faithNav.heroEyebrow}</p>
              <h1>{faithNav.heroLine1}<br />{faithNav.heroLine2}</h1>
              <p>{faith.traditionText}</p>
            </div>
          </div>

          <div className="strip">
            <nav className="wrap topic-nav" aria-label="Faith topics">
              <a href="#pillars">{faithNav.pillars}</a>
              <a href="#sacraments">{faithNav.sacraments}</a>
              <a href="#scripture">{faithNav.scripture}</a>
              <a href="#worship-life">{faithNav.worship}</a>
              <a href="#reading">{faithNav.reading}</a>
            </nav>
          </div>

          <section className="section" id="pillars">
            <div className="wrap split">
              <div>
                <h2>{faith.pillarsTitle}</h2>
                <p className="faith-copy">{faith.pillarsIntro}</p>
              </div>
              <div className="faith-list">
                {faith.pillars.map(([title, body], index) => (
                  <details key={title} open={index === 0}>
                    <summary>{title}</summary>
                    <p>{body}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="section" id="sacraments">
            <div className="wrap">
              <h2>{faith.sacramentsTitle}</h2>
              <p className="faith-copy">{faith.sacramentsIntro}</p>
              <div className="grid">
                {faith.sacraments.map(([title, body]) => <article className="card" key={title}><h3>{title}</h3><p>{body}</p></article>)}
              </div>
            </div>
          </section>

          <section className="section" id="scripture">
            <div className="wrap split">
              <div>
                <h2>{faith.scriptureTitle}</h2>
                <p>{faith.scriptureText}</p>
              </div>
              <article className="card">
                <h3>{faith.saintsTitle}</h3>
                <p>{faith.saintsText}</p>
              </article>
            </div>
          </section>

          <section className="section" id="worship-life">
            <div className="wrap">
              <h2>{faith.livingTitle}</h2>
              <div className="grid">
                {faith.living.map(([title, body], index) => (
                  <article className="card" key={title}>
                    <h3>{title}</h3>
                    <p>{body}</p>
                    <a href={index === 0 ? '#worship' : index === 1 ? '#contact' : '#events'}>{faithNav.livingLinks[index]}</a>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section" id="reading">
            <div className="wrap split">
              <div>
                <h2>{faith.furtherTitle}</h2>
                <ul className="reading">
                  {faithNav.furtherLinks.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>)}
                </ul>
              </div>
              <article className="card">
                <h3>{faith.visitTitle}</h3>
                <p>{faith.visitText}</p>
                <a className="btn" href="#visit">{text.planVisit}</a>
              </article>
            </div>
          </section>
        </section>

        <section id="worship" className="section">
          <div className="wrap">
            <p className="section-num">03</p>
            <h2>{text.worshipTitle}</h2>
            <p className="muted">{text.worshipIntro}</p>
            <div className="grid">
              <article className="card">
                <h3>{text.sunday}</h3>
                <p>{text.matins}</p>
                <p>{text.kidase}</p>
                <p>{text.sundaySchool}</p>
              </article>
              <article className="card">
                <h3>{text.prayer}</h3>
                <p>{text.prayerMeeting}</p>
                <p>{text.bibleStudy}</p>
              </article>
              <article className="card">
                <h3>{text.special}</h3>
                <p>{text.specialText}</p>
                <p><a href="#events">{text.seasonalLink}</a></p>
              </article>
            </div>
            <p className="muted schedule-note">{text.scheduleNote} <a href="#contact">{text.confirm}</a> {language === 'en' ? 'before your visit.' : 'ቅድሚ ምብጻሕኩም።'}</p>
          </div>
        </section>

        <section id="events" className="section">
          <div className="wrap">
            <p className="section-num">04</p>
            <h2>{text.eventsTitle}</h2>
            <div className="grid">
              <article className="card">
                <h3>{text.seasonal}</h3>
                <ul className="plain-list">{localizedSeasonalPrograms.map((title) => <li key={title}>{title}</li>)}</ul>
              </article>
              <article className="card">
                <h3>{text.upcoming}</h3>
                <p>{text.upcomingText}</p>
                <p><a href="#contact">{text.upcomingLink}</a></p>
              </article>
            </div>
          </div>
        </section>

        <section id="ministries" className="section">
          <div className="wrap">
            <p className="section-num">05</p>
            <h2>{text.ministriesTitle}</h2>
            <div className="grid">
              {localizedMinistries.map((ministry) => <article className="card" key={ministry.title}><h3>{ministry.title}</h3><p>{ministry.text}</p></article>)}
            </div>
            <p className="section-cta"><a href="#contact">{text.ministryLink}</a></p>
          </div>
        </section>

        <section id="gallery" className="section">
          <div className="wrap">
            <p className="section-num">06</p>
            <h2>{text.galleryTitle}</h2>
            <div className="grid parish-gallery">
              {localizedGallery.map((label, index) => (
                <figure key={label}>
                  <img src={gallerySources[index]} alt={label} loading="lazy" decoding="async" />
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
              <figure className="parish-video">
                <video src="/images/parish-video.mp4" controls preload="metadata" />
                <figcaption>{text.galleryVideo}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="visit" className="section">
          <div className="wrap split">
            <div>
              <p className="section-num">07</p>
              <h2>{text.visitTitle}</h2>
              <p>{text.visitIntro}</p>
              <p><strong>2040 Braeburn Circle SE</strong><br />Atlanta, GA 30316</p>
              <a className="btn" href={MAPS_URL} target="_blank" rel="noreferrer">{text.address}</a>
            </div>
            <div className="card">
              <h3>{text.expect}</h3>
              <details>
                <summary>{text.faqKidase}</summary>
                <p>{text.faqKidaseText}</p>
              </details>
              <details>
                <summary>{text.faqCommunion}</summary>
                <p>{text.faqCommunionText}</p>
              </details>
              <details>
                <summary>{text.faqSchool}</summary>
                <p>{text.faqSchoolText}</p>
              </details>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="wrap split">
            <div>
              <p className="section-num">08</p>
              <h2>{text.contactTitle}</h2>
              <p><strong>2040 Braeburn Circle SE</strong><br />Atlanta, GA 30316</p>
              <p><a className="email-link" href="mailto:atl.debretsiontotc@gmail.com">atl.debretsiontotc@gmail.com</a></p>
              <p><a href={MAPS_URL} target="_blank" rel="noreferrer">{text.directions}</a></p>
            </div>
            <form className="card contact-form" onSubmit={handleSubmit}>
              <h3>{text.send}</h3>
              <label>{language === 'en' ? 'Name' : 'ስም'}<input name="name" required placeholder={language === 'en' ? 'Your name' : 'ስምኩም'} /></label>
              <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
              <label>{text.phone} <span className="optional">{text.optional}</span><input name="phone" placeholder={language === 'en' ? 'Your phone number' : 'ቁጽሪ ስልኪኹም'} /></label>
              <label>{language === 'en' ? 'Message' : 'መልእኽቲ'}<textarea name="message" required placeholder={text.help} /></label>
              <button className="btn" type="submit" disabled={formStatus === 'sending'}>{formStatus === 'sending' ? text.sending : text.sendMessage}</button>
              <p className="form-status" role="status">
                {formStatus === 'success' && <span className="success">{text.success}</span>}
                {formStatus === 'error' && <span className="error">{text.error}</span>}
              </p>
            </form>
          </div>
        </section>

        <section id="give" className="section give">
          <div className="wrap">
            <div className="split">
              <div>
                <p className="section-num">09</p>
                <h2>{text.giveTitle}</h2>
                <p>{text.giveIntro}</p>
              </div>
              <div className="giving-note">
                <strong>{text.online}</strong>
                <p>{text.secure}</p>
              </div>
            </div>
            <p className="muted giving-status">{text.givingStatus} <a href="mailto:atl.debretsiontotc@gmail.com">{text.contactGiving}</a>.</p>
            <div className="grid">
              {localizedGivingFunds.map((fund) => (
                <article className="card" key={fund.title}>
                  <h3>{fund.title}</h3>
                  <p>{fund.text}</p>
                  <button className="btn" type="button" disabled>{text.coming}</button>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-bar">
          <div className="footer-brand">{text.brand} & Abune Aragawi</div>
          <div className="social-icons">
            <a href="#contact" aria-label="Facebook"><Facebook size={17} /></a>
            <a href="#contact" aria-label="Instagram"><Instagram size={17} /></a>
            <a href="#contact" aria-label="YouTube"><Youtube size={17} /></a>
          </div>
          <span className="footer-copy">{text.footer}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
