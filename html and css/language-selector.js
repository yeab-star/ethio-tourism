// Language Bar Functionality
class LanguageBar {
  constructor() {
    console.log('LanguageBar constructor called');
    
    this.languageBtn = document.getElementById('languageBtn');
    this.languageBar = document.getElementById('languageBar');
    this.closeLangBar = document.getElementById('closeLangBar');
    this.langItems = document.querySelectorAll('.lang-item');
    this.currentLanguage = 'en';
    
    console.log('Found elements:', {
      languageBtn: !!this.languageBtn,
      languageBar: !!this.languageBar,
      closeLangBar: !!this.closeLangBar,
      langItemsCount: this.langItems.length
    });
    
    console.log('Setting up translations...');
    
    this.translations = {
      en: {
        'nav-language': 'Language',
        'nav-home': 'Home',
        'nav-explore': 'Explore Ethiopia',
        'nav-things': 'Things to Do',
        'nav-plan': 'Plan & Book',
        'nav-about': 'About',
        'nav-login': 'Login',
        'nav-accessibility': 'Accessibility',
        'site-title': 'Travel 365 Days',
        'hero-title-1': 'Discover Ethiopia',
        'hero-subtitle-1': 'Experience the land of history, culture, and breathtaking landscapes',
        'hero-title-2': 'Adventure Awaits',
        'hero-subtitle-2': 'Explore mountains, lakes, and ancient sites all year round',
        'hero-title-3': 'Travel 365 Days',
        'hero-subtitle-3': 'Your journey starts here. Begin your adventure today!',
        'hero-btn-plan': 'Plan Your Trip',
        'hero-btn-explore': 'Explore Destinations',
        'hero-btn-start': 'Get Started',
        'hero-btn-map': 'View Map',
        'section-why-title': 'Why Discover Ethiopia?',
        'section-why-subtitle': 'Ethiopia is a land of breathtaking landscapes, rich traditions, and ancient history. From the rock-hewn churches of Lalibela to the Simien Mountains and Omo Valley tribes, every corner has a story to tell.',
        'feature-history-title': 'Rich History & Ancient Heritage',
        'feature-history-desc': 'Discover ancient civilizations and UNESCO World Heritage sites',
        'feature-landscapes-title': 'Stunning Natural Landscapes',
        'feature-landscapes-desc': 'From highlands to deserts, experience diverse ecosystems',
        'feature-culture-title': 'Unique Culture & Traditions',
        'feature-culture-desc': 'Meet diverse ethnic groups with fascinating customs',
        'feature-spiritual-title': 'Spiritual & Religious Significance',
        'feature-spiritual-desc': 'Visit ancient churches and sacred sites',
        'feature-coffee-title': 'Birthplace of Coffee',
        'feature-coffee-desc': 'Experience authentic coffee ceremonies and plantations',
        'feature-cuisine-title': 'Delicious Cuisine',
        'feature-cuisine-desc': 'Taste unique flavors and traditional dishes',
        'feature-wildlife-title': 'Wildlife & Adventure',
        'feature-wildlife-desc': 'Encounter endemic species and thrilling adventures',
        'feature-hospitality-title': 'Warm Hospitality & Vibrant Cities',
        'feature-hospitality-desc': 'Experience legendary Ethiopian hospitality',
        'destinations-title': 'Top Destinations in Ethiopia',
        'destinations-subtitle': 'Discover the most iconic destinations that make Ethiopia unique',
        'dest-aksum-title': 'Aksum',
        'dest-aksum-desc': 'Home of the ancient obelisks and the legendary Ark of the Covenant',
        'dest-gondar-title': 'Gondar',
        'dest-gondar-desc': 'Known as the \'Camelot of Africa\', with castles and royal heritage',
        'dest-lalibela-title': 'Lalibela',
        'dest-lalibela-desc': 'Famous for its rock-hewn churches, a UNESCO World Heritage Site',
        'dest-harar-title': 'Harar',
        'dest-harar-desc': 'The walled city with colorful markets and hyena feeding traditions',
        'btn-book-now': 'Book Now',
        'btn-learn-more': 'Learn More',
        'btn-explore-all': 'Explore All Destinations',
        'duration-1-2-days': '1-2 days',
        'duration-2-3-days': '2-3 days',
        'footer-description': 'Discover the beauty of Ethiopia with us. Your adventure starts here.',
        'footer-quick-links': 'Quick Links',
        'footer-destinations': 'Destinations',
        'footer-booking': 'Booking',
        'footer-contact-info': 'Contact Info',
        'footer-location': 'Addis Ababa, Ethiopia',
        'footer-follow-us': 'Follow Us',
        'footer-copyright': '© 2025 Travel 365 Days. All Rights Reserved.',
        'footer-privacy': 'Privacy Policy',
        'footer-terms': 'Terms of Service',
        'footer-cookies': 'Cookie Policy',
        // Dropdown menu translations
        'dropdown-historical': 'Historical Sites',
        'dropdown-lalibela': 'Lalibela Churches',
        'dropdown-aksum': 'Aksum Obelisks',
        'dropdown-gondar': 'Gondar Castles',
        'dropdown-harar': 'Harar Old City',
        'dropdown-natural': 'Natural Wonders',
        'dropdown-simien': 'Simien Mountains',
        'dropdown-danakil': 'Danakil Depression',
        'dropdown-bluenile': 'Blue Nile Falls',
        'dropdown-omo': 'Omo Valley',
        'dropdown-cultural': 'Cultural Experiences',
        'dropdown-coffee': 'Coffee Ceremonies',
        'dropdown-markets': 'Traditional Markets',
        'dropdown-festivals': 'Local Festivals',
        'dropdown-tribes': 'Tribal Communities',
        'dropdown-adventures': 'Adventures',
        'dropdown-trekking': 'Trekking & Hiking',
        'dropdown-safari': 'Wildlife Safaris',
        'dropdown-climbing': 'Rock Climbing',
        'dropdown-photography': 'Photography Tours',
        'dropdown-cultural-tours': 'Cultural Tours',
        'dropdown-historical-tours': 'Historical Tours',
        'dropdown-pilgrimages': 'Religious Pilgrimages',
        'dropdown-immersion': 'Cultural Immersion',
        'dropdown-food-tours': 'Food & Drink Tours',
        'dropdown-relaxation': 'Relaxation',
        'dropdown-spa': 'Spa & Wellness',
        'dropdown-lakes': 'Lake Retreats',
        'dropdown-springs': 'Hot Springs',
        'dropdown-lodges': 'Luxury Lodges',
        'dropdown-accommodations': 'Accommodations',
        'dropdown-luxury-hotels': 'Luxury Hotels',
        'dropdown-boutique': 'Boutique Lodges',
        'dropdown-budget': 'Budget Hostels',
        'dropdown-guesthouses': 'Traditional Guesthouses',
        'dropdown-transportation': 'Transportation',
        'dropdown-flights': 'Flight Bookings',
        'dropdown-cars': 'Car Rentals',
        'dropdown-bus': 'Bus Tours',
        'dropdown-transfers': 'Private Transfers',
        'dropdown-services': 'Services',
        'dropdown-guides': 'Tour Guides',
        'dropdown-insurance': 'Travel Insurance',
        'dropdown-visa': 'Visa Assistance',
        'dropdown-map': 'Interactive Map',
        'dropdown-company': 'Company',
        'dropdown-about-travel': 'About Travel 365',
        'dropdown-mission': 'Our Mission',
        'dropdown-team': 'Our Team',
        'dropdown-sustainability': 'Sustainability',
        'dropdown-support': 'Support',
        'dropdown-contact': 'Contact Us',
        'dropdown-customer': 'Customer Service',
        'dropdown-tips': 'Travel Tips',
        'dropdown-faq': 'FAQ',
        'hero-btn-book': 'Book Now',
        'hero-btn-gallery': 'View Gallery',
        // Booking page translations
        'page-title-booking': 'Travel 365 Days - Flexible Booking',
        'tab-destination': 'Destination',
        'tab-hotel': 'Hotel',
        'tab-transport': 'Transport',
        'tab-guide': 'Tour Guide',
        'tab-payment': 'Payment',
        'tab-review': 'Review',
        'choose-destination': 'Choose Destination',
        'search-destination': 'Search destination...',
        'dest-lalibela': 'Lalibela',
        'dest-harar': 'Harar',
        'dest-fasiledes': 'Fasiledes',
        'dest-axum': 'Axum',
        'hotel-title': 'Hotel',
        'check-in': 'Check-in',
        'check-out': 'Check-out',
        'guests': 'Guests',
        'hotel-hilton': 'Hilton Addis',
        'hotel-haile': 'Haile Resort',
        'transport-title': 'Transport',
        'transport-type': 'Type',
        'transport-flight': 'Flight ($200)',
        'transport-car': 'Car Rental ($70)',
        'transport-bus': 'Bus ($20)',
        'travel-date': 'Travel Date',
        'guide-title': 'Tour Guide',
        'guide-abebe': 'Abebe',
        'guide-selam': 'Selam',
        'payment-title': 'Payment',
        'full-name': 'Full Name',
        'email': 'Email',
        'payment-method': 'Method',
        'select-option': 'Select...',
        'credit-card': 'Credit Card',
        'paypal': 'PayPal',
        'telebirr': 'Telebirr',
        'confirm-booking': 'Confirm Booking',
        'review-title': 'Review',
        'booking-summary': 'Your Booking Summary',
        'summary-destination': 'Destination:',
        'summary-hotel': 'Hotel:',
        'summary-dates': 'Dates:',
        'summary-guests': 'Guests:',
        'summary-transport': 'Transport:',
        'summary-guide': 'Guide:',
        'summary-payment': 'Payment:',
        'total': 'Total:',
        // Destinations page translations
        'page-title-destinations': 'Travel 365 Days - Ethiopia Destinations',
        'search-destinations': 'Search destinations...',
        'category-all': 'All',
        'category-north': 'North Ethiopia',
        'category-south': 'South Ethiopia',
        'category-west': 'West Ethiopia',
        'category-east': 'East Ethiopia',
        'category-unesco': 'UNESCO Heritage',
        'dest-lalibela-title': 'Lalibela',
        'dest-lalibela-description': 'Famous for its rock-hewn churches, a UNESCO World Heritage Site.',
        'dest-aksum-title': 'Aksum',
        'dest-aksum-description': 'Ancient obelisks and legendary Ark of the Covenant.',
        'dest-gondar-title': 'Gondar',
        'dest-gondar-description': 'The Camelot of Africa with castles and royal heritage.',
        'dest-harar-title': 'Harar',
        'dest-harar-description': 'The walled city with hyena feeding traditions and colorful markets.',
        'dest-omo-title': 'Omo Valley',
        'dest-omo-description': 'A cultural mosaic of diverse tribes and traditions.',
        'dest-bluenile-title': 'Blue Nile Falls',
        'dest-bluenile-description': 'Known locally as "Tis Issat", the smoking water of Ethiopia.',
        // About page translations
        'page-title-about': 'Travel 365 Days - About Us',
        'about-title': '🌍 About Us',
        'about-intro': 'At Travel 365 Days, we offer a full travel management system designed to make your journey smooth, safe, and exciting. Here\'s what we offer:',
        'feature-booking': '1. Tourist Booking (Hotels, Tours, Transport)',
        'feature-guide': '2. Tour Guide Info & Assignments',
        'feature-destinations': '3. Destination Highlights & Info',
        'feature-reviews': '4. Reviews & Ratings',
        'feature-itinerary': '5. Travel Itinerary Planner',
        'feature-profile': '6. User Profile & Preferences',
        'feature-map': '7. Real-Time Map & Navigation',
        'feature-multilingual': '8. Multilingual Support',
        'feature-emergency': '9. Emergency Contact / Help Desk',
        'feature-payment': '10. Online Payment Integration',
        // Map page translations
        'page-title-map': 'Travel 365 Days - Map',
        'map-title': 'Explore Ethiopia',
        'map-subtitle': 'Select how you want to view the map:',
        'map-google': 'Google Map',
        'map-static': 'Static Map',
        // Login page translations
        'page-title-login': 'Login / Sign Up | Travel 365 Days',
        'login-tab': 'Login',
        'signup-tab': 'Sign Up',
        'login-title': 'Login',
        'signup-title': 'Create Account',
        'email-label': 'Email',
        'password-label': 'Password',
        'fullname-label': 'Full Name',
        'confirm-password-label': 'Confirm Password',
        'login-button': 'Login',
        'signup-button': 'Sign Up',
        'email-placeholder': 'Enter your email',
        'password-placeholder': 'Enter your password',
        'fullname-placeholder': 'Enter your full name',
        'password-min-placeholder': 'Password (min 6 chars)',
        'confirm-password-placeholder': 'Confirm your password',
        // Accessibility translations
        'accessibility-title': 'Accessibility Options',
        'colorblind-options': 'Colorblind Options',
        'normal-vision': 'Normal Vision',
        'protanopia': 'Protanopia (Red-blind)',
        'deuteranopia': 'Deuteranopia (Green-blind)',
        'tritanopia': 'Tritanopia (Blue-blind)',
        'high-contrast': 'High Contrast',
        'monochrome': 'Monochrome',
        'text-options': 'Text Options',
        'increase-font': 'Increase Font Size',
        'decrease-font': 'Decrease Font Size',
        'reset-font': 'Reset Font Size',
        'other-options': 'Other Options',
        'toggle-animations': 'Reduce Animations',
        'toggle-focus': 'Enhanced Focus'
      },
      am: {
        'nav-language': 'ቋንቋ',
        'nav-home': 'መነሻ',
        'nav-explore': 'ኢትዮጵያን ያስሱ',
        'nav-things': 'ሊሰሩ የሚችሏቸው ነገሮች',
        'nav-plan': 'ያቅዱ እና ይመዝግቡ',
        'nav-about': 'ስለ እኛ',
        'nav-login': 'ግባ',
        'nav-accessibility': 'ተደራሽነት',
        'site-title': 'ጉዞ 365 ቀናት',
        'hero-title-1': 'ኢትዮጵያን ያግኙ',
        'hero-subtitle-1': 'የታሪክ፣ የባህል እና የሚያስደንቅ መልክዓ ምድርን ይለማመዱ',
        'hero-title-2': 'ጀብዱ ይጠብቃል',
        'hero-subtitle-2': 'ተራሮችን፣ ሐይቆችን እና ጥንታዊ ቦታዎችን በዓመቱ ሁሉ ያስሱ',
        'hero-title-3': 'ጉዞ 365 ቀናት',
        'hero-subtitle-3': 'ጉዞዎ እዚህ ይጀምራል። ዛሬ ጀብዱዎን ይጀምሩ!',
        'hero-btn-plan': 'ጉዞዎን ያቅዱ',
        'hero-btn-explore': 'መዳረሻዎችን ያስሱ',
        'hero-btn-start': 'ይጀምሩ',
        'hero-btn-map': 'ካርታ ይመልከቱ',
        'section-why-title': 'ለምን ኢትዮጵያን ማግኘት?',
        'section-why-subtitle': 'ኢትዮጵያ የሚያስደንቅ መልክዓ ምድር፣ የበለጸጉ ወጎች እና የጥንት ታሪክ ምድር ናት። ከላሊበላ የተቆረጡ አብያተ ክርስቲያናት እስከ ስሜን ተራሮች እና የኦሞ ሸለቆ ጎሳዎች፣ እያንዳንዱ ጥግ የሚነግረው ታሪክ አለው።',
        'feature-history-title': 'የበለጸገ ታሪክ እና ጥንታዊ ቅርስ',
        'feature-history-desc': 'ጥንታዊ ስልጣኔዎችን እና የዩኔስኮ የዓለም ቅርስ ቦታዎችን ያግኙ',
        'feature-landscapes-title': 'አስደናቂ የተፈጥሮ መልክዓ ምድሮች',
        'feature-landscapes-desc': 'ከከፍተኛ ቦታዎች እስከ በረሃዎች፣ የተለያዩ ስነ-ምህዳሮችን ይለማመዱ',
        'feature-culture-title': 'ልዩ ባህል እና ወጎች',
        'feature-culture-desc': 'አስደናቂ ወጎች ያላቸውን የተለያዩ የብሔር ብሔረሰቦች ያግኙ',
        'feature-spiritual-title': 'መንፈሳዊ እና ሃይማኖታዊ ጠቀሜታ',
        'feature-spiritual-desc': 'ጥንታዊ አብያተ ክርስቲያናትን እና ቅዱስ ቦታዎችን ይጎብኙ',
        'feature-coffee-title': 'የቡና መወለጃ ቦታ',
        'feature-coffee-desc': 'ትክክለኛ የቡና ሥነ ሥርዓቶችን እና እርሻዎችን ይለማመዱ',
        'feature-cuisine-title': 'ጣፋጭ ምግቦች',
        'feature-cuisine-desc': 'ልዩ ጣዕሞችን እና ባህላዊ ምግቦችን ይቀምሱ',
        'feature-wildlife-title': 'የዱር እንስሳት እና ጀብዱ',
        'feature-wildlife-desc': 'የተለዩ ዝርያዎችን እና አስደሳች ጀብዱዎችን ያጋጥሙ',
        'feature-hospitality-title': 'ሞቅ ያለ መስተንግዶ እና ደማቅ ከተሞች',
        'feature-hospitality-desc': 'አፈታሪካዊ የኢትዮጵያ መስተንግዶን ይለማመዱ',
        'destinations-title': 'በኢትዮጵያ ውስጥ ዋና መዳረሻዎች',
        'destinations-subtitle': 'ኢትዮጵያን ልዩ የሚያደርጓትን በጣም ታዋቂ መዳረሻዎች ያግኙ',
        'dest-aksum-title': 'አክሱም',
        'dest-aksum-desc': 'የጥንታዊ ሐውልቶች እና የአፈታሪክ የኪዳን ሳጥን መኖሪያ',
        'dest-gondar-title': 'ጎንደር',
        'dest-gondar-desc': 'የአፍሪካ ካሜሎት በመባል የሚታወቀው፣ ቤተ መንግስቶች እና ንጉሳዊ ቅርስ ያለው',
        'dest-lalibela-title': 'ላሊበላ',
        'dest-lalibela-desc': 'በድንጋይ የተቆረጡ አብያተ ክርስቲያናት፣ የዩኔስኮ የዓለም ቅርስ ቦታ',
        'dest-harar-title': 'ሐረር',
        'dest-harar-desc': 'ባለቀለም ገበያዎች እና የጅብ መመገቢያ ወጎች ያለው የተከበበ ከተማ',
        'btn-book-now': 'አሁን ይመዝግቡ',
        'btn-learn-more': 'ተጨማሪ ይወቁ',
        'btn-explore-all': 'ሁሉንም መዳረሻዎች ያስሱ',
        'duration-1-2-days': '1-2 ቀናት',
        'duration-2-3-days': '2-3 ቀናት',
        'footer-description': 'የኢትዮጵያን ውበት ከእኛ ጋር ያግኙ። ጀብዱዎ እዚህ ይጀምራል።',
        'footer-quick-links': 'ፈጣን አገናኞች',
        'footer-destinations': 'መዳረሻዎች',
        'footer-booking': 'ቦታ ማስያዝ',
        'footer-contact-info': 'የመገናኛ መረጃ',
        'footer-location': 'አዲስ አበባ፣ ኢትዮጵያ',
        'footer-follow-us': 'ይከተሉን',
        'footer-copyright': '© 2025 ጉዞ 365 ቀናት። ሁሉም መብቶች የተጠበቁ ናቸው።',
        'footer-privacy': 'የግላዊነት ፖሊሲ',
        'footer-terms': 'የአገልግሎት ውሎች',
        'footer-cookies': 'የኩኪ ፖሊሲ',
        // Dropdown menu translations
        'dropdown-historical': 'ታሪካዊ ቦታዎች',
        'dropdown-lalibela': 'የላሊበላ አብያተ ክርስቲያናት',
        'dropdown-aksum': 'የአክሱም ሐውልቶች',
        'dropdown-gondar': 'የጎንደር ቤተ መንግስቶች',
        'dropdown-harar': 'የሐረር ጥንታዊ ከተማ',
        'dropdown-natural': 'የተፈጥሮ ድንቆች',
        'dropdown-simien': 'ስሜን ተራሮች',
        'dropdown-danakil': 'ዳናኪል ዝቅተኛ ቦታ',
        'dropdown-bluenile': 'የአባይ ፏፏቴ',
        'dropdown-omo': 'የኦሞ ሸለቆ',
        'dropdown-cultural': 'የባህል ተሞክሮዎች',
        'dropdown-coffee': 'የቡና ሥነ ሥርዓቶች',
        'dropdown-markets': 'ባህላዊ ገበያዎች',
        'dropdown-festivals': 'የአካባቢ በዓላት',
        'dropdown-tribes': 'የጎሳ ማህበረሰቦች',
        'dropdown-adventures': 'ጀብዱዎች',
        'dropdown-trekking': 'ትሬኪንግ እና ዝላይ',
        'dropdown-safari': 'የዱር እንስሳት ሳፋሪ',
        'dropdown-climbing': 'ድንጋይ መውጣት',
        'dropdown-photography': 'የፎቶግራፍ ጉዞዎች',
        'dropdown-cultural-tours': 'የባህል ጉዞዎች',
        'dropdown-historical-tours': 'ታሪካዊ ጉዞዎች',
        'dropdown-pilgrimages': 'ሃይማኖታዊ ጉዞዎች',
        'dropdown-immersion': 'የባህል ውህደት',
        'dropdown-food-tours': 'የምግብ እና መጠጥ ጉዞዎች',
        'dropdown-relaxation': 'እረፍት',
        'dropdown-spa': 'ስፓ እና ጤንነት',
        'dropdown-lakes': 'የሐይቅ እረፍት',
        'dropdown-springs': 'ሞቅ ያለ ውሃ',
        'dropdown-lodges': 'የቅንጦት መኖሪያዎች',
        'dropdown-accommodations': 'መኖሪያዎች',
        'dropdown-luxury-hotels': 'የቅንጦት ሆቴሎች',
        'dropdown-boutique': 'ቡቲክ መኖሪያዎች',
        'dropdown-budget': 'ርካሽ ሆስቴሎች',
        'dropdown-guesthouses': 'ባህላዊ እንግዳ ቤቶች',
        'dropdown-transportation': 'መጓጓዣ',
        'dropdown-flights': 'የበረራ ቦታ ማስያዝ',
        'dropdown-cars': 'የመኪና ኪራይ',
        'dropdown-bus': 'የአውቶቡስ ጉዞዎች',
        'dropdown-transfers': 'የግል ማስተላለፊያዎች',
        'dropdown-services': 'አገልግሎቶች',
        'dropdown-guides': 'የጉዞ መመሪያዎች',
        'dropdown-insurance': 'የጉዞ ኢንሹራንስ',
        'dropdown-visa': 'የቪዛ እርዳታ',
        'dropdown-map': 'በይነተገናኝ ካርታ',
        'dropdown-company': 'ኩባንያ',
        'dropdown-about-travel': 'ስለ ጉዞ 365',
        'dropdown-mission': 'የእኛ ተልእኮ',
        'dropdown-team': 'የእኛ ቡድን',
        'dropdown-sustainability': 'ዘላቂነት',
        'dropdown-support': 'ድጋፍ',
        'dropdown-contact': 'ያግኙን',
        'dropdown-customer': 'የደንበኛ አገልግሎት',
        'dropdown-tips': 'የጉዞ ምክሮች',
        'dropdown-faq': 'ተደጋጋሚ ጥያቄዎች',
        'hero-btn-book': 'አሁን ይመዝግቡ',
        'hero-btn-gallery': 'ጋለሪ ይመልከቱ',
        // Booking page translations
        'page-title-booking': 'ጉዞ 365 ቀናት - ተለዋዋጭ ቦታ ማስያዝ',
        'tab-destination': 'መዳረሻ',
        'tab-hotel': 'ሆቴል',
        'tab-transport': 'መጓጓዣ',
        'tab-guide': 'የጉዞ መመሪያ',
        'tab-payment': 'ክፍያ',
        'tab-review': 'ግምገማ',
        'choose-destination': 'መዳረሻ ይምረጡ',
        'search-destination': 'መዳረሻ ይፈልጉ...',
        'dest-lalibela': 'ላሊበላ',
        'dest-harar': 'ሐረር',
        'dest-fasiledes': 'ፋሲለደስ',
        'dest-axum': 'አክሱም',
        'hotel-title': 'ሆቴል',
        'check-in': 'መግቢያ',
        'check-out': 'መውጫ',
        'guests': 'እንግዶች',
        'hotel-hilton': 'ሂልተን አዲስ',
        'hotel-haile': 'ሃይሌ ሪዞርት',
        'transport-title': 'መጓጓዣ',
        'transport-type': 'አይነት',
        'transport-flight': 'በረራ ($200)',
        'transport-car': 'የመኪና ኪራይ ($70)',
        'transport-bus': 'አውቶቡስ ($20)',
        'travel-date': 'የጉዞ ቀን',
        'guide-title': 'የጉዞ መመሪያ',
        'guide-abebe': 'አበበ',
        'guide-selam': 'ሰላም',
        'payment-title': 'ክፍያ',
        'full-name': 'ሙሉ ስም',
        'email': 'ኢሜይል',
        'payment-method': 'ዘዴ',
        'select-option': 'ይምረጡ...',
        'credit-card': 'ክሬዲት ካርድ',
        'paypal': 'ፔይፓል',
        'telebirr': 'ቴሌብር',
        'confirm-booking': 'ቦታ ማስያዝን ያረጋግጡ',
        'review-title': 'ግምገማ',
        'booking-summary': 'የእርስዎ ቦታ ማስያዝ ማጠቃለያ',
        'summary-destination': 'መዳረሻ:',
        'summary-hotel': 'ሆቴል:',
        'summary-dates': 'ቀናት:',
        'summary-guests': 'እንግዶች:',
        'summary-transport': 'መጓጓዣ:',
        'summary-guide': 'መመሪያ:',
        'summary-payment': 'ክፍያ:',
        'total': 'ጠቅላላ:',
        // Destinations page translations
        'page-title-destinations': 'ጉዞ 365 ቀናት - የኢትዮጵያ መዳረሻዎች',
        'search-destinations': 'መዳረሻዎችን ይፈልጉ...',
        'category-all': 'ሁሉም',
        'category-north': 'ሰሜን ኢትዮጵያ',
        'category-south': 'ደቡብ ኢትዮጵያ',
        'category-west': 'ምዕራብ ኢትዮጵያ',
        'category-east': 'ምስራቅ ኢትዮጵያ',
        'category-unesco': 'የዩኔስኮ ቅርስ',
        'dest-lalibela-title': 'ላሊበላ',
        'dest-lalibela-description': 'በድንጋይ የተቆረጡ አብያተ ክርስቲያናት፣ የዩኔስኮ የዓለም ቅርስ ቦታ።',
        'dest-aksum-title': 'አክሱም',
        'dest-aksum-description': 'ጥንታዊ ሐውልቶች እና የአፈታሪክ የኪዳን ሳጥን።',
        'dest-gondar-title': 'ጎንደር',
        'dest-gondar-description': 'የአፍሪካ ካሜሎት ቤተ መንግስቶች እና ንጉሳዊ ቅርስ።',
        'dest-harar-title': 'ሐረር',
        'dest-harar-description': 'የጅብ መመገቢያ ወጎች እና ባለቀለም ገበያዎች ያለው የተከበበ ከተማ።',
        'dest-omo-title': 'የኦሞ ሸለቆ',
        'dest-omo-description': 'የተለያዩ ጎሳዎች እና ወጎች ባህላዊ ሞዛይክ።',
        'dest-bluenile-title': 'የአባይ ፏፏቴ',
        'dest-bluenile-description': 'በአካባቢው "ጥስ እሳት" በመባል የሚታወቀው የኢትዮጵያ ጭስ ውሃ።',
        // About page translations
        'page-title-about': 'ጉዞ 365 ቀናት - ስለ እኛ',
        'about-title': '🌍 ስለ እኛ',
        'about-intro': 'በጉዞ 365 ቀናት፣ ጉዞዎን ለስላሳ፣ ደህንነቱ የተጠበቀ እና አስደሳች ለማድረግ የተነደፈ ሙሉ የጉዞ አስተዳደር ስርዓት እናቀርባለን። እኛ የምናቀርባቸው እነዚህ ናቸው:',
        'feature-booking': '1. የቱሪስት ቦታ ማስያዝ (ሆቴሎች፣ ጉዞዎች፣ መጓጓዣ)',
        'feature-guide': '2. የጉዞ መመሪያ መረጃ እና ምደባዎች',
        'feature-destinations': '3. የመዳረሻ ድምቀቶች እና መረጃ',
        'feature-reviews': '4. ግምገማዎች እና ደረጃዎች',
        'feature-itinerary': '5. የጉዞ መርሃ ግብር አቅዳች',
        'feature-profile': '6. የተጠቃሚ መገለጫ እና ምርጫዎች',
        'feature-map': '7. የእውነተኛ ጊዜ ካርታ እና አሰሳ',
        'feature-multilingual': '8. ባለብዙ ቋንቋ ድጋፍ',
        'feature-emergency': '9. የአደጋ ጊዜ ግንኙነት / የእርዳታ ዴስክ',
        'feature-payment': '10. የመስመር ላይ ክፍያ ውህደት',
        // Map page translations
        'page-title-map': 'ጉዞ 365 ቀናት - ካርታ',
        'map-title': 'ኢትዮጵያን ያስሱ',
        'map-subtitle': 'ካርታውን እንዴት መመልከት እንደሚፈልጉ ይምረጡ:',
        'map-google': 'ጉግል ካርታ',
        'map-static': 'ቋሚ ካርታ',
        // Login page translations
        'page-title-login': 'ግባ / መለያ ይፍጠሩ | ጉዞ 365 ቀናት',
        'login-tab': 'ግባ',
        'signup-tab': 'መለያ ይፍጠሩ',
        'login-title': 'ግባ',
        'signup-title': 'መለያ ይፍጠሩ',
        'email-label': 'ኢሜይል',
        'password-label': 'የይለፍ ቃል',
        'fullname-label': 'ሙሉ ስም',
        'confirm-password-label': 'የይለፍ ቃል ያረጋግጡ',
        'login-button': 'ግባ',
        'signup-button': 'መለያ ይፍጠሩ',
        'email-placeholder': 'ኢሜይልዎን ያስገቡ',
        'password-placeholder': 'የይለፍ ቃልዎን ያስገቡ',
        'fullname-placeholder': 'ሙሉ ስምዎን ያስገቡ',
        'password-min-placeholder': 'የይለፍ ቃል (ቢያንስ 6 ቁምፊዎች)',
        'confirm-password-placeholder': 'የይለፍ ቃልዎን ያረጋግጡ',
        // Accessibility translations
        'accessibility-title': 'የተደራሽነት አማራጮች',
        'colorblind-options': 'የቀለም ዕውር አማራጮች',
        'normal-vision': 'መደበኛ እይታ',
        'protanopia': 'ፕሮታኖፒያ (ቀይ-ዕውር)',
        'deuteranopia': 'ዲዩተራኖፒያ (አረንጓዴ-ዕውር)',
        'tritanopia': 'ትሪታኖፒያ (ሰማያዊ-ዕውር)',
        'high-contrast': 'ከፍተኛ ንፅፅር',
        'monochrome': 'ነጠላ ቀለም',
        'text-options': 'የጽሑፍ አማራጮች',
        'increase-font': 'የፊደል መጠን ይጨምሩ',
        'decrease-font': 'የፊደል መጠን ይቀንሱ',
        'reset-font': 'የፊደል መጠን ዳግም ያስጀምሩ',
        'other-options': 'ሌሎች አማራጮች',
        'toggle-animations': 'እንቅስቃሴዎችን ይቀንሱ',
        'toggle-focus': 'የተሻሻለ ትኩረት'
      },
      ar: {
        'nav-language': 'اللغة',
        'nav-home': 'الرئيسية',
        'nav-explore': 'استكشف إثيوبيا',
        'nav-things': 'أشياء للقيام بها',
        'nav-plan': 'خطط واحجز',
        'nav-about': 'حول',
        'nav-login': 'تسجيل الدخول',
        'nav-accessibility': 'إمكانية الوصول',
        'site-title': 'السفر 365 يوم',
        'hero-title-1': 'اكتشف إثيوبيا',
        'hero-subtitle-1': 'اختبر أرض التاريخ والثقافة والمناظر الطبيعية الخلابة',
        'hero-title-2': 'المغامرة في انتظارك',
        'hero-subtitle-2': 'استكشف الجبال والبحيرات والمواقع القديمة على مدار السنة',
        'hero-title-3': 'السفر 365 يوم',
        'hero-subtitle-3': 'رحلتك تبدأ هنا. ابدأ مغامرتك اليوم!',
        'hero-btn-plan': 'خطط لرحلتك',
        'hero-btn-explore': 'استكشف الوجهات',
        'hero-btn-start': 'ابدأ',
        'hero-btn-map': 'عرض الخريطة',
        'section-why-title': 'لماذا اكتشاف إثيوبيا؟',
        'section-why-subtitle': 'إثيوبيا أرض المناظر الطبيعية الخلابة والتقاليد الغنية والتاريخ القديم.',
        'feature-history-title': 'تاريخ غني وتراث قديم',
        'feature-history-desc': 'اكتشف الحضارات القديمة ومواقع التراث العالمي لليونسكو',
        'feature-landscapes-title': 'مناظر طبيعية خلابة',
        'feature-landscapes-desc': 'من المرتفعات إلى الصحاري، اختبر النظم البيئية المتنوعة',
        'feature-culture-title': 'ثقافة وتقاليد فريدة',
        'feature-culture-desc': 'التقِ بمجموعات عرقية متنوعة بعادات رائعة',
        'feature-spiritual-title': 'أهمية روحية ودينية',
        'feature-spiritual-desc': 'زر الكنائس القديمة والمواقع المقدسة',
        'feature-coffee-title': 'مسقط رأس القهوة',
        'feature-coffee-desc': 'اختبر احتفالات القهوة الأصيلة والمزارع',
        'feature-cuisine-title': 'مأكولات لذيذة',
        'feature-cuisine-desc': 'تذوق النكهات الفريدة والأطباق التقليدية',
        'feature-wildlife-title': 'الحياة البرية والمغامرة',
        'feature-wildlife-desc': 'واجه الأنواع المتوطنة والمغامرات المثيرة',
        'feature-hospitality-title': 'ضيافة دافئة ومدن نابضة بالحياة',
        'feature-hospitality-desc': 'اختبر الضيافة الإثيوبية الأسطورية',
        'destinations-title': 'أهم الوجهات في إثيوبيا',
        'destinations-subtitle': 'اكتشف الوجهات الأكثر شهرة التي تجعل إثيوبيا فريدة',
        'dest-aksum-title': 'أكسوم',
        'dest-aksum-desc': 'موطن المسلات القديمة وتابوت العهد الأسطوري',
        'dest-gondar-title': 'جوندار',
        'dest-gondar-desc': 'تُعرف باسم "كاميلوت أفريقيا"، مع القلاع والتراث الملكي',
        'dest-lalibela-title': 'لاليبيلا',
        'dest-lalibela-desc': 'مشهورة بكنائسها المنحوتة في الصخر، موقع تراث عالمي لليونسكو',
        'dest-harar-title': 'هرار',
        'dest-harar-desc': 'المدينة المسورة بالأسواق الملونة وتقاليد إطعام الضباع',
        'btn-book-now': 'احجز الآن',
        'btn-learn-more': 'تعلم المزيد',
        'btn-explore-all': 'استكشف جميع الوجهات',
        'duration-1-2-days': '1-2 أيام',
        'duration-2-3-days': '2-3 أيام',
        'footer-description': 'اكتشف جمال إثيوبيا معنا. مغامرتك تبدأ هنا.',
        'footer-quick-links': 'روابط سريعة',
        'footer-destinations': 'الوجهات',
        'footer-booking': 'الحجز',
        'footer-contact-info': 'معلومات الاتصال',
        'footer-location': 'أديس أبابا، إثيوبيا',
        'footer-follow-us': 'تابعنا',
        'footer-copyright': '© 2025 السفر 365 يوم. جميع الحقوق محفوظة.',
        'footer-privacy': 'سياسة الخصوصية',
        'footer-terms': 'شروط الخدمة',
        'footer-cookies': 'سياسة ملفات تعريف الارتباط',
        // Dropdown menu translations
        'dropdown-historical': 'المواقع التاريخية',
        'dropdown-lalibela': 'كنائس لاليبيلا',
        'dropdown-aksum': 'مسلات أكسوم',
        'dropdown-gondar': 'قلاع جوندار',
        'dropdown-harar': 'مدينة هرار القديمة',
        'dropdown-natural': 'العجائب الطبيعية',
        'dropdown-simien': 'جبال سيمين',
        'dropdown-danakil': 'منخفض دناكيل',
        'dropdown-bluenile': 'شلالات النيل الأزرق',
        'dropdown-omo': 'وادي أومو',
        'dropdown-cultural': 'التجارب الثقافية',
        'dropdown-coffee': 'احتفالات القهوة',
        'dropdown-markets': 'الأسواق التقليدية',
        'dropdown-festivals': 'المهرجانات المحلية',
        'dropdown-tribes': 'المجتمعات القبلية',
        'dropdown-adventures': 'المغامرات',
        'dropdown-trekking': 'المشي والتسلق',
        'dropdown-safari': 'رحلات السفاري',
        'dropdown-climbing': 'تسلق الصخور',
        'dropdown-photography': 'جولات التصوير',
        'dropdown-cultural-tours': 'الجولات الثقافية',
        'dropdown-historical-tours': 'الجولات التاريخية',
        'dropdown-pilgrimages': 'الحج الديني',
        'dropdown-immersion': 'الانغماس الثقافي',
        'dropdown-food-tours': 'جولات الطعام والشراب',
        'dropdown-relaxation': 'الاسترخاء',
        'dropdown-spa': 'السبا والعافية',
        'dropdown-lakes': 'خلوات البحيرة',
        'dropdown-springs': 'الينابيع الساخنة',
        'dropdown-lodges': 'النزل الفاخرة',
        'dropdown-accommodations': 'أماكن الإقامة',
        'dropdown-luxury-hotels': 'الفنادق الفاخرة',
        'dropdown-boutique': 'النزل البوتيك',
        'dropdown-budget': 'النزل الاقتصادية',
        'dropdown-guesthouses': 'بيوت الضيافة التقليدية',
        'dropdown-transportation': 'النقل',
        'dropdown-flights': 'حجوزات الطيران',
        'dropdown-cars': 'تأجير السيارات',
        'dropdown-bus': 'جولات الحافلات',
        'dropdown-transfers': 'النقل الخاص',
        'dropdown-services': 'الخدمات',
        'dropdown-guides': 'مرشدي الجولات',
        'dropdown-insurance': 'تأمين السفر',
        'dropdown-visa': 'مساعدة التأشيرة',
        'dropdown-map': 'خريطة تفاعلية',
        'dropdown-company': 'الشركة',
        'dropdown-about-travel': 'حول السفر 365',
        'dropdown-mission': 'مهمتنا',
        'dropdown-team': 'فريقنا',
        'dropdown-sustainability': 'الاستدامة',
        'dropdown-support': 'الدعم',
        'dropdown-contact': 'اتصل بنا',
        'dropdown-customer': 'خدمة العملاء',
        'dropdown-tips': 'نصائح السفر',
        'dropdown-faq': 'الأسئلة الشائعة',
        'hero-btn-book': 'احجز الآن',
        'hero-btn-gallery': 'عرض المعرض',
        // Booking page translations
        'page-title-booking': 'السفر 365 يوم - حجز مرن',
        'tab-destination': 'الوجهة',
        'tab-hotel': 'الفندق',
        'tab-transport': 'النقل',
        'tab-guide': 'مرشد سياحي',
        'tab-payment': 'الدفع',
        'tab-review': 'المراجعة',
        'choose-destination': 'اختر الوجهة',
        'search-destination': 'البحث عن وجهة...',
        'dest-lalibela': 'لاليبيلا',
        'dest-harar': 'هرار',
        'dest-fasiledes': 'فاسيليدس',
        'dest-axum': 'أكسوم',
        'hotel-title': 'الفندق',
        'check-in': 'تسجيل الوصول',
        'check-out': 'تسجيل المغادرة',
        'guests': 'الضيوف',
        'hotel-hilton': 'هيلتون أديس',
        'hotel-haile': 'منتجع هايلي',
        'transport-title': 'النقل',
        'transport-type': 'النوع',
        'transport-flight': 'الطيران ($200)',
        'transport-car': 'تأجير السيارات ($70)',
        'transport-bus': 'الحافلة ($20)',
        'travel-date': 'تاريخ السفر',
        'guide-title': 'مرشد سياحي',
        'guide-abebe': 'أبيبي',
        'guide-selam': 'سلام',
        'payment-title': 'الدفع',
        'full-name': 'الاسم الكامل',
        'email': 'البريد الإلكتروني',
        'payment-method': 'الطريقة',
        'select-option': 'اختر...',
        'credit-card': 'بطاقة ائتمان',
        'paypal': 'باي بال',
        'telebirr': 'تيليبير',
        'confirm-booking': 'تأكيد الحجز',
        'review-title': 'المراجعة',
        'booking-summary': 'ملخص حجزك',
        'summary-destination': 'الوجهة:',
        'summary-hotel': 'الفندق:',
        'summary-dates': 'التواريخ:',
        'summary-guests': 'الضيوف:',
        'summary-transport': 'النقل:',
        'summary-guide': 'المرشد:',
        'summary-payment': 'الدفع:',
        'total': 'المجموع:',
        // Destinations page translations
        'page-title-destinations': 'السفر 365 يوم - وجهات إثيوبيا',
        'search-destinations': 'البحث عن وجهات...',
        'category-all': 'الكل',
        'category-north': 'شمال إثيوبيا',
        'category-south': 'جنوب إثيوبيا',
        'category-west': 'غرب إثيوبيا',
        'category-east': 'شرق إثيوبيا',
        'category-unesco': 'تراث اليونسكو',
        'dest-lalibela-title': 'لاليبيلا',
        'dest-lalibela-description': 'مشهورة بكنائسها المنحوتة في الصخر، موقع تراث عالمي لليونسكو.',
        'dest-aksum-title': 'أكسوم',
        'dest-aksum-description': 'المسلات القديمة وتابوت العهد الأسطوري.',
        'dest-gondar-title': 'جوندار',
        'dest-gondar-description': 'كاميلوت أفريقيا مع القلاع والتراث الملكي.',
        'dest-harar-title': 'هرار',
        'dest-harar-description': 'المدينة المسورة بتقاليد إطعام الضباع والأسواق الملونة.',
        'dest-omo-title': 'وادي أومو',
        'dest-omo-description': 'فسيفساء ثقافية من القبائل والتقاليد المتنوعة.',
        'dest-bluenile-title': 'شلالات النيل الأزرق',
        'dest-bluenile-description': 'تُعرف محلياً باسم "تيس إيسات"، المياه المدخنة لإثيوبيا.',
        // Map page translations
        'page-title-map': 'السفر 365 يوم - الخريطة',
        'map-title': 'استكشف إثيوبيا',
        'map-subtitle': 'اختر كيف تريد عرض الخريطة:',
        'map-google': 'خريطة جوجل',
        'map-static': 'خريطة ثابتة',
        // Login page translations
        'page-title-login': 'تسجيل الدخول / إنشاء حساب | السفر 365 يوم',
        'login-tab': 'تسجيل الدخول',
        'signup-tab': 'إنشاء حساب',
        'login-title': 'تسجيل الدخول',
        'signup-title': 'إنشاء حساب',
        'email-label': 'البريد الإلكتروني',
        'password-label': 'كلمة المرور',
        'fullname-label': 'الاسم الكامل',
        'confirm-password-label': 'تأكيد كلمة المرور',
        'login-button': 'تسجيل الدخول',
        'signup-button': 'إنشاء حساب',
        'email-placeholder': 'أدخل بريدك الإلكتروني',
        'password-placeholder': 'أدخل كلمة المرور',
        'fullname-placeholder': 'أدخل اسمك الكامل',
        'password-min-placeholder': 'كلمة المرور (6 أحرف على الأقل)',
        'confirm-password-placeholder': 'أكد كلمة المرور',
        // Accessibility translations
        'accessibility-title': 'خيارات إمكانية الوصول',
        'colorblind-options': 'خيارات عمى الألوان',
        'normal-vision': 'الرؤية العادية',
        'protanopia': 'البروتانوبيا (عمى الأحمر)',
        'deuteranopia': 'الديوترانوبيا (عمى الأخضر)',
        'tritanopia': 'التريتانوبيا (عمى الأزرق)',
        'high-contrast': 'تباين عالي',
        'monochrome': 'أحادي اللون',
        'text-options': 'خيارات النص',
        'increase-font': 'زيادة حجم الخط',
        'decrease-font': 'تقليل حجم الخط',
        'reset-font': 'إعادة تعيين حجم الخط',
        'other-options': 'خيارات أخرى',
        'toggle-animations': 'تقليل الحركات',
        'toggle-focus': 'تركيز محسن'
      },
      es: {
        'nav-language': 'Idioma',
        'nav-home': 'Inicio',
        'nav-explore': 'Explorar Etiopía',
        'nav-things': 'Qué hacer',
        'nav-plan': 'Planificar y reservar',
        'nav-about': 'Acerca de',
        'nav-login': 'Iniciar sesión',
        'nav-accessibility': 'Accesibilidad',
        'site-title': 'Viajes 365 Días',
        'hero-title-1': 'Descubrir Etiopía',
        'hero-subtitle-1': 'Experimenta la tierra de historia, cultura y paisajes impresionantes',
        'hero-title-2': 'La Aventura Te Espera',
        'hero-subtitle-2': 'Explora montañas, lagos y sitios antiguos durante todo el año',
        'hero-title-3': 'Viajes 365 Días',
        'hero-subtitle-3': 'Tu viaje comienza aquí. ¡Comienza tu aventura hoy!',
        'hero-btn-plan': 'Planifica tu viaje',
        'hero-btn-explore': 'Explorar destinos',
        'hero-btn-start': 'Comenzar',
        'hero-btn-map': 'Ver mapa',
        'section-why-title': '¿Por qué descubrir Etiopía?',
        'section-why-subtitle': 'Etiopía es una tierra de paisajes impresionantes, ricas tradiciones e historia antigua.',
        'feature-history-title': 'Rica Historia y Patrimonio Antiguo',
        'feature-history-desc': 'Descubre civilizaciones antiguas y sitios del Patrimonio Mundial de la UNESCO',
        'feature-landscapes-title': 'Paisajes Naturales Impresionantes',
        'feature-landscapes-desc': 'Desde tierras altas hasta desiertos, experimenta ecosistemas diversos',
        'feature-culture-title': 'Cultura y Tradiciones Únicas',
        'feature-culture-desc': 'Conoce grupos étnicos diversos con costumbres fascinantes',
        'feature-spiritual-title': 'Significado Espiritual y Religioso',
        'feature-spiritual-desc': 'Visita iglesias antiguas y sitios sagrados',
        'feature-coffee-title': 'Cuna del Café',
        'feature-coffee-desc': 'Experimenta ceremonias auténticas del café y plantaciones',
        'feature-cuisine-title': 'Cocina Deliciosa',
        'feature-cuisine-desc': 'Prueba sabores únicos y platos tradicionales',
        'feature-wildlife-title': 'Vida Silvestre y Aventura',
        'feature-wildlife-desc': 'Encuentra especies endémicas y aventuras emocionantes',
        'feature-hospitality-title': 'Hospitalidad Cálida y Ciudades Vibrantes',
        'feature-hospitality-desc': 'Experimenta la legendaria hospitalidad etíope',
        'destinations-title': 'Principales Destinos en Etiopía',
        'destinations-subtitle': 'Descubre los destinos más icónicos que hacen única a Etiopía',
        'dest-aksum-title': 'Aksum',
        'dest-aksum-desc': 'Hogar de los obeliscos antiguos y el legendario Arca de la Alianza',
        'dest-gondar-title': 'Gondar',
        'dest-gondar-desc': 'Conocida como el "Camelot de África", con castillos y patrimonio real',
        'dest-lalibela-title': 'Lalibela',
        'dest-lalibela-desc': 'Famosa por sus iglesias talladas en roca, Sitio del Patrimonio Mundial de la UNESCO',
        'dest-harar-title': 'Harar',
        'dest-harar-desc': 'La ciudad amurallada con mercados coloridos y tradiciones de alimentar hienas',
        'btn-book-now': 'Reservar ahora',
        'btn-learn-more': 'Saber más',
        'btn-explore-all': 'Explorar todos los destinos',
        'duration-1-2-days': '1-2 días',
        'duration-2-3-days': '2-3 días',
        'footer-description': 'Descubre la belleza de Etiopía con nosotros. Tu aventura comienza aquí.',
        'footer-quick-links': 'Enlaces Rápidos',
        'footer-destinations': 'Destinos',
        'footer-booking': 'Reservas',
        'footer-contact-info': 'Información de Contacto',
        'footer-location': 'Addis Abeba, Etiopía',
        'footer-follow-us': 'Síguenos',
        'footer-copyright': '© 2025 Viajes 365 Días. Todos los derechos reservados.',
        'footer-privacy': 'Política de Privacidad',
        'footer-terms': 'Términos de Servicio',
        'footer-cookies': 'Política de Cookies',
        // Dropdown menu translations
        'dropdown-historical': 'Sitios Históricos',
        'dropdown-lalibela': 'Iglesias de Lalibela',
        'dropdown-aksum': 'Obeliscos de Aksum',
        'dropdown-gondar': 'Castillos de Gondar',
        'dropdown-harar': 'Ciudad Antigua de Harar',
        'dropdown-natural': 'Maravillas Naturales',
        'dropdown-simien': 'Montañas Simien',
        'dropdown-danakil': 'Depresión de Danakil',
        'dropdown-bluenile': 'Cataratas del Nilo Azul',
        'dropdown-omo': 'Valle de Omo',
        'dropdown-cultural': 'Experiencias Culturales',
        'dropdown-coffee': 'Ceremonias del Café',
        'dropdown-markets': 'Mercados Tradicionales',
        'dropdown-festivals': 'Festivales Locales',
        'dropdown-tribes': 'Comunidades Tribales',
        'dropdown-adventures': 'Aventuras',
        'dropdown-trekking': 'Senderismo y Trekking',
        'dropdown-safari': 'Safaris de Vida Silvestre',
        'dropdown-climbing': 'Escalada en Roca',
        'dropdown-photography': 'Tours de Fotografía',
        'dropdown-cultural-tours': 'Tours Culturales',
        'dropdown-historical-tours': 'Tours Históricos',
        'dropdown-pilgrimages': 'Peregrinaciones Religiosas',
        'dropdown-immersion': 'Inmersión Cultural',
        'dropdown-food-tours': 'Tours de Comida y Bebida',
        'dropdown-relaxation': 'Relajación',
        'dropdown-spa': 'Spa y Bienestar',
        'dropdown-lakes': 'Retiros de Lago',
        'dropdown-springs': 'Aguas Termales',
        'dropdown-lodges': 'Lodges de Lujo',
        'dropdown-accommodations': 'Alojamientos',
        'dropdown-luxury-hotels': 'Hoteles de Lujo',
        'dropdown-boutique': 'Lodges Boutique',
        'dropdown-budget': 'Hostales Económicos',
        'dropdown-guesthouses': 'Casas de Huéspedes Tradicionales',
        'dropdown-transportation': 'Transporte',
        'dropdown-flights': 'Reservas de Vuelos',
        'dropdown-cars': 'Alquiler de Coches',
        'dropdown-bus': 'Tours en Autobús',
        'dropdown-transfers': 'Traslados Privados',
        'dropdown-services': 'Servicios',
        'dropdown-guides': 'Guías Turísticos',
        'dropdown-insurance': 'Seguro de Viaje',
        'dropdown-visa': 'Asistencia de Visa',
        'dropdown-map': 'Mapa Interactivo',
        'dropdown-company': 'Empresa',
        'dropdown-about-travel': 'Acerca de Viajes 365',
        'dropdown-mission': 'Nuestra Misión',
        'dropdown-team': 'Nuestro Equipo',
        'dropdown-sustainability': 'Sostenibilidad',
        'dropdown-support': 'Soporte',
        'dropdown-contact': 'Contáctanos',
        'dropdown-customer': 'Servicio al Cliente',
        'dropdown-tips': 'Consejos de Viaje',
        'dropdown-faq': 'Preguntas Frecuentes',
        'hero-btn-book': 'Reservar Ahora',
        'hero-btn-gallery': 'Ver Galería',
        // Booking page translations
        'page-title-booking': 'Viajes 365 Días - Reserva Flexible',
        'tab-destination': 'Destino',
        'tab-hotel': 'Hotel',
        'tab-transport': 'Transporte',
        'tab-guide': 'Guía Turístico',
        'tab-payment': 'Pago',
        'tab-review': 'Revisión',
        'choose-destination': 'Elegir Destino',
        'search-destination': 'Buscar destino...',
        'dest-lalibela': 'Lalibela',
        'dest-harar': 'Harar',
        'dest-fasiledes': 'Fasiledes',
        'dest-axum': 'Aksum',
        'hotel-title': 'Hotel',
        'check-in': 'Entrada',
        'check-out': 'Salida',
        'guests': 'Huéspedes',
        'hotel-hilton': 'Hilton Addis',
        'hotel-haile': 'Haile Resort',
        'transport-title': 'Transporte',
        'transport-type': 'Tipo',
        'transport-flight': 'Vuelo ($200)',
        'transport-car': 'Alquiler de Coche ($70)',
        'transport-bus': 'Autobús ($20)',
        'travel-date': 'Fecha de Viaje',
        'guide-title': 'Guía Turístico',
        'guide-abebe': 'Abebe',
        'guide-selam': 'Selam',
        'payment-title': 'Pago',
        'full-name': 'Nombre Completo',
        'email': 'Correo Electrónico',
        'payment-method': 'Método',
        'select-option': 'Seleccionar...',
        'credit-card': 'Tarjeta de Crédito',
        'paypal': 'PayPal',
        'telebirr': 'Telebirr',
        'confirm-booking': 'Confirmar Reserva',
        'review-title': 'Revisión',
        'booking-summary': 'Resumen de tu Reserva',
        'summary-destination': 'Destino:',
        'summary-hotel': 'Hotel:',
        'summary-dates': 'Fechas:',
        'summary-guests': 'Huéspedes:',
        'summary-transport': 'Transporte:',
        'summary-guide': 'Guía:',
        'summary-payment': 'Pago:',
        'total': 'Total:',
        // Destinations page translations
        'page-title-destinations': 'Viajes 365 Días - Destinos de Etiopía',
        'search-destinations': 'Buscar destinos...',
        'category-all': 'Todos',
        'category-north': 'Norte de Etiopía',
        'category-south': 'Sur de Etiopía',
        'category-west': 'Oeste de Etiopía',
        'category-east': 'Este de Etiopía',
        'category-unesco': 'Patrimonio UNESCO',
        'dest-lalibela-title': 'Lalibela',
        'dest-lalibela-description': 'Famosa por sus iglesias talladas en roca, Sitio del Patrimonio Mundial de la UNESCO.',
        'dest-aksum-title': 'Aksum',
        'dest-aksum-description': 'Obeliscos antiguos y el legendario Arca de la Alianza.',
        'dest-gondar-title': 'Gondar',
        'dest-gondar-description': 'El Camelot de África con castillos y patrimonio real.',
        'dest-harar-title': 'Harar',
        'dest-harar-description': 'La ciudad amurallada con tradiciones de alimentar hienas y mercados coloridos.',
        'dest-omo-title': 'Valle de Omo',
        'dest-omo-description': 'Un mosaico cultural de tribus y tradiciones diversas.',
        'dest-bluenile-title': 'Cataratas del Nilo Azul',
        'dest-bluenile-description': 'Conocidas localmente como "Tis Issat", el agua humeante de Etiopía.',
        // Map page translations
        'page-title-map': 'Viajes 365 Días - Mapa',
        'map-title': 'Explorar Etiopía',
        'map-subtitle': 'Selecciona cómo quieres ver el mapa:',
        'map-google': 'Mapa de Google',
        'map-static': 'Mapa Estático',
        // Login page translations
        'page-title-login': 'Iniciar Sesión / Registrarse | Viajes 365 Días',
        'login-tab': 'Iniciar Sesión',
        'signup-tab': 'Registrarse',
        'login-title': 'Iniciar Sesión',
        'signup-title': 'Crear Cuenta',
        'email-label': 'Correo Electrónico',
        'password-label': 'Contraseña',
        'fullname-label': 'Nombre Completo',
        'confirm-password-label': 'Confirmar Contraseña',
        'login-button': 'Iniciar Sesión',
        'signup-button': 'Registrarse',
        'email-placeholder': 'Ingresa tu correo electrónico',
        'password-placeholder': 'Ingresa tu contraseña',
        'fullname-placeholder': 'Ingresa tu nombre completo',
        'password-min-placeholder': 'Contraseña (mín 6 caracteres)',
        'confirm-password-placeholder': 'Confirma tu contraseña',
        // Accessibility translations
        'accessibility-title': 'Opciones de Accesibilidad',
        'colorblind-options': 'Opciones para Daltonismo',
        'normal-vision': 'Visión Normal',
        'protanopia': 'Protanopia (Ciego al Rojo)',
        'deuteranopia': 'Deuteranopia (Ciego al Verde)',
        'tritanopia': 'Tritanopia (Ciego al Azul)',
        'high-contrast': 'Alto Contraste',
        'monochrome': 'Monocromo',
        'text-options': 'Opciones de Texto',
        'increase-font': 'Aumentar Tamaño de Fuente',
        'decrease-font': 'Disminuir Tamaño de Fuente',
        'reset-font': 'Restablecer Tamaño de Fuente',
        'other-options': 'Otras Opciones',
        'toggle-animations': 'Reducir Animaciones',
        'toggle-focus': 'Enfoque Mejorado'
      },
      fr: {
        'nav-language': 'Langue',
        'nav-home': 'Accueil',
        'nav-explore': 'Explorer l\'Éthiopie',
        'nav-things': 'Activités',
        'nav-plan': 'Planifier et réserver',
        'nav-about': 'À propos',
        'nav-login': 'Connexion',
        'nav-accessibility': 'Accessibilité',
        'site-title': 'Voyage 365 Jours',
        'hero-title-1': 'Découvrir l\'Éthiopie',
        'hero-subtitle-1': 'Découvrez la terre d\'histoire, de culture et de paysages à couper le souffle',
        'hero-title-2': 'L\'Aventure Vous Attend',
        'hero-subtitle-2': 'Explorez les montagnes, les lacs et les sites anciens toute l\'année',
        'hero-title-3': 'Voyage 365 Jours',
        'hero-subtitle-3': 'Votre voyage commence ici. Commencez votre aventure aujourd\'hui!',
        'hero-btn-plan': 'Planifiez votre voyage',
        'hero-btn-explore': 'Explorer les destinations',
        'hero-btn-start': 'Commencer',
        'hero-btn-map': 'Voir la carte',
        'hero-btn-book': 'Réserver maintenant',
        'hero-btn-gallery': 'Voir la galerie',
        'section-why-title': 'Pourquoi découvrir l\'Éthiopie?',
        'section-why-subtitle': 'L\'Éthiopie est une terre de paysages à couper le souffle, de riches traditions et d\'histoire ancienne.',
        'feature-history-title': 'Histoire Riche et Patrimoine Ancien',
        'feature-history-desc': 'Découvrez les civilisations anciennes et les sites du patrimoine mondial de l\'UNESCO',
        'feature-landscapes-title': 'Paysages Naturels Époustouflants',
        'feature-landscapes-desc': 'Des hauts plateaux aux déserts, découvrez des écosystèmes diversifiés',
        'feature-culture-title': 'Culture et Traditions Uniques',
        'feature-culture-desc': 'Rencontrez des groupes ethniques divers aux coutumes fascinantes',
        'feature-spiritual-title': 'Signification Spirituelle et Religieuse',
        'feature-spiritual-desc': 'Visitez des églises anciennes et des sites sacrés',
        'feature-coffee-title': 'Berceau du Café',
        'feature-coffee-desc': 'Découvrez les cérémonies authentiques du café et les plantations',
        'feature-cuisine-title': 'Cuisine Délicieuse',
        'feature-cuisine-desc': 'Goûtez des saveurs uniques et des plats traditionnels',
        'feature-wildlife-title': 'Faune et Aventure',
        'feature-wildlife-desc': 'Rencontrez des espèces endémiques et des aventures palpitantes',
        'feature-hospitality-title': 'Hospitalité Chaleureuse et Villes Vibrantes',
        'feature-hospitality-desc': 'Découvrez la légendaire hospitalité éthiopienne',
        'destinations-title': 'Principales Destinations en Éthiopie',
        'destinations-subtitle': 'Découvrez les destinations les plus emblématiques qui rendent l\'Éthiopie unique',
        'dest-aksum-title': 'Aksum',
        'dest-aksum-desc': 'Foyer des obélisques anciens et de la légendaire Arche d\'Alliance',
        'dest-gondar-title': 'Gondar',
        'dest-gondar-desc': 'Connue comme le "Camelot de l\'Afrique", avec des châteaux et un patrimoine royal',
        'dest-lalibela-title': 'Lalibela',
        'dest-lalibela-desc': 'Célèbre pour ses églises taillées dans la roche, site du patrimoine mondial de l\'UNESCO',
        'dest-harar-title': 'Harar',
        'dest-harar-desc': 'La ville fortifiée aux marchés colorés et aux traditions de nourrissage des hyènes',
        'btn-book-now': 'Réserver maintenant',
        'btn-learn-more': 'En savoir plus',
        'btn-explore-all': 'Explorer toutes les destinations',
        'duration-1-2-days': '1-2 jours',
        'duration-2-3-days': '2-3 jours',
        'footer-description': 'Découvrez la beauté de l\'Éthiopie avec nous. Votre aventure commence ici.',
        'footer-quick-links': 'Liens Rapides',
        'footer-destinations': 'Destinations',
        'footer-booking': 'Réservation',
        'footer-contact-info': 'Informations de Contact',
        'footer-location': 'Addis-Abeba, Éthiopie',
        'footer-follow-us': 'Suivez-nous',
        'footer-copyright': '© 2025 Voyage 365 Jours. Tous droits réservés.',
        'footer-privacy': 'Politique de Confidentialité',
        'footer-terms': 'Conditions de Service',
        'footer-cookies': 'Politique des Cookies',
        // Dropdown menu translations
        'dropdown-historical': 'Sites Historiques',
        'dropdown-lalibela': 'Églises de Lalibela',
        'dropdown-aksum': 'Obélisques d\'Aksum',
        'dropdown-gondar': 'Châteaux de Gondar',
        'dropdown-harar': 'Vieille Ville de Harar',
        'dropdown-natural': 'Merveilles Naturelles',
        'dropdown-simien': 'Montagnes du Simien',
        'dropdown-danakil': 'Dépression du Danakil',
        'dropdown-bluenile': 'Chutes du Nil Bleu',
        'dropdown-omo': 'Vallée de l\'Omo',
        'dropdown-cultural': 'Expériences Culturelles',
        'dropdown-coffee': 'Cérémonies du Café',
        'dropdown-markets': 'Marchés Traditionnels',
        'dropdown-festivals': 'Festivals Locaux',
        'dropdown-tribes': 'Communautés Tribales',
        'dropdown-adventures': 'Aventures',
        'dropdown-trekking': 'Randonnée et Trekking',
        'dropdown-safari': 'Safaris de Faune',
        'dropdown-climbing': 'Escalade',
        'dropdown-photography': 'Tours de Photographie',
        'dropdown-cultural-tours': 'Tours Culturels',
        'dropdown-historical-tours': 'Tours Historiques',
        'dropdown-pilgrimages': 'Pèlerinages Religieux',
        'dropdown-immersion': 'Immersion Culturelle',
        'dropdown-food-tours': 'Tours Gastronomiques',
        'dropdown-relaxation': 'Détente',
        'dropdown-spa': 'Spa et Bien-être',
        'dropdown-lakes': 'Retraites au Lac',
        'dropdown-springs': 'Sources Chaudes',
        'dropdown-lodges': 'Lodges de Luxe',
        'dropdown-accommodations': 'Hébergements',
        'dropdown-luxury-hotels': 'Hôtels de Luxe',
        'dropdown-boutique': 'Lodges Boutique',
        'dropdown-budget': 'Auberges Économiques',
        'dropdown-guesthouses': 'Maisons d\'Hôtes Traditionnelles',
        'dropdown-transportation': 'Transport',
        'dropdown-flights': 'Réservations de Vols',
        'dropdown-cars': 'Location de Voitures',
        'dropdown-bus': 'Tours en Bus',
        'dropdown-transfers': 'Transferts Privés',
        'dropdown-services': 'Services',
        'dropdown-guides': 'Guides Touristiques',
        'dropdown-insurance': 'Assurance Voyage',
        'dropdown-visa': 'Assistance Visa',
        'dropdown-map': 'Carte Interactive',
        'dropdown-company': 'Entreprise',
        'dropdown-about-travel': 'À propos de Voyage 365',
        'dropdown-mission': 'Notre Mission',
        'dropdown-team': 'Notre Équipe',
        'dropdown-sustainability': 'Durabilité',
        'dropdown-support': 'Support',
        'dropdown-contact': 'Contactez-nous',
        'dropdown-customer': 'Service Client',
        'dropdown-tips': 'Conseils de Voyage',
        'dropdown-faq': 'FAQ',
        // Booking page translations
        'page-title-booking': 'Voyage 365 Jours - Réservation Flexible',
        'tab-destination': 'Destination',
        'tab-hotel': 'Hôtel',
        'tab-transport': 'Transport',
        'tab-guide': 'Guide Touristique',
        'tab-payment': 'Paiement',
        'tab-review': 'Révision',
        'choose-destination': 'Choisir la Destination',
        'search-destination': 'Rechercher une destination...',
        'dest-lalibela': 'Lalibela',
        'dest-harar': 'Harar',
        'dest-fasiledes': 'Fasiledes',
        'dest-axum': 'Aksum',
        'hotel-title': 'Hôtel',
        'check-in': 'Arrivée',
        'check-out': 'Départ',
        'guests': 'Invités',
        'hotel-hilton': 'Hilton Addis',
        'hotel-haile': 'Haile Resort',
        'transport-title': 'Transport',
        'transport-type': 'Type',
        'transport-flight': 'Vol ($200)',
        'transport-car': 'Location de Voiture ($70)',
        'transport-bus': 'Bus ($20)',
        'travel-date': 'Date de Voyage',
        'guide-title': 'Guide Touristique',
        'guide-abebe': 'Abebe',
        'guide-selam': 'Selam',
        'payment-title': 'Paiement',
        'full-name': 'Nom Complet',
        'email': 'Email',
        'payment-method': 'Méthode',
        'select-option': 'Sélectionner...',
        'credit-card': 'Carte de Crédit',
        'paypal': 'PayPal',
        'telebirr': 'Telebirr',
        'confirm-booking': 'Confirmer la Réservation',
        'review-title': 'Révision',
        'booking-summary': 'Résumé de votre Réservation',
        'summary-destination': 'Destination:',
        'summary-hotel': 'Hôtel:',
        'summary-dates': 'Dates:',
        'summary-guests': 'Invités:',
        'summary-transport': 'Transport:',
        'summary-guide': 'Guide:',
        'summary-payment': 'Paiement:',
        'total': 'Total:',
        // Destinations page translations
        'page-title-destinations': 'Voyage 365 Jours - Destinations d\'Éthiopie',
        'search-destinations': 'Rechercher des destinations...',
        'category-all': 'Tous',
        'category-north': 'Nord de l\'Éthiopie',
        'category-south': 'Sud de l\'Éthiopie',
        'category-west': 'Ouest de l\'Éthiopie',
        'category-east': 'Est de l\'Éthiopie',
        'category-unesco': 'Patrimoine UNESCO',
        'dest-lalibela-title': 'Lalibela',
        'dest-lalibela-description': 'Célèbre pour ses églises taillées dans la roche, site du patrimoine mondial de l\'UNESCO.',
        'dest-aksum-title': 'Aksum',
        'dest-aksum-description': 'Obélisques anciens et légendaire Arche d\'Alliance.',
        'dest-gondar-title': 'Gondar',
        'dest-gondar-description': 'Le Camelot de l\'Afrique avec châteaux et patrimoine royal.',
        'dest-harar-title': 'Harar',
        'dest-harar-description': 'La ville fortifiée avec traditions de nourrissage des hyènes et marchés colorés.',
        'dest-omo-title': 'Vallée de l\'Omo',
        'dest-omo-description': 'Une mosaïque culturelle de tribus et traditions diverses.',
        'dest-bluenile-title': 'Chutes du Nil Bleu',
        'dest-bluenile-description': 'Connues localement sous le nom de "Tis Issat", l\'eau fumante d\'Éthiopie.',
        // Map page translations
        'page-title-map': 'Voyage 365 Jours - Carte',
        'map-title': 'Explorer l\'Éthiopie',
        'map-subtitle': 'Sélectionnez comment vous voulez voir la carte:',
        'map-google': 'Carte Google',
        'map-static': 'Carte Statique',
        // Login page translations
        'page-title-login': 'Connexion / Inscription | Voyage 365 Jours',
        'login-tab': 'Connexion',
        'signup-tab': 'Inscription',
        'login-title': 'Connexion',
        'signup-title': 'Créer un Compte',
        'email-label': 'Email',
        'password-label': 'Mot de Passe',
        'fullname-label': 'Nom Complet',
        'confirm-password-label': 'Confirmer le Mot de Passe',
        'login-button': 'Se Connecter',
        'signup-button': 'S\'inscrire',
        'email-placeholder': 'Entrez votre email',
        'password-placeholder': 'Entrez votre mot de passe',
        'fullname-placeholder': 'Entrez votre nom complet',
        'password-min-placeholder': 'Mot de passe (min 6 caractères)',
        'confirm-password-placeholder': 'Confirmez votre mot de passe',
        // Accessibility translations
        'accessibility-title': 'Options d\'Accessibilité',
        'colorblind-options': 'Options pour Daltoniens',
        'normal-vision': 'Vision Normale',
        'protanopia': 'Protanopie (Aveugle au Rouge)',
        'deuteranopia': 'Deutéranopie (Aveugle au Vert)',
        'tritanopia': 'Tritanopie (Aveugle au Bleu)',
        'high-contrast': 'Contraste Élevé',
        'monochrome': 'Monochrome',
        'text-options': 'Options de Texte',
        'increase-font': 'Augmenter la Taille de Police',
        'decrease-font': 'Diminuer la Taille de Police',
        'reset-font': 'Réinitialiser la Taille de Police',
        'other-options': 'Autres Options',
        'toggle-animations': 'Réduire les Animations',
        'toggle-focus': 'Focus Amélioré'
      },
      zh: {
        'nav-language': '语言',
        'nav-home': '首页',
        'nav-explore': '探索埃塞俄比亚',
        'nav-things': '活动',
        'nav-plan': '计划和预订',
        'nav-about': '关于我们',
        'nav-login': '登录',
        'hero-title-1': '发现埃塞俄比亚',
        'hero-subtitle-1': '体验历史、文化和令人惊叹的风景之地',
        'hero-btn-plan': '计划您的旅行',
        'hero-btn-explore': '探索目的地',
        'section-why-title': '为什么要发现埃塞俄比亚？',
        'section-why-subtitle': '埃塞俄比亚是一片拥有令人惊叹的风景、丰富传统和古老历史的土地。'
      }
    };
    
    this.init();
  }
  
