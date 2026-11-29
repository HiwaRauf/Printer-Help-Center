
/* =========================================
   LANGUAGE JAVASCRIPT
   English & Sorani Kurdish
   Load after script.js
   ========================================= */

(() => {
    "use strict";

    /* =========================================
       01. TRANSLATION DICTIONARY
       ========================================= */

    const dictionary = {

        /* -----------------------------------------
           HOMEPAGE & GENERAL INTERFACE
           ----------------------------------------- */

        "Home":
            "سەرەکی",

        "EMPLOYEE SELF-SERVICE":
            "ڕێنمایی بۆ کارمەندان",

        "Printer Help Center":
            "ڕێنمایی بەکارهێنانی پرینتەر",

        "Everything you need to print and scan in the office.":
            "ڕێنماییەکانی پرینتکردن و سکانکردن.",

        "Your guide to printing, scanning and copying in the office.":
            "ڕێنمایی بەکارهێنانی پرینتەر بۆ پرینتکردن، سکانکردن و کۆپیکردن لە کۆمپانیا.",

        "What would you like to do?":
            "دەتەوێت چی بکەیت؟",

        "Select an option to get started.":
            "یەکێک لە هەڵبژاردەکانی خوارەوە هەڵبژێرە.",

        "Scan":
            "سکانکردن",

        "Digitize your documents":
            "بەڵگەنامەکانت بکە بە فایلی دیجیتاڵ",

        "Print":
            "پرینتکردن",

        "Print from your device":
            "لە ئامێرەکەتەوە پرینت بکە",

        "Copy":
            "کۆپیکردن",

        "Make physical copies":
            "کۆپیکردنی بەڵگەنامەکان",


        /* -----------------------------------------
           PRINTER AUTHENTICATION METHODS
           ----------------------------------------- */

        "Accessing the Office Printers":
            "بەکارهێنانی پرینتەرەکان",

        "Primary login method":
            "ڕێگای سەرەکی بۆ چوونە ژوورەوە",

        "Secondary login method":
            "ڕێگای جێگرەوە بۆ چوونە ژوورەوە",

        "Example ID card":
            "نموونەی کارتی کارمەند",

        "Example company-issued ID card":
            "نموونەی کارتی کارمەند",

        "Example PaperCut ID and PIN":
            "نموونەی کۆدی تایبەت (ID) و PIN ـی PaperCut",

        "Use your company-issued ID card at the printer’s card reader to access printing and scanning services.":
            "بۆ پرینتکردن و سکانکردن، کارتی کارمەندییەکەت لە کارتخوێنەری پرینتەرەکە بدە.",

        "Use your company-issued ID card at the printer’s card reader to access printing, scanning and copying services.":
            "بۆ پرینتکردن، سکانکردن و کۆپیکردن، کارتی کارمەندییەکەت لە کارتخوێنەری پرینتەرەکە بدە.",

        "If you do not have your ID card with you, use your personal PaperCut ID number and PIN to log in manually.":
            "ئەگەر کارتی کارمەندییەکەت لەلات نەبوو، دەتوانیت بە نووسینی کۆدی تایبەت (ID) و PIN ـی PaperCut لە شاشەی پرینتەر بچیتە ژوورەوە.",

        "Use your company-issued ID card at the printer’s card reader. If you do not have your card, log in using your personal PaperCut ID number and PIN.":
            "بۆ چوونە ژوورەوە، کارتی کارمەندییەکەت لە کارتخوێنەری پرینتەرەکە بدە. ئەگەر کارتەکەت لەلات نەبوو، بە کۆدی تایبەت (ID) و PIN ـی PaperCut بچۆ ژوورەوە.",


        /* -----------------------------------------
           FIRST-TIME SETUP
           ----------------------------------------- */

        "First time using our printers?":
            "یەکەم جارە پرینتەرەکانی کۆمپانیا بەکاردەهێنیت؟",

        "Set up your personal PaperCut ID and password before printing or scanning.":
            "پێش پرینتکردن یان سکانکردن، کۆدی تایبەت (ID) و پاسوۆردێک بۆ PaperCut دابنێ.",

        "Set up your secondary login method":
            "ڕێکخستنی ڕێگای جێگرەوە بۆ چوونە ژوورەوە",

        "Generate your personal PaperCut ID and PIN as an alternative way to access the printers.":
            "کۆدی تایبەت (ID) و PIN ـێک بۆ PaperCut دابنێ، تا لە کاتی بەردەست نەبوونی کارتی کارمەندی بەکاریان بهێنیت.",

        "First-Time Setup →":
            "← ڕێکخستن بۆ یەکەم جار",

        "First-Time Setup":
            "ڕێکخستن بۆ یەکەم جار",

        "First-Time Printer Setup":
            "ڕێکخستنی پرینتەر بۆ یەکەم جار",

        "Open the PaperCut portal":
            "کردنەوەی پۆرتاڵی PaperCut",

        "Connect to the company network and open the PaperCut user portal using the button below.":
            "پەیوەندی بە Wi-Fi ـی کۆمپانیاوە بکە، پاشان لەسەر دوگمەی خوارەوە کلیک بکە بۆ کردنەوەی پۆرتاڵی PaperCut.",

        "Open PaperCut Portal ↗":
            "کردنەوەی پۆرتاڵی PaperCut ↗",

        "Sign in with Microsoft":
            "چوونە ژوورەوە بە Microsoft",

        "Select Sign in with Microsoft and log in using your company Microsoft 365 account.":
            "لەسەر Sign in with Microsoft کلیک بکە و بە ئەکاونتی Microsoft 365 ـی کۆمپانیا بچۆ ژوورەوە.",

        "Open Change Details":
            "کردنەوەی Change Details",

        "Select Change Details from the navigation menu.":
            "لە لیستی هەڵبژاردەکان، Change Details هەڵبژێرە.",

        "Generate your personal ID":
            "دروستکردنی کۆدی تایبەت (ID)",

        "Generate a new personal ID. Keep it secure; you will use it to authenticate at the office printers.":
            "کۆدێکی تایبەت (ID) بۆ خۆت دروست بکە. کۆدەکە بە نهێنی هەڵبگرە، چونکە بۆ چوونە ژوورەوە لە پرینتەرەکانی کۆمپانیا پێویستت پێی دەبێت.",

        "Generate a personal ID number to use as a secondary login method when your company-issued ID card is unavailable.":
            "کۆدێکی تایبەت (ID) بۆ خۆت دروست بکە، تا لە کاتی بەردەست نەبوونی کارتی کارمەندی بۆ چوونە ژوورەوە بەکاری بهێنیت.",

        "Change your password":
            "گۆڕینی پاسوۆرد",

        "Use the password change option in Change Details to set your PaperCut password.":
            "لە بەشی Change Details، هەڵبژاردەی گۆڕینی پاسوۆرد بەکاربهێنە و پاسوۆردێک بۆ PaperCut دابنێ.",

        "Review your account summary":
            "بینینی زانیارییەکانی ئەکاونت",

        "Select the Summary tab to view your balance, print jobs, printing activity and other account details.":
            "بەشی Summary بکەرەوە تا باڵانس، فایلەکانی چاوەڕوانی پرینت، چالاکییەکانی پرینتکردن و زانیارییەکانی تری ئەکاونتەکەت ببینیت.",

        "Setup complete":
            "ڕێکخستنەکان تەواو بوون",

        "Once your ID and password are set up, return to the homepage for printing or scanning instructions.":
            "دوای دروستکردنی کۆدی تایبەت (ID) و پاسوۆردەکەت، بگەڕێوە بۆ پەڕەی سەرەکی تا ڕێنماییەکانی پرینتکردن یان سکانکردن ببینیت.",


        /* -----------------------------------------
           NAVIGATION & SHARED INTERFACE
           ----------------------------------------- */

        "← Back":
            "گەڕانەوە →",

        "→":
            "←",

        "Guide navigation":
            "گەڕان لە ڕێنماییەکان",

        "Follow the steps below.":
            "بەپێی هەنگاوەکانی خوارەوە کار بکە.",

        "Return to homepage":
            "گەڕانەوە بۆ پەڕەی سەرەکی",

        "Please enable JavaScript to use this guide.":
            "تکایە JavaScript چالاک بکە تا بتوانیت ئەم ڕێنماییە بەکاربهێنیت.",


        /* -----------------------------------------
           SHARED INSTRUCTIONS
           ----------------------------------------- */

        "Log in":
            "چوونە ژوورەوە",

        "log in to the printers touchScreen by swiping your card or using your personal ID number.":
            "بۆ چوونە ژوورەوە، کارتەکەت لە کارتخوێنەرەکە بدە یان کۆدی تایبەتی خۆت (ID) لە شاشەی پرینتەر بنووسە.",

        "Load your document":
            "دانانی بەڵگەنامە",

        "Place your document on the scanner glass.":
            "بەڵگەنامەکەت لەسەر شووشەی سکانەر دابنێ.",

        "Place your document on the scanner glass or in the document feeder.":
            "بەڵگەنامەکەت لەسەر شووشەی سکانەر یان لە شوێنی دانانی کاغەز دابنێ.",

        "Connect to the network":
            "پەیوەندی بە Wi-Fi ـی کۆمپانیاوە بکە.",

        "Connect to the company network.":
            "پەیوەندی بە Wi-Fi ـی کۆمپانیاوە بکە.",

        "Connect to Wi-Fi":
            "بەستنەوە بە Wi-Fi",

        "Connect to the company Wi-Fi network.":
            "بە Wi-Fi ـی کۆمپانیاوە ببەستەوە.",

        "Open your document":
            "کردنەوەی فایل",

        "Open the document":
            "کردنەوەی فایل",

        "Select your printer":
            "هەڵبژاردنی پرینتەر",

        "Print your document":
            "ناردنی فایل بۆ پرینتەر",

        "Tap Print to submit your print job.":
            "لەسەر Print کلیک بکە تا فایلەکەت بۆ پرینتەر بنێردرێت.",

        "Release your print job":
            "پرینتکردنی فایلەکەت",

        "On the printer’s touchScreen, swipe your card or enter your personal ID number, select your print job and tap Print to release it.":
            "بۆ چوونە ژوورەوە، کارتەکەت لە کارتخوێنەرەکە بدە یان کۆدی تایبەتی خۆت (ID) لە شاشەی پرینتەر بنووسە. پاشان ئەو فایلەی دەتەوێت پرینتی بکەیت هەڵبژێرە و لەسەر Print کلیک بکە.",


        /* -----------------------------------------
           SCANNING MENU
           ----------------------------------------- */

        "Where would you like to scan?":
            "دەتەوێت فایلە سکانکراوەکەت بۆ کوێ بنێریت؟",

        "Choose your destination.":
            "شوێنی ناردنی فایلەکە هەڵبژێرە.",

        "OneDrive":
            "OneDrive",

        "Save to your cloud storage":
            "فایلەکانت لە OneDrive هەڵبگرە",

        "Email":
            "ئیمەیڵ",

        "Send to your inbox":
            "فایلەکە بۆ ئیمەیڵەکەت بنێرە",


        /* -----------------------------------------
           SHARED SCANNING INSTRUCTIONS
           ----------------------------------------- */

        "Select Scan":
            "هەڵبژاردنی Scan",

        "Review details":
            "پشکنینی زانیارییەکان",

        "After reviewing the details, click start.":
            "زانیارییەکان بپشکنە، پاشان لەسەر Start کلیک بکە.",

        "Finish scanning":
            "تەواوکردنی سکان",


        /* -----------------------------------------
           SCAN TO ONEDRIVE
           ----------------------------------------- */

        "Scan to OneDrive":
            "سکانکردن بۆ OneDrive",

        "On the touchScreen select Scan then select Scan to Onedrive":
            "لە شاشەی پرینتەر، Scan هەڵبژێرە، پاشان Scan to OneDrive هەڵبژێرە.",

        "Click Finish, then check your OneDrive folder.":
            "لەسەر Finish کلیک بکە، پاشان فۆڵدەری OneDrive ـەکەت بکەرەوە و فایلەکەت ببینە.",


        /* -----------------------------------------
           SCAN TO EMAIL
           ----------------------------------------- */

        "Scan to Email":
            "سکانکردن بۆ ئیمەیڵ",

        "On the touchScreen select Scan then select Scan to Email":
            "لە شاشەی پرینتەر، Scan هەڵبژێرە، پاشان Scan to Email هەڵبژێرە.",

        "Click Finish, then check your Email.":
            "کلیک لەسەر Finish بکە، پاشان ئیمەیڵەکەت بپشکنە.",


        /* -----------------------------------------
           PRINTING MENU
           ----------------------------------------- */

        "How would you like to print?":
            "دەتەوێت بە چ ڕێگایەک پرینت بکەیت؟",

        "Choose your preferred printing method.":
            "ڕێگایەک بۆ پرینتکردن هەڵبژێرە.",

        "What device are you printing from?":
            "لە چ ئامێرێکەوە پرینت دەکەیت؟",

        "Choose your device.":
            "ئامێرەکەت هەڵبژێرە.",

        "Phone":
            "مۆبایل",

        "Mobile printing":
            "پرینتکردن لە مۆبایلەوە",

        "Laptop":
            "لاپتۆپ",

        "Computer printing":
            "پرینتکردن لە کۆمپیوتەرەوە",

        "Print via Email":
            "پرینتکردن لە ڕێگەی ئیمەیڵەوە",

        "Send a PDF document via email":
            "ناردنی فایلی PDF بە ئیمەیڵ",


        /* -----------------------------------------
           MOBILE OPERATING SYSTEM MENU
           ----------------------------------------- */

        "What type of phone do you use?":
            "مۆبایلەکەت چ جۆرێکە؟",

        "Choose your operating system.":
            "سیستەمی کارپێکردنی مۆبایلەکەت هەڵبژێرە.",

        "iOS":
            "iOS",

        "iPhone or iPad":
            "iPhone یان iPad",

        "Android":
            "Android",

        "Android phone or tablet":
            "مۆبایل یان تابلێتی Android",


        /* -----------------------------------------
           PRINT FROM LAPTOP
           ----------------------------------------- */

        "Print from Laptop":
            "پرینتکردن لە لاپتۆپەوە",

        "Login to Print Deploy":
            "چوونە ژوورەوە لە Print Deploy",

        "on your screen locate Print Deploy, click to open and login with microsoft":
            "لە لاپتۆپەکەت بەرنامەی Print Deploy بدۆزەرەوە و بیکەرەوە، پاشان بە ئەکاونتی Microsoft بچۆ ژوورەوە.",

        "close Print Deploy":
            "داخستنی Print Deploy",

        "after succesfullly loging in close the application":
            "کاتێک چوویتە ژوورەوە، بەرنامەکە دابخە.",

        "Press Ctrl + P on Windows or go to file and click print.":
            "لە Windows، دوگمەکانی Ctrl + P پێکەوە دابگرە، یان لە بەشی File، Print هەڵبژێرە.",

        "Choose the company printer and enter printing preferences.":
            "پرینتەری کۆمپانیا هەڵبژێرە، پاشان ڕێکخستنەکانی پرینتکردن بەپێی پێویستی خۆت دیاری بکە.",


        /* -----------------------------------------
           PRINT FROM IOS
           ----------------------------------------- */

        "Print from iOS":
            "پرینتکردن لە iOS ـەوە",

        "Open a document or photo in an app that supports printing.":
            "بەڵگەنامە یان وێنەکەت لە بەرنامەیەک بکەرەوە کە پرینتکردنی تێدا بەردەست بێت.",

        "Open Print":
            "کردنەوەی Print",

        "Tap Share and scroll down to select Print.":
            "لەسەر Share کلیک بکە، پاشان بڕۆ بۆ خوارەوە و Print هەڵبژێرە.",

        "Choose the available company printer and review the preferences.":
            "پرینتەری کۆمپانیا هەڵبژێرە، پاشان ڕێکخستنەکانی پرینتکردن بە پێی پێویستی خۆت دیاری بکە.",

        "Enter your credentials":
            "نووسینی کۆد و پاسوۆرد",

        "Enter your personal PaperCut ID and PIN, then tap OK.":
            "کۆدی تایبەتت (ID) و PIN ـی PaperCut بنووسە، پاشان لەسەر OK کلیک بکە.",


        /* -----------------------------------------
           PRINT FROM ANDROID
           ----------------------------------------- */

        "Print from Android":
            "پرینتکردن لە Android ـەوە",

        "Set up mobile printing":
            "ڕێکخستنی پرینتەر لە مۆبایل",

        "Install the Mobility Print app from the Google Play Store and follow the setup instructions.":
            "بەرنامەی Mobility Print لە Google Play Store دابەزێنە و بەپێی ڕێنماییەکانی بەرنامەکە ڕێکی بخە.",

        "Get Mobility Print ↗":
            "دابەزاندنی Mobility Print ↗",

        "Open a document or photo, tap Share, and select Print":
            "بەڵگەنامە یان وێنەکەت بکەرەوە، لەسەر Share کلیک بکە و Print هەڵبژێرە.",

        "Choose the company printer and printing preferences.":
            "پرینتەری کۆمپانیا هەڵبژێرە و ڕێکخستنەکانی پرینت دیاری بکە.",

        "Authenticate and print":
            "چوونە ژوورەوە و پرینتکردن",

        "Click the popup that you recieved, sign in with your personal printer ID number and your passcode to print":
            "لەسەر ئەو پەیامەی بۆت دێت کلیک بکە، پاشان کۆدی تایبەتت (ID) و پاسوۆردەکەت بنووسە تا بتوانیت پرینت بکەیت.",

        "Click the popup that you recieved, sign in with your personal PaperCut ID and PIN then click SIGN IN TO PRINT":
            "لەسەر ئەو پەیامەی بۆت دێت کلیک بکە، پاشان کۆدی تایبەتت (ID) و PIN ـی PaperCut بنووسە و لەسەر SIGN IN TO PRINT کلیک بکە.",


        /* -----------------------------------------
           PRINT VIA EMAIL
           ----------------------------------------- */

        "Compose a new email":
            "نووسینی ئیمەیڵێکی نوێ",

        "Open your email application and compose a new email.":
            "بەرنامەی ئیمەیڵەکەت بکەرەوە و ئیمەیڵێکی نوێ بنووسە.",

        "Enter the recipient":
            "دیاریکردنی وەرگری ئیمەیڵ",

        "Enter":
            "ئەم ناونیشانە بنووسە",

        "in the recipient field.":
            "لە بەشی To.",

        "Attach your document":
            "هاوپێچکردنی فایل",

        "Attach the PDF document you would like to print. Only PDF files are supported.":
            "ئەو فایلەی دەتەوێت پرینتی بکەیت، هاوپێچی ئیمەیڵەکە بکە. تێبینی: فایلەکە دەبێت بە فۆرماتی PDF بێت.",

        "Send the email":
            "ناردنی ئیمەیڵ",

        "Send the email to submit your print job.":
            "ئیمەیڵەکە بنێرە، پاشان دەتوانیت فایلەکەت لە پرینتەری کۆمپانیا پرینت بکەیت.",


        /* -----------------------------------------
           COPY DOCUMENTS
           ----------------------------------------- */

        "Copy Documents":
            "کۆپیکردنی بەڵگەنامەکان",

        "Select Access Device":
            "هەڵبژاردنی Access Device",

        "On the printer’s touchscreen, select Access Device.":
            "لە شاشەی پرینتەر، Access Device هەڵبژێرە.",

        "Select Copy":
            "هەڵبژاردنی Copy",

        "On the new screen, select Copy.":
            "لە شاشەی نوێ، Copy هەڵبژێرە.",

        "Adjust copy settings":
            "ڕێکخستنەکانی کۆپیکردن",

        "Review and adjust the copy settings, including the number of copies, color, paper size and single-sided or double-sided copying.":
            "ڕێکخستنەکانی کۆپیکردن بەپێی پێویستی خۆت دیاری بکە، وەک ژمارەی کۆپییەکان، ڕەنگ، قەبارەی کاغەز و کۆپیکردنی یەک ڕوو یان دوو ڕوو.",

        "Print your copies":
            "پرینتکردنی کۆپییەکان",

        "Once you have reviewed your settings, tap Print to start copying.":
            "دوای پشکنینی ڕێکخستنەکان، لەسەر Print کلیک بکە بۆ دەستپێکردنی کۆپیکردن.",


        /* -----------------------------------------
           FOOTER & COMPANY INFORMATION
           ----------------------------------------- */

        "Need help?":
            "پێویستت بە یارمەتی هەیە؟",

        "Contact the IT Department for further assistance.":
            "بۆ یارمەتی زیاتر، پەیوەندی بە بەشی IT ـەوە بکە.",

        "Hiwa Rauf for Investment & Development":
            "هیوا ڕەئوف بۆ وەبەرهێنان و گەشەپێدان",

        "Hiwa Rauf Investment & Development":
            "هیوا ڕەئوف بۆ وەبەرهێنان و گەشەپێدان",

        "Hiwa Rauf":
            "هیوا ڕەئوف",

    };


    /* =========================================
       02. TEXT NORMALIZATION & TRANSLATION
       ========================================= */

    const normalize = text => text.trim().replace(/\s+/g, ' ');

    function translate(text) {
        const key = normalize(text);

        // Translate matching dictionary entries.

        if (Object.hasOwn(dictionary, key)) {
            return dictionary[key];
        }

        // Translate photograph placeholders.

        const placeholder = key.match(
            /^Step (\d+) — Add photograph here$/
        );

        if (placeholder) {
            return `هەنگاوی ${placeholder[1]} — وێنە لێرە زیاد بکە`;
        }

        // Translate image descriptions.

        const image = key.match(/^(.*?) - Image (\d+)$/);

        if (image) {
            return `${translate(image[1])} — وێنەی ${image[2]}`;
        }

        // Preserve text without a matching translation.

        return text;
    }


    /* =========================================
       03. STATIC HTML ELEMENTS
       ========================================= */

    // Store original English text so it can be
    // restored when switching back to English.

    const staticNodes = [];

    const staticSelectors = [
        '.home-link',
        '.intro .eyebrow',
        '.intro h1',
        '.intro p:not(.eyebrow)',
        '#back',
        '#setup-heading',
        '.setup-copy p',
        '#first-time-setup .setup-button',
        'footer strong',
        'footer p',
        '#printer-access h2',
        '#printer-access h3',
        '#printer-access p',
    ];

    for (const selector of staticSelectors) {
        document.querySelectorAll(selector).forEach(el => {
            staticNodes.push([
                el,
                el.textContent
            ]);
        });
    }


    /* =========================================
       04. STATIC HTML ATTRIBUTES
       ========================================= */

    // Preserve original image descriptions and
    // accessibility labels.

    const staticAttributes = [];

    document.querySelectorAll(
        '.company-logo, .footer-logo, .navigation, #printer-access img'
    ).forEach(el => {

        for (const attr of ['alt', 'aria-label']) {

            if (el.hasAttribute(attr)) {

                staticAttributes.push([
                    el,
                    attr,
                    el.getAttribute(attr)
                ]);

            }

        }

    });


    /* =========================================
       05. LANGUAGE TOGGLE BUTTON
       ========================================= */

    // Position the language toggle beside Home.

    const homeLink = document.querySelector('.home-link');

    const controls = document.createElement('div');

    controls.className = 'language-header-actions';

    homeLink.before(controls);

    controls.append(homeLink);

    // Create the language toggle button.

    const toggle = document.createElement('button');

    toggle.type = 'button';
    toggle.className = 'language-toggle';

    controls.append(toggle);


    /* =========================================
       06. LANGUAGE PREFERENCES & LOCAL STORAGE
       ========================================= */

    // English is the default language.

    let language = 'en';

    // Restore the user's saved language preference.

    try {

        if (localStorage.getItem('printer-guide-language') === 'ckb') {
            language = 'ckb';
        }

    } catch (_) {}


    /* =========================================
       07. DYNAMIC CONTENT TRANSLATION
       ========================================= */

    function translateContent() {

        // Locate text nodes inside the dynamic content.

        const walker = document.createTreeWalker(
            content,
            NodeFilter.SHOW_TEXT
        );

        let node;

        // Translate each non-empty text node.

        while ((node = walker.nextNode())) {

            if (node.nodeValue.trim()) {
                node.nodeValue = translate(node.nodeValue);
            }

        }

        // Translate dynamic image descriptions.

        content.querySelectorAll('img[alt]').forEach(img => {
            img.alt = translate(img.alt);
        });

    }


    /* =========================================
       08. APPLY SELECTED LANGUAGE
       ========================================= */

    function applyLanguage() {

        const kurdish = language === 'ckb';

        // Set the document language and direction.

        document.documentElement.lang = language;

        document.documentElement.dir = kurdish
            ? 'rtl'
            : 'ltr';


        /* Static HTML text */

        for (const [el, original] of staticNodes) {

            el.textContent = kurdish
                ? translate(original)
                : original;

        }


        /* Static HTML attributes */

        for (const [el, attr, original] of staticAttributes) {

            el.setAttribute(
                attr,
                kurdish ? translate(original) : original
            );

        }


        /* Language toggle appearance */

        toggle.textContent = kurdish ? 'English' : 'کوردی';

        toggle.lang = kurdish ? 'en' : 'ckb';

        toggle.dir = kurdish ? 'ltr' : 'rtl';

        toggle.setAttribute(
            'aria-label',
            kurdish
                ? 'Switch to English'
                : 'گۆڕینی زمان بۆ کوردی'
        );


        /* Dynamic Kurdish content */

        if (kurdish) {

            translateContent();

            // Translate navigation breadcrumbs.

            breadcrumb.textContent = breadcrumb.textContent
                .split(' / ')
                .map(translate)
                .join(' / ');

            // Translate the browser page title.

            document.title = document.title
                .split(' | ')
                .map(translate)
                .join(' | ');

        }

    }


    /* =========================================
       09. NAVIGATION & RENDERING
       ========================================= */

    // Preserve the original render function from
    // script.js and apply translations after rendering.

    const originalRender = render;

    render = function () {

        originalRender();

        applyLanguage();

    };


    /* =========================================
       10. EVENT LISTENERS & INITIALIZATION
       ========================================= */

    // Switch between English and Kurdish.

    toggle.addEventListener('click', () => {

        language = language === 'en'
            ? 'ckb'
            : 'en';

        // Save the selected language.

        try {

            localStorage.setItem(
                'printer-guide-language',
                language
            );

        } catch (_) {}

        // Render the current page in the selected language.

        render();

    });

    // Initialize the page.

    render();

})();