  init() {
    console.log('LanguageBar init() called');
    console.log('Available translations:', Object.keys(this.translations));
    
    // Open language bar when language button is clicked
    if (this.languageBtn) {
      console.log('Adding click listener to language button');
      this.languageBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleLanguageBar();
      });
    } else {
      console.log('WARNING: languageBtn not found');
    }
    
    // Close language bar when close button is clicked
    if (this.closeLangBar) {
      this.closeLangBar.addEventListener('click', () => {
        this.hideLanguageBar();
      });
    }
    
    // Close language bar when clicking outside the modal
    if (this.languageBar) {
      this.languageBar.addEventListener('click', (e) => {
        if (e.target === this.languageBar) {
          this.hideLanguageBar();
        }
      });
    }
    
    // Handle language selection
    console.log('Setting up language selection listeners for', this.langItems.length, 'items');
    this.langItems.forEach((item, index) => {
      const langCode = item.dataset.lang;
      console.log(`Setting up listener for item ${index}: ${langCode}`);
      
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        const selectedLang = item.dataset.lang;
        console.log('Language item clicked:', selectedLang);
        
        // Prevent any potential notifications or popups
        try {
          this.selectLanguage(selectedLang);
          this.hideLanguageBar();
        } catch (error) {
          // Silently handle errors
          console.error('Language selection error:', error);
        }
        
        return false;
      });
    });
    
    // Close language bar with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.languageBar.classList.contains('active')) {
        this.hideLanguageBar();
      }
    });
    
    // Load saved language
    this.loadSavedLanguage();
  }
  
  toggleLanguageBar() {
    if (this.languageBar.classList.contains('active')) {
      this.hideLanguageBar();
    } else {
      this.showLanguageBar();
    }
  }
  
  showLanguageBar() {
    if (this.languageBar) {
      // Simple modal display - exactly like Visit Dubai
      this.languageBar.style.display = 'flex';
      this.languageBar.style.position = 'fixed';
      this.languageBar.style.top = '0';
      this.languageBar.style.left = '0';
      this.languageBar.style.right = '0';
      this.languageBar.style.bottom = '0';
      this.languageBar.style.background = 'rgba(0, 0, 0, 0.4)';
      this.languageBar.style.zIndex = '9999';
      this.languageBar.style.alignItems = 'center';
      this.languageBar.style.justifyContent = 'center';
      this.languageBar.style.visibility = 'visible';
      this.languageBar.style.opacity = '1';
      this.languageBar.classList.add('active');
      
      // Style the container
      const container = this.languageBar.querySelector('.container');
      if (container) {
        container.style.background = 'white';
        container.style.borderRadius = '12px';
        container.style.padding = '40px';
        container.style.maxWidth = '500px';
        container.style.width = '90%';
        container.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
        container.style.position = 'relative';
      }
      
      // Ensure the grid layout is working
      const languageGrid = this.languageBar.querySelector('.language-grid');
      if (languageGrid) {
        languageGrid.style.display = 'grid';
        languageGrid.style.gridTemplateColumns = '1fr 1fr';
        languageGrid.style.gap = '20px';
        languageGrid.style.width = '100%';
      }
      
      // Style each column
      const columns = this.languageBar.querySelectorAll('.language-column');
      columns.forEach(column => {
        column.style.display = 'flex';
        column.style.flexDirection = 'column';
        column.style.gap = '0';
      });
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      
      // Show all language items with proper styling
      document.querySelectorAll('.language-bar .lang-item').forEach(item => {
        item.style.display = 'flex';
        item.style.alignItems = 'center';
        item.style.justifyContent = 'space-between';
        item.style.padding = '12px 15px';
        item.style.margin = '2px 0';
        item.style.color = '#666';
        item.style.fontSize = '16px';
        item.style.fontWeight = '400';
        item.style.textDecoration = 'none';
        item.style.borderRadius = '6px';
        item.style.cursor = 'pointer';
        item.style.transition = 'background-color 0.2s ease';
        item.style.fontFamily = 'Poppins, sans-serif';
        
        // Add hover effect
        item.onmouseenter = function() {
          this.style.backgroundColor = '#f8f9fa';
        };
        item.onmouseleave = function() {
          if (!this.classList.contains('active')) {
            this.style.backgroundColor = 'transparent';
          }
        };
      });
    }
  }
  
  hideLanguageBar() {
    if (this.languageBar) {
      this.languageBar.classList.remove('active');
      this.languageBar.style.display = 'none';
      this.languageBar.style.visibility = 'hidden';
      this.languageBar.style.opacity = '0';
      
      // Restore body scroll
      document.body.style.overflow = '';
      
      // Hide all language items
      document.querySelectorAll('.lang-item').forEach(item => {
        item.style.display = 'none';
      });
    }
  }
  
  selectLanguage(langCode) {
    // Prevent any potential notifications
    try {
      console.log('selectLanguage called with:', langCode);
      console.log('Available languages:', Object.keys(this.translations));
      
      this.currentLanguage = langCode;
      this.updateActiveLanguage(langCode);
      this.translatePage(langCode);
      
      // Save language preference silently
      localStorage.setItem('selectedLanguage', langCode);
      console.log('Language saved to localStorage:', langCode);
    } catch (error) {
      // Silently handle any errors without notifications
      console.error('Language selection error:', error);
    }
  }
  
  updateActiveLanguage(langCode) {
    // Remove active class and check icon from all items
    this.langItems.forEach(item => {
      item.classList.remove('active');
      const checkIcon = item.querySelector('.fas.fa-check');
      if (checkIcon) {
        checkIcon.remove();
      }
    });
    
    // Add active class and check icon to selected item
    const activeItem = document.querySelector(`.lang-item[data-lang="${langCode}"]`);
    if (activeItem) {
      activeItem.classList.add('active');
      const checkIcon = document.createElement('i');
      checkIcon.className = 'fas fa-check';
      activeItem.appendChild(checkIcon);
    }
  }
  
  translatePage(langCode) {
    try {
      const translations = this.translations[langCode] || this.translations.en;
      
      // Debug: Check if translations exist for this language
      console.log('Translating to:', langCode);
      console.log('Available translations:', Object.keys(this.translations));
      console.log('Translation found:', !!this.translations[langCode]);
      console.log('Sample translation for nav-home:', translations['nav-home']);
      
      // Translate all elements with data-translate attribute
      let translatedCount = 0;
      document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[key]) {
          element.textContent = translations[key];
          translatedCount++;
        } else {
          console.log('Missing translation for key:', key, 'in language:', langCode);
        }
      });
      
      console.log('Translated', translatedCount, 'elements');
      
      // Translate placeholders
      document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        if (translations[key]) {
          element.placeholder = translations[key];
        }
      });
      
      // Update HTML lang attribute
      document.documentElement.lang = langCode;
      
      // Handle RTL languages
      if (langCode === 'ar') {
        document.documentElement.dir = 'rtl';
        document.body.classList.add('rtl');
      } else {
        document.documentElement.dir = 'ltr';
        document.body.classList.remove('rtl');
      }
    } catch (error) {
      console.error('Translation error:', error);
    }
  }
  
  loadSavedLanguage() {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && this.translations[savedLang]) {
      this.selectLanguage(savedLang);
    } else {
      // Default to English if no saved language
      this.selectLanguage('en');
    }
  }
}

// Simple and Working Accessibility Feature
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, setting up accessibility...');
  
  // Suppress any potential browser notifications
  if ('Notification' in window) {
    try {
      Notification.permission = 'denied';
    } catch (e) {
      // Silently ignore
    }
  }
  
  // Hide language bar initially (modal style)
  const languageBar = document.getElementById('languageBar');
  if (languageBar) {
    languageBar.style.display = 'none';
    languageBar.style.visibility = 'hidden';
    languageBar.style.opacity = '0';
    languageBar.classList.remove('active');
  }
  
  // Initialize language bar FIRST
  console.log('Initializing LanguageBar...');
  const languageBarInstance = new LanguageBar();
  console.log('LanguageBar initialized');
  
  // THEN hide language items (after event listeners are attached)
  setTimeout(() => {
    document.querySelectorAll('.lang-item').forEach(element => {
      element.style.display = 'none';
    });
    console.log('Language items hidden');
  }, 100);
  
  // Initialize SIMPLE accessibility - no complex setup
  initVerySimpleAccessibility();
});

// Completely new, simple approach
function initVerySimpleAccessibility() {
  console.log('Setting up VERY simple accessibility...');
  
  const accessBtn = document.getElementById('accessibilityBtn');
  const accessPanel = document.getElementById('accessibilityPanel');
  
  if (!accessBtn || !accessPanel) {
    console.log('Accessibility elements not found');
    return;
  }
  
  // Hide panel initially
  accessPanel.style.display = 'none';
  
  // Show panel when button clicked
  accessBtn.addEventListener('click', function(e) {
    e.preventDefault();
    console.log('Accessibility button clicked');
    
    // Show modal
    accessPanel.style.display = 'flex';
    accessPanel.style.position = 'fixed';
    accessPanel.style.top = '0';
    accessPanel.style.left = '0';
    accessPanel.style.right = '0';
    accessPanel.style.bottom = '0';
    accessPanel.style.background = 'rgba(0, 0, 0, 0.4)';
    accessPanel.style.zIndex = '9999';
    accessPanel.style.alignItems = 'center';
    accessPanel.style.justifyContent = 'center';
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    console.log('Modal should be visible now');
    
    // Set up button handlers RIGHT NOW
    setupSimpleHandlers();
  });
  
  // Close handlers
  const closeBtn = document.getElementById('closeAccessibilityPanel');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  
  const doneBtn = document.getElementById('doneAccessibilityBtn');
  if (doneBtn) {
    doneBtn.addEventListener('click', closeModal);
  }
  
  // Close on background click
  accessPanel.addEventListener('click', function(e) {
    if (e.target === accessPanel) {
      closeModal();
    }
  });
  
  // Prevent clicks inside modal from closing it
  const container = accessPanel.querySelector('.container');
  if (container) {
    container.addEventListener('click', function(e) {
      e.stopPropagation();
    });
  }
  
  function closeModal() {
    console.log('Closing accessibility modal');
    accessPanel.style.display = 'none';
    document.body.style.overflow = '';
  }
  
  console.log('Simple accessibility setup complete');
}

function setupSimpleHandlers() {
  console.log('Setting up simple button handlers...');
  
  // Get all filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  console.log('Found', filterBtns.length, 'filter buttons');
  
  filterBtns.forEach((btn, index) => {
    console.log('Setting up button', index, 'with filter:', btn.dataset.filter);
    
    // Remove any existing handlers
    btn.onclick = null;
    
    // Add new handler
    btn.addEventListener('click', function(e) {
      console.log('Filter button clicked:', this.dataset.filter);
      e.preventDefault();
      e.stopPropagation();
      
      // Apply filter
      const filter = this.dataset.filter;
      applySimpleFilter(filter);
      
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      // Save preference
      localStorage.setItem('accessibilityFilter', filter);
      
      console.log('Filter applied, modal stays open');
      
      // DO NOT CLOSE MODAL - this is the key!
      return false;
    });
  });
  
  // Font size buttons
  const increaseFontBtn = document.getElementById('increaseFontSize');
  if (increaseFontBtn) {
    increaseFontBtn.onclick = null;
    increaseFontBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('Increase font clicked');
      document.body.style.fontSize = '1.2em';
      localStorage.setItem('accessibilityFontSize', '1.2em');
      return false;
    });
  }
  
  const decreaseFontBtn = document.getElementById('decreaseFontSize');
  if (decreaseFontBtn) {
    decreaseFontBtn.onclick = null;
    decreaseFontBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('Decrease font clicked');
      document.body.style.fontSize = '0.9em';
      localStorage.setItem('accessibilityFontSize', '0.9em');
      return false;
    });
  }
  
  const resetFontBtn = document.getElementById('resetFontSize');
  if (resetFontBtn) {
    resetFontBtn.onclick = null;
    resetFontBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('Reset font clicked');
      document.body.style.fontSize = '';
      localStorage.setItem('accessibilityFontSize', 'normal');
      return false;
    });
  }
  
  console.log('Simple handlers setup complete');
}

function applySimpleFilter(filter) {
  console.log('Applying filter:', filter);
  
  // Remove all filters first
  document.body.style.filter = '';
  
  // Apply new filter
  switch(filter) {
    case 'normal':
      // No filter
      break;
    case 'high-contrast':
      document.body.style.filter = 'contrast(200%) brightness(150%)';
      break;
    case 'monochrome':
      document.body.style.filter = 'grayscale(100%) contrast(150%)';
      break;
    case 'protanopia':
      document.body.style.filter = 'hue-rotate(30deg) saturate(0.7)';
      break;
    case 'deuteranopia':
      document.body.style.filter = 'hue-rotate(-30deg) saturate(0.8)';
      break;
    case 'tritanopia':
      document.body.style.filter = 'hue-rotate(90deg) saturate(0.6)';
      break;
  }
  
  console.log('Filter applied successfully');
}

// Load accessibility settings on every page
function loadSavedAccessibilitySettings() {
  // Load saved filter
  const savedFilter = localStorage.getItem('accessibilityFilter');
  if (savedFilter && savedFilter !== 'normal') {
    applyFilter(savedFilter);
  }
  
  // Load saved font size
  const savedFontSize = localStorage.getItem('accessibilityFontSize');
  if (savedFontSize && savedFontSize !== 'normal') {
    document.body.style.fontSize = savedFontSize;
  }
}

// Keep only essential utility functions
function removeAllFilters() {
  document.body.style.filter = '';
}

function setActiveButton(activeBtn) {
  // Remove active class from all filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  // Add active class to clicked button
  if (activeBtn) {
    activeBtn.classList.add('active');
  }
}

