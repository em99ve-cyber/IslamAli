/* app.js - Interactive Portfolio Functionality */

// --- 1. Dynamic Projects Data ---
// You can easily modify, add or delete projects here.
// For Google Drive videos, use a direct stream/download link or embed link.
// If using YouTube/Vimeo, use their embed URL (e.g., https://www.youtube.com/embed/VIDEO_ID)
const projectsData = [
    {
        id: 1,
        title: "Strang Lila Short Film",
        category: ["editing", "translation"],
        thumbnail: "thumbnails/project1.jpg",
        previewUrl: null,
        description: "One of my most rewarding cinematic projects. \"Strang Lila\" is a moving short drama about a young woman imprisoned over financial debt, exploring the harsh social abandonment she faces after her release.\n\nAs the sole editor, my focus was entirely on crafting the narrative structure and a compelling dramatic pace that captures her isolation. Through precise cutting and meticulous scene transitions, I shaped the emotional arc of the story to keep the audience deeply gripped with every frame.",
        role: "Editor & Colorist",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1pMGdnYhXO7o1WCA82hhSVpr7nt7o0VBZ/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 2,
        title: "Lonely Mother Short Film",
        category: ["editing", "color", "featured"],
        thumbnail: "thumbnails/project2.jpg",
        previewUrl: null,
        description: "A silent musical short film exploring the profound isolation of a woman living completely alone in a vast, empty apartment. With no dialogue, the entire narrative relies purely on visual expression and emotional cadence.\nEditing: Crafted a slow, deliberate pace to emphasize the heavy silence and emotional weight.\n\nColor Grading: Used a cold, desaturated palette to reflect her internal loneliness within the void.",
        role: "Editor & Colorist",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1EkgmoOU-8p2RAKrf_5D71I7_7DKPLdUi/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 3,
        title: "Cancer Heroes",
        category: ["editing", "color", "featured"],
        thumbnail: "thumbnails/project3.jpg",
        previewUrl: null,
        description: "A touching music video dedicated to children battling cancer, portraying them as resilient heroes through creative play like boxing or acting as doctors. The video highlights their inspiring strength and fighting spirit.\n\nEditing: Balanced the musical rhythm with energetic cuts, focusing on the children's uplifting expressions.\n\nColor Grading: Designed a vibrant, warm color palette to reflect hope, life, and heroic energy.",
        role: "Editor & Colorist",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1M0zXIeSvIDBNcu0E0jpXpjUau6taC5LM/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 4,
        title: "Out of Z Box",
        category: ["editing", "color"],
        thumbnail: "thumbnails/project4.jpg",
        previewUrl: null,
        description: "A high-energy corporate video created for an internal company event, designed entirely to inspire and motivate employees. Built 100% from curated stock footage, the project aimed to drive innovative thinking.\n\nFootage Curation: Handpicked and seamlessly stitched together high-quality clips to build a narrative from scratch.\n\nDynamic Pacing: Synced fast-paced editing with powerful sound to elevate energy and leave a lasting impression.",
        role: "Editor & Colorist",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1BHsLvLA2-g9sJZHehnSV9BNMDe4FfJ9O/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 5,
        title: "Strang Lila Short Film Trailer",
        category: ["editing", "translation", "featured"],
        thumbnail: "thumbnails/project5.jpg",
        previewUrl: null,
        description: "A high-tension, fast-paced trailer designed to tease the emotional and dramatic arc of the short film \"Layla.\" The goal was to build intense curiosity around her imprisonment and the social isolation she faces upon release.\nMy Role: Video Editor\n\nTeaser Pacing: Crafted a compelling, sharp sequence using quick cuts and high-impact transitions to grip the audience from the first second.\n\nSuspense Building: Structured the narrative fragments perfectly to highlight the conflict and create anticipation without spoiling the story.",
        role: "Film editor / Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1ls1Jd9tTaW7axUD8Ey7lmj0LAj9TiXME/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 6,
        title: "The Ballet Girls",
        category: ["editing", "color", "featured"],
        thumbnail: "thumbnails/project6.jpg",
        previewUrl: null,
        description: "A captivating visual piece that pulls back the curtain on the world of ballet, capturing the dedication, intense exhaustion, and physical struggles dancers endure during training.\n\nRhythmic Editing: Crafted a compelling pace that contrasts their elegant movements with the heavy physical toll of rehearsals.\n\nDramatic Grading: Blended soft, graceful tones for performances with harsh, high-contrast looks to amplify the sweat and strain.",
        role: "Editor & Colorist",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1XlQdXfbkVtkUtOTXTOTxsw2zJKPK9DIq/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 7,
        title: "Nubian Short Film",
        category: ["translation", "featured"],
        thumbnail: "thumbnails/project7.jpg",
        previewUrl: null,
        description: "A cultural documentary exploring the ancient stories, lifestyle, and historical struggles of the Nubian people in Egypt to preserve their unique heritage.\n\nCultural Translation: Translated dialogue and testimonies from Arabic to English, preserving cultural nuances and emotional depth.\n\nSubtitle Timing: Programmed precise subtitle syncing to ensure seamless readability without distracting from the visual storytelling.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1BNz4QaelfFRHiPLnjMrTTYe_BdthyL7y/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 8,
        title: "Masrya Short Film",
        category: ["translation"],
        thumbnail: "thumbnails/project8.jpg",
        previewUrl: null,
        description: "A compelling anthology short film that highlights the vital role of women in Egyptian society by weaving together the distinct stories of multiple unique characters.\nMy Role: Subtitler & Translator\n\nDialogue Translation: Translated the diverse stories and dialogue into English, ensuring the local Egyptian cultural context and emotional depth were accurately conveyed.\n\nSubtitle Engineering: Managed precise timing and synchronization for the text to provide an easy, distraction-free reading experience for international viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1VG9VgbMJtQMLtA-J7p7EmKEeNAhhyBJe/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 9,
        title: "BS Perfumes",
        category: ["editing", "color", "featured"],
        thumbnail: "thumbnails/project9.jpg",
        previewUrl: null,
        description: "A cinematic and high-end commercial video showcasing the luxurious fragrance collection of an Emirati brand, designed with a sophisticated and premium visual aesthetic.\nMy Role: Editor, Colorist & Music Supervisor\n\nCinematic Editing & Pacing: Crafted sleek, elegant cuts synced perfectly with a premium soundtrack to elevate the brand's luxurious image.\n\nLuxury Color Grading: Applied a rich, polished color grade to highlight the product design, glass textures, and premium feel of the perfumes.",
        role: "Editor, Colorist & Music Supervisor",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1xPTelvjDZe03GKDMGiVNnsNIU9P0vv9e/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 10,
        title: "BS Hospitality",
        category: ["editing", "color", "featured"],
        thumbnail: "thumbnails/project10.jpg",
        previewUrl: null,
        description: "A sophisticated promotional video showcasing an Emirati company specializing in premium wedding and event hospitality, designed to reflect their high-end service and luxury standards.\nMy Role: Editor, Colorist & Music Supervisor\n\nCinematic Pacing: Combined seamless, elegant editing with a carefully curated soundtrack to highlight the premium and welcoming atmosphere of the events.\n\nLuxury Color Grading: Applied a warm, polished, and high-end color grade to enhance the beauty of the setups, lighting, and hospitality details.",
        role: "Editor, Colorist & Music Supervisor",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1wOpWc7CQxgcc8DxcPZe4LYP9ZQU3yP2_/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 11,
        title: "BS Perfumes 2",
        category: ["editing", "color"],
        thumbnail: "thumbnails/project11.jpg",
        previewUrl: null,
        description: "A cinematic and high-end commercial video showcasing the luxurious fragrance collection of an Emirati brand, designed with a sophisticated and premium visual aesthetic.\nMy Role: Editor, Colorist & Music Supervisor\n\nCinematic Editing & Pacing: Crafted sleek, elegant cuts synced perfectly with a premium soundtrack to elevate the brand's luxurious image.\n\nLuxury Color Grading: Applied a rich, polished color grade to highlight the product design, glass textures, and premium feel of the perfumes.",
        role: "Editor, Colorist & Music Supervisor",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1kOyWpq03X4MoqDH55xm196e04FdY1tKI/preview",
        aspect: "landscape",
        originalPost: ""
    },
    {
        id: 12,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project12.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/12VpCjdZInGjsOM-1N8Mx34L2t18CEDMT/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/v/18gtEfcuSt/"
    },
    {
        id: 13,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project13.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1fG8645G8_VEXYxSky9QnEpeflB5YGQGG/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/v/17d3jqvn3V/"
    },
    {
        id: 14,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project14.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1jyjayaP2sPxziyjwDCzEwLL--J81d9FN/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/v/1D71ChjMrU/"
    },
    {
        id: 15,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project15.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1staSZySInlcOgHhDlz5AVC89VTiUSG25/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/v/1FAQ27dsoX/"
    },
    {
        id: 16,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project16.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1OX5uol2j55cDx-w7U-HRrcSLoqjpdK9s/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/reel/938147480875096"
    },
    {
        id: 17,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project17.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1WC_FMj0wUaVnVa10XK_Usx0gDODKNyAj/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/reel/1763089927546647"
    },
    {
        id: 18,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project18.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1QouY1mFICqBKagysze0CZ8laA3uzZTuU/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/v/17cchSfkc1/"
    },
    {
        id: 19,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project19.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1B5dMYrEyKA3dH9udQTyz1HOI8KuVxtOP/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/reel/397823062876992"
    },
    {
        id: 20,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project20.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1vEb6v5v4i7kjLpSE6006MVnCASs8Slzh/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/v/1JU66mVZfz/"
    },
    {
        id: 21,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project21.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1Sp7OmtQ_yNITTFkxVMdhT3UAhmOYIbEO/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/v/1W6B1PPbt9/"
    },
    {
        id: 22,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project22.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1MOOIoS33HawAZPffasFyA7qi_nD80i4R/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/reel/887708776538856"
    },
    {
        id: 23,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project23.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1EtqeSct5W17WEXODEtj43jufK2HYCLNz/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/v/1ChG1sZPHc/"
    },
    {
        id: 24,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project24.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1M4ckzltGXLETnkeu9eah2oSev1sqk-yS/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/v/18MCDBAe9j/"
    },
    {
        id: 25,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation", "featured"],
        thumbnail: "thumbnails/project25.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1b8JUtTRCIfUWfUPyXHHD1_xyTJzwRI9v/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/reel/357597543504090"
    },
    {
        id: 26,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project26.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1vtKXvuGHrv11oetqtiwg9Imw2X8_2nkb/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/v/193MWbSZWN/"
    },
    {
        id: 27,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project27.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1BRE0YwKa8w5iUrEEDED0vIz5kOMb_Xap/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/reel/940250344253167"
    },
    {
        id: 28,
        title: "Mohammed Shami – Influencer Content (Translation)",
        category: ["translation"],
        thumbnail: "thumbnails/project28.jpg",
        previewUrl: null,
        description: "A series of engaging food vlogs for the well-known Egyptian influencer Mohammed Shami, reviewing diverse restaurants across the United States with the goal of expanding his audience and breaking into the US market.\n\nArabic to English Translation: Translated vibrant street-food reviews and dialogue from Egyptian Arabic to English, maintaining his comedic timing, energetic tone, and unique personality.\n\nAudience Growth Strategy: Engineered precise and dynamic subtitle timing optimized for social media, ensuring the content is accessible and highly engaging for American viewers.",
        role: "Subtitler & Translator",
        tools: ["Adobe Premiere Pro", "Subtitle Edit"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1aRX8UqumMAm1jXZSWE5o4Z00VaALjEac/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/reel/414288234542459"
    },
    {
        id: 29,
        title: "Teleperformance Egypt – Eid Al-Fitr Campaign",
        category: ["editing", "color"],
        thumbnail: "thumbnails/project29.jpg",
        previewUrl: null,
        description: "A unique, fully AI-generated festive video created for Teleperformance Egypt to celebrate Eid Al-Fitr, designed to capture the holiday's joyful spirit through cutting-edge technology.\n\nAI Footage & Pacing: Seamlessly matched cuts and synchronized the AI-generated visuals to create a cohesive, energetic, and engaging festive rhythm.\n\nStylized Grading & Sound: Enhanced the digital assets with vibrant color grading and a curated soundtrack to elevate the video's emotional and cinematic impact.",
        role: "Video Editor,AI animation, sound design& Colorist ",
        tools: ["Adobe Premiere Pro", "Color correction", "AI generation"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/15qTuTJ2N0TUmqV43ZHJaic8KtdVQARr5/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/r/1QZJkQPaGy/"
    },
    {
        id: 30,
        title: "Teleperformance Egypt – Ramadan Charity Campaign",
        category: ["editing", "color"],
        thumbnail: "thumbnails/project30.jpg",
        previewUrl: null,
        description: "A heartwarming corporate social responsibility (CSR) video documenting Teleperformance Egypt's charity event, where employees gathered to pack Ramadan food boxes for families in need.\n\nProduction & Editing: Filmed the live charity event and crafted an uplifting, fast-paced narrative that highlights teamwork and community spirit.\n\nCinematic Color & Sound: Applied warm, inspiring color grading and paired it with an emotional soundtrack to enhance the video's positive and impactful message.",
        role: "Videographer,Video Editor, sound design& Colorist ",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1cOmuUZCvNKlprkDOz2CPvEj0mTr90_9S/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/r/15vDdLCXCBx/"
    },
    {
        id: 31,
        title: "Teleperformance Egypt – Sports Tournament",
        category: ["editing", "color"],
        thumbnail: "thumbnails/project31.jpg",
        previewUrl: null,
        description: "An energetic corporate sports video documenting Teleperformance Egypt's exciting football and padel tournament organized for company employees.\n\nAction Videography: Captured high-intensity, fast-paced match footage, securing the best angles of employee goals, rallies, and team celebrations.\n\nVibrant Color Grading: Applied a dynamic, punchy color grade to enhance the green fields, court textures, and athletic energy of the event.",
        role: "Videographer,Video Editor, sound design& Colorist ",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1Nif0Q8OV-bJix240KO1KPnWR0Tangc1Y/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/r/1DvqCytLYj/"
    },
    {
        id: 32,
        title: "Teleperformance Egypt – Campus Career Fair",
        category: ["editing", "color", "featured"],
        thumbnail: "thumbnails/project32.jpg",
        previewUrl: null,
        description: "A dynamic promotional video capturing Teleperformance Egypt's recruitment presence and engagement across multiple university career fairs throughout Egypt.\n\nOn-Campus Videography: Filmed live interactions, student interviews, and booth activity across various university campuses to showcase the company's youth recruitment drive.\n\nEnergetic Color & Sound: Applied a bright, professional color grade and paired it with an upbeat soundtrack to reflect a vibrant, corporate, and career-focused atmosphere.",
        role: "Videographer,Video Editor, sound design& Colorist ",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1q7eW_7maawsOnyU2cyV3LKg_G6Iq8ltZ/preview",
        aspect: "landscape",
        originalPost: "https://www.facebook.com/share/v/1BSQ8GWDCV/"
    },
    {
        id: 33,
        title: "Teleperformance Egypt – Alexandria Eid Al-Adha Celebration",
        category: ["editing", "color", "featured"],
        thumbnail: "thumbnails/project33.jpg",
        previewUrl: null,
        description: "A festive corporate video capturing the high-energy Eid Al-Adha celebrations held for employees across Teleperformance branches in Alexandria.\nMy Role: Videographer, Editor, Colorist & Music Supervisor\n\nAlexandria Production: Filmed the live celebrations on-site at the Alexandria branches, capturing employee interactions, festive decorations, and joyful moments.\n\nCreative Post-Production: Edited the footage with rhythmic cuts, applied a vibrant color grade, and selected an upbeat soundtrack to highlight the holiday spirit and corporate culture.",
        role: "Videographer,Video Editor, sound design& Colorist ",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/1V14on_KbudXbJy_MXB9BFRt14l0-EPxE/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/100064726327101/videos/pcb.1429993362501528/1801425011215899"
    },
    {
        id: 34,
        title: "Teleperformance Egypt – World Cup Coverage",
        category: ["editing", "color"],
        thumbnail: "thumbnails/project34.jpg",
        previewUrl: null,
        description: "A fast-paced corporate highlight video capturing the high stakes, tension, and pure joy of Teleperformance Egypt employees during the World Cup.\nHighlights: Energetic cuts, stadium-like sound design, and vibrant color grading to showcase the electrifying workplace culture.",
        role: "Videographer,Video Editor, sound design& Colorist ",
        tools: ["Adobe Premiere Pro", "Color correction"],
        mediaType: "video",
        mediaUrl: "https://drive.google.com/file/d/19IOzlzoSc-zw5-VmeAYH2azk5PYWmmxl/preview",
        aspect: "portrait",
        originalPost: "https://www.facebook.com/share/r/1JyVnjHaXE/"
    }
];

/* ==========================================================================
   V4 PORTFOLIO CONTROLLER — ISLAM ALI VISUAL IDENTITY & MOTION EDITION
   1. Two-font / single-Ember-accent calibrated system
   2. "The Invisible Editors" choreographed multi-cursor + kinetic slate intro
   3. "The Match Cut" interactive geometric association workbench
   4. Live Pacing Splicer, Native 9:16 Stage, 34-Work Archive & Screening Modal
   ========================================================================== */

const escapeHtml = (value) => {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
};

const byId = (id) => projectsData.find((p) => p.id === id);

const getProjectDiscipline = (project) => {
    if (project.id <= 7) return 'Narrative Film';
    if (project.id >= 8 && project.id <= 10) return 'Commercial Spot';
    if (project.id >= 11 && project.id <= 28) return 'Bilingual Subtitling';
    return '9:16 Live & Social';
};

const getAspectRatio = (project) => {
    if (!project) return '16:9';
    return project.aspect === 'portrait' ? '9:16' : '16:9';
};

const getCategoryText = (project) => {
    if (!project || !project.category) return '';
    return Array.isArray(project.category) ? project.category.join(' / ') : String(project.category);
};

const getToolsText = (project) => {
    if (!project || !project.tools) return 'Adobe Premiere Pro';
    return Array.isArray(project.tools) ? project.tools.join(', ') : String(project.tools);
};

const getDisplayTitle = (project) => (project && project.title ? project.title : 'Untitled Work');

const getProjectShortName = (project) => {
    const title = getDisplayTitle(project);
    return title
        .replace(/\s+Short\s+Film$/i, '')
        .replace(/\s+Commercial$/i, '')
        .trim();
};

const matchesArchiveFilter = (project, filter) => {
    if (filter === 'all') return true;
    const cat = getCategoryText(project).toLowerCase();
    const role = String(project.role || '').toLowerCase();
    const tools = getToolsText(project).toLowerCase();
    const title = String(project.title || '').toLowerCase();

    if (filter === 'films') {
        return project.id <= 7;
    }
    if (filter === 'commercial') {
        return (project.id >= 8 && project.id <= 10) || cat.includes('commercial');
    }
    if (filter === 'events') {
        return title.includes('teleperformance') || title.includes('out of z box');
    }
    if (filter === 'social') {
        return project.aspect === 'portrait' || cat.includes('social') || project.id >= 11;
    }
    if (filter === 'color') {
        return cat.includes('color') || role.includes('color');
    }
    if (filter === 'translation') {
        return cat.includes('translation') || role.includes('subtitler') || role.includes('translator') || tools.includes('subtitle edit');
    }
    return true;
};

/* ==========================================================================
   1. V12 NON-BLOCKING TWO-CURSOR EDITOR ENTRY ASSEMBLY
   ========================================================================== */
function initEditorEntryAssembly() {
    const root = document.documentElement;
    const heroSection = document.getElementById('cold-open');
    const headlineEl = document.getElementById('heroHeadline');
    const railEl = document.getElementById('pageTimelineRail');
    const viewportEl = document.getElementById('timelineNleViewport');
    const needleEl = document.getElementById('timelinePlayheadNeedle');
    const clipSlots = railEl ? Array.from(railEl.querySelectorAll('.nle-clip-slot')) : [];

    const state = {
        active: false,
        completed: false,
        skipped: true,
        cursorsRendered: 0
    };
    window.__editorEntryState = state;

    const prefersLowMotion = () => {
        const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        return reduced || Boolean(conn && conn.saveData);
    };

    const forceCompleteClean = () => {
        root.classList.remove('hero-editor-assembly', 'is-stage-settled');
        clipSlots.forEach((slot) => {
            slot.classList.remove('is-assembly-pending', 'is-cut-seam-lit');
            slot.classList.add('is-assembly-landed');
        });
        if (headlineEl) {
            const lead = headlineEl.querySelector('.lead-line');
            const em = headlineEl.querySelector('em');
            if (lead && lead.querySelector('.ty-char')) lead.textContent = 'The Cut Is';
            if (em && em.querySelector('.ty-char')) em.textContent = 'The Story.';
            const caret = headlineEl.querySelector('.hero-type-caret');
            if (caret) caret.remove();
        }
        const stage = document.getElementById('editorEntryStage');
        if (stage) stage.remove();
    };

    if (!root.classList.contains('hero-editor-assembly') || prefersLowMotion() || !heroSection || !headlineEl) {
        forceCompleteClean();
        return;
    }

    try {
        window.sessionStorage.setItem('islamAliIntroSeen', '1');
    } catch (_) {}

    const wrapGlyphs = (el) => {
        if (!el) return [];
        const txt = el.textContent || '';
        el.textContent = '';
        const spans = [];
        for (let i = 0; i < txt.length; i += 1) {
            const s = document.createElement('span');
            s.className = 'ty-char';
            s.textContent = txt[i];
            el.appendChild(s);
            spans.push(s);
        }
        return spans;
    };

    const leadEl = headlineEl.querySelector('.lead-line');
    const emEl = headlineEl.querySelector('em');
    const typedChars = [...wrapGlyphs(leadEl), ...wrapGlyphs(emEl)];
    const caretEl = document.createElement('span');
    caretEl.className = 'hero-type-caret';
    caretEl.setAttribute('aria-hidden', 'true');
    if (emEl) emEl.appendChild(caretEl);
    else headlineEl.appendChild(caretEl);

    clipSlots.forEach((slot) => slot.classList.add('is-assembly-pending'));

    const isMobile = window.innerWidth <= 767;
    const cursorSvg = '<svg class="editor-cursor-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 2.5L19.5 11.2L12.8 13.4L10.3 20.5L4.5 2.5Z" fill="#f3f0ea" stroke="#070709" stroke-width="1.6" stroke-linejoin="round"/></svg>';

    const stage = document.createElement('div');
    stage.className = 'editor-entry-cursors';
    stage.id = 'editorEntryStage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = `
        <div class="editor-cursor-pointer" id="entryCursorA">
            ${cursorSvg}
            <span class="editor-cursor-tag">${isMobile ? 'DECK' : 'DECK · CUT'}</span>
        </div>
        <div class="editor-cursor-pointer" id="entryCursorB">
            ${cursorSvg}
            <span class="editor-cursor-tag">${isMobile ? 'CUT' : 'TITLE · IN'}</span>
        </div>
        <span class="editor-cursor-ring" id="entryRingA"></span>
        <span class="editor-cursor-ring" id="entryRingB"></span>
    `;
    document.body.appendChild(stage);

    const cursorA = document.getElementById('entryCursorA');
    const cursorB = document.getElementById('entryCursorB');
    const ringA = document.getElementById('entryRingA');
    const ringB = document.getElementById('entryRingB');

    state.active = true;
    state.skipped = false;
    state.cursorsRendered = 2;

    const totalMs = isMobile ? 1320 : 1780;
    const startTime = performance.now();
    let rafId = null;
    let ringATriggered = false;
    let ringBTriggered = false;
    let cleanedUp = false;

    const pulseRing = (ringEl, x, y) => {
        if (!ringEl) return;
        ringEl.style.left = `${x.toFixed(1)}px`;
        ringEl.style.top = `${y.toFixed(1)}px`;
        ringEl.classList.remove('is-pulsing');
        void ringEl.offsetWidth;
        ringEl.classList.add('is-pulsing');
    };

    const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
    const easeOut = (t) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

    const finishAssembly = () => {
        if (cleanedUp) return;
        cleanedUp = true;
        if (rafId) window.cancelAnimationFrame(rafId);
        state.active = false;
        state.completed = true;
        forceCompleteClean();
    };

    const earlyInterrupt = () => {
        if (cleanedUp) return;
        if ((window.scrollY || window.pageYOffset || 0) > 120) {
            finishAssembly();
        }
    };
    window.addEventListener('scroll', earlyInterrupt, { passive: true, once: true });

    const tick = (now) => {
        if (cleanedUp) return;
        const elapsed = Math.max(0, now - startTime);
        const progress = Math.min(1, elapsed / totalMs);

        // Measure dynamic targets accurately so slim strip layout changes never misalign pointers
        const viewportRect = viewportEl ? viewportEl.getBoundingClientRect() : (railEl ? railEl.getBoundingClientRect() : null);
        const headRect = headlineEl.getBoundingClientRect();

        // Cursor A: sweeps slim strip frames left-to-right (0..48%), clicks frame 01 to lock playhead (48..62%)
        if (cursorA && viewportRect && viewportRect.width > 40) {
            const firstSlot = clipSlots[0] ? clipSlots[0].getBoundingClientRect() : viewportRect;
            const lastSlot = clipSlots[clipSlots.length - 1]
                ? clipSlots[clipSlots.length - 1].getBoundingClientRect()
                : viewportRect;
            const hitPad = viewportEl ? (parseFloat(window.getComputedStyle(viewportEl).getPropertyValue('--clip-hit-pad') || '0') || 0) : 0;
            const visualClipH = Math.max(22, firstSlot.height - hitPad);

            const sweepEnd = isMobile ? 0.44 : 0.48;
            const snapEnd = isMobile ? 0.58 : 0.62;
            const aStartX = Math.max(10, Math.max(viewportRect.left + 10, firstSlot.left + 10));
            const aEndX = isMobile
                ? Math.min(window.innerWidth - 58, Math.max(aStartX + 36, viewportRect.right - 48))
                : Math.min(window.innerWidth - 88, lastSlot.right - 18);
            const aY = Math.max(10, firstSlot.top + visualClipH * 0.5);

            let ax = aStartX;
            let ay = aY;
            let aOpacity = 1;

            if (progress < sweepEnd) {
                const u = easeOut(progress / sweepEnd);
                ax = lerp(aStartX, aEndX, u);
                const revealCount = Math.ceil(u * clipSlots.length);
                clipSlots.forEach((slot, i) => {
                    if (i < revealCount && slot.classList.contains('is-assembly-pending')) {
                        slot.classList.remove('is-assembly-pending');
                        slot.classList.add('is-assembly-landed', 'is-cut-seam-lit');
                        setTimeout(() => slot.classList.remove('is-cut-seam-lit'), 180);
                    }
                });
            } else if (progress < snapEnd) {
                clipSlots.forEach((slot) => {
                    if (slot.classList.contains('is-assembly-pending')) {
                        slot.classList.remove('is-assembly-pending');
                        slot.classList.add('is-assembly-landed', 'is-cut-seam-lit');
                        setTimeout(() => slot.classList.remove('is-cut-seam-lit'), 180);
                    }
                });
                const u = easeOut((progress - sweepEnd) / (snapEnd - sweepEnd));
                ax = lerp(aEndX, aStartX + 8, u);
                if (!ringATriggered && u > 0.82) {
                    ringATriggered = true;
                    pulseRing(ringA, ax, ay);
                    const homeClip = clipSlots[0] ? clipSlots[0].querySelector('.timeline-clip') : null;
                    if (homeClip) {
                        homeClip.classList.add('is-cut-triggered');
                        setTimeout(() => homeClip.classList.remove('is-cut-triggered'), 380);
                    }
                    if (needleEl) {
                        needleEl.classList.add('is-snapped');
                        setTimeout(() => { if (needleEl) needleEl.classList.remove('is-snapped'); }, 180);
                    }
                }
            } else {
                const fadeU = (progress - snapEnd) / 0.14;
                ax = aStartX + 8;
                aOpacity = Math.max(0, 1 - fadeU);
            }

            cursorA.style.opacity = aOpacity.toFixed(3);
            cursorA.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0)`;
        }

        // Cursor B: glides onto headline (8..24%), clicks, tracks typing characters (24..84%), fades cleanly
        if (cursorB && headRect.height > 10) {
            const glideStart = 0.08;
            const typeStart = 0.24;
            const typeEnd = 0.84;
            const firstCharRect = (typedChars[0] || headlineEl).getBoundingClientRect();
            const initX = Math.min(window.innerWidth - 70, headRect.left + headRect.width * 0.52);
            const initY = Math.max(headRect.bottom + 26, window.innerHeight * 0.72);
            const entryTargetX = Math.max(8, firstCharRect.left - 2);
            const entryTargetY = firstCharRect.height > 0 ? firstCharRect.top + firstCharRect.height * 0.62 : headRect.top + 18;
            const typeCount = Math.floor(Math.max(0, Math.min(1, (progress - typeStart) / (typeEnd - typeStart))) * typedChars.length);

            let bx = initX;
            let by = initY;
            let bOpacity = progress >= glideStart ? 1 : 0;

            if (progress >= glideStart && progress < typeStart) {
                const u = easeOut((progress - glideStart) / (typeStart - glideStart));
                bx = lerp(initX, entryTargetX, u);
                by = lerp(initY, entryTargetY, u);
                if (!ringBTriggered && u > 0.86) {
                    ringBTriggered = true;
                    pulseRing(ringB, bx, by);
                    if (caretEl && typedChars[0] && typedChars[0].parentElement) {
                        typedChars[0].parentElement.insertBefore(caretEl, typedChars[0]);
                    }
                }
            } else if (progress >= typeStart && progress <= typeEnd) {
                for (let c = 0; c < typeCount; c += 1) {
                    if (typedChars[c]) typedChars[c].classList.add('is-typed');
                }
                const targetSpan = typedChars[Math.max(0, typeCount - 1)] || caretEl;
                const charRect = targetSpan.getBoundingClientRect();
                if (charRect.width >= 0 && charRect.height > 0) {
                    bx = Math.min(window.innerWidth - 52, charRect.right + 5);
                    by = charRect.top + charRect.height * 0.65;
                }
                if (typeCount >= 1 && caretEl && caretEl.parentElement) {
                    const lastTyped = typedChars[Math.max(0, typeCount - 1)];
                    if (lastTyped && lastTyped.nextSibling !== caretEl) {
                        lastTyped.parentElement.insertBefore(caretEl, lastTyped.nextSibling);
                    }
                }
            } else if (progress > typeEnd) {
                typedChars.forEach((span) => span.classList.add('is-typed'));
                const lastRect = (typedChars[typedChars.length - 1] || headlineEl).getBoundingClientRect();
                bx = Math.min(window.innerWidth - 52, lastRect.right + 12);
                by = lastRect.top + lastRect.height * 0.65;
                bOpacity = Math.max(0, 1 - (progress - typeEnd) / 0.14);
            }

            cursorB.style.opacity = bOpacity.toFixed(3);
            cursorB.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0)`;
        }

        if (progress > 0.52 && !root.classList.contains('is-stage-settled')) {
            root.classList.add('is-stage-settled');
        }

        if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
        } else {
            finishAssembly();
        }
    };

    rafId = window.requestAnimationFrame(tick);
}

/* ==========================================================================
   2. OPT-IN CUT SOUND ENGINE, NAVIGATION BAR & TWO-TIER NLE TIMELINE
   ========================================================================== */
function initCutSoundEngine() {
    const STORAGE_KEY = 'islamAliCutSound';
    const CUT_WAV_URL = 'assets/audio/cut-transition.wav';
    const TOGGLE_WAV_URL = 'assets/audio/sound-toggle.wav';
    const COOLDOWN_MS = 260;

    const navBtn = document.getElementById('navSoundToggleBtn');
    const navLabel = document.getElementById('navSoundLabel');
    const drawerBtn = document.getElementById('drawerSoundToggleBtn');
    const drawerLabel = document.getElementById('drawerSoundLabel');

    let enabled = false;
    try {
        enabled = window.localStorage.getItem(STORAGE_KEY) === 'on';
    } catch (_) {
        enabled = false;
    }

    let audioCtx = null;
    let buffersLoaded = false;
    let buffersLoading = null;
    let cutBuffer = null;
    let toggleBuffer = null;
    let activeSource = null;
    let fallbackAudio = null;
    let lastPlayMs = 0;

    const metrics = {
        enabled: false,
        playCount: 0,
        toggleCount: 0,
        suppressedCount: 0,
        lastReason: '',
        lastPlayedAt: 0
    };
    window.__cutSoundState = metrics;

    const syncButtons = () => {
        metrics.enabled = enabled;
        [navBtn, drawerBtn].forEach((btn) => {
            if (btn) btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
        });
        if (navLabel) navLabel.textContent = enabled ? 'Sound On' : 'Sound Off';
        if (drawerLabel) drawerLabel.textContent = enabled ? 'Cut Sound: On' : 'Cut Sound: Off';
    };

    const getShowreelSuppressed = () => {
        const modal = document.getElementById('showreelModal');
        const video = document.getElementById('masterShowreelVideo');
        if (modal && modal.getAttribute('aria-hidden') === 'false') return true;
        if (video && !video.paused && !video.ended) return true;
        return false;
    };

    const stopAllCutAudio = () => {
        if (activeSource) {
            try { activeSource.stop(0); } catch (_) {}
            try { activeSource.disconnect(); } catch (_) {}
            activeSource = null;
        }
        if (fallbackAudio) {
            try {
                fallbackAudio.pause();
                fallbackAudio.currentTime = 0;
            } catch (_) {}
        }
    };

    const ensureAudioReady = () => {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return Promise.resolve(false);
        if (!audioCtx) {
            try {
                audioCtx = new Ctx();
            } catch (_) {
                return Promise.resolve(false);
            }
        }
        if (audioCtx.state === 'suspended') {
            try { audioCtx.resume().catch(() => {}); } catch (_) {}
        }
        if (buffersLoaded) return Promise.resolve(true);
        if (buffersLoading) return buffersLoading;

        const decodeUrl = (url) =>
            fetch(url, { cache: 'force-cache' })
                .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error('HTTP ' + res.status))))
                .then((arr) => audioCtx.decodeAudioData(arr))
                .catch(() => null);

        buffersLoading = Promise.all([decodeUrl(CUT_WAV_URL), decodeUrl(TOGGLE_WAV_URL)]).then(([cBuf, tBuf]) => {
            cutBuffer = cBuf;
            toggleBuffer = tBuf;
            buffersLoaded = Boolean(cBuf || tBuf);
            buffersLoading = null;
            return buffersLoaded;
        });
        return buffersLoading;
    };

    const playWav = (kind, reason = 'chapter') => {
        if (!enabled) {
            metrics.suppressedCount += 1;
            metrics.lastReason = `${reason}:disabled`;
            return false;
        }
        if (kind === 'cut' && getShowreelSuppressed()) {
            metrics.suppressedCount += 1;
            metrics.lastReason = `${reason}:showreel`;
            return false;
        }
        const now = performance.now();
        if (kind === 'cut' && now - lastPlayMs < COOLDOWN_MS) {
            metrics.suppressedCount += 1;
            metrics.lastReason = `${reason}:cooldown`;
            return false;
        }

        stopAllCutAudio();
        if (kind === 'cut') {
            lastPlayMs = now;
            metrics.playCount += 1;
        } else {
            metrics.toggleCount += 1;
        }
        metrics.lastReason = `${kind}:${reason}`;
        metrics.lastPlayedAt = Math.round(now);

        const targetUrl = kind === 'toggle' ? TOGGLE_WAV_URL : CUT_WAV_URL;
        const targetGain = kind === 'toggle' ? 0.16 : 0.22;

        const playFallback = () => {
            try {
                if (!fallbackAudio) fallbackAudio = new Audio();
                fallbackAudio.src = targetUrl;
                fallbackAudio.volume = targetGain;
                fallbackAudio.currentTime = 0;
                const p = fallbackAudio.play();
                if (p && typeof p.catch === 'function') p.catch(() => {});
            } catch (_) {}
        };

        if (audioCtx && (kind === 'toggle' ? toggleBuffer : cutBuffer)) {
            try {
                if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
                const buf = kind === 'toggle' ? toggleBuffer : cutBuffer;
                const src = audioCtx.createBufferSource();
                const gain = audioCtx.createGain();
                gain.gain.value = targetGain;
                src.buffer = buf;
                src.connect(gain);
                gain.connect(audioCtx.destination);
                src.onended = () => {
                    if (activeSource === src) activeSource = null;
                    try { src.disconnect(); gain.disconnect(); } catch (_) {}
                };
                activeSource = src;
                src.start(0);
                return true;
            } catch (_) {
                playFallback();
                return true;
            }
        }

        ensureAudioReady().then((ok) => {
            if (ok && kind === 'cut' && !getShowreelSuppressed() && enabled && audioCtx && cutBuffer && !activeSource) {
                try {
                    const src = audioCtx.createBufferSource();
                    const gain = audioCtx.createGain();
                    gain.gain.value = targetGain;
                    src.buffer = cutBuffer;
                    src.connect(gain);
                    gain.connect(audioCtx.destination);
                    src.onended = () => {
                        if (activeSource === src) activeSource = null;
                    };
                    activeSource = src;
                    src.start(0);
                } catch (_) {
                    playFallback();
                }
            }
        });
        playFallback();
        return true;
    };

    const handleToggle = () => {
        enabled = !enabled;
        try {
            window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
        } catch (_) {}
        syncButtons();
        if (enabled) {
            ensureAudioReady().then(() => {
                if (enabled) playWav('toggle', 'enable');
            });
        } else {
            stopAllCutAudio();
        }
    };

    if (navBtn) navBtn.addEventListener('click', handleToggle);
    if (drawerBtn) drawerBtn.addEventListener('click', handleToggle);

    let flashTimer = null;
    let landTimer = null;
    let readoutTimer = null;

    window.stopAllCutAudio = stopAllCutAudio;
    window.playCutTransitionSound = (reason = 'chapter') => playWav('cut', reason);
    window.triggerDeliberateCutFeedback = (sectionId, clipEl = null) => {
        const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        if (typeof window.activateTimelineCutTarget === 'function') {
            window.activateTimelineCutTarget(sectionId, { immediate: reduced });
        }
        if (!reduced) {
            const targetClip = clipEl || document.querySelector(`.timeline-clip[data-section="${sectionId}"]`);
            if (targetClip) {
                targetClip.classList.remove('is-cut-triggered');
                void targetClip.offsetWidth;
                targetClip.classList.add('is-cut-triggered');
                clearTimeout(flashTimer);
                flashTimer = setTimeout(() => targetClip.classList.remove('is-cut-triggered'), 480);
            }
            const readoutEl = document.getElementById('nleSeqReadout');
            if (readoutEl) {
                readoutEl.classList.remove('is-readout-settled');
                void readoutEl.offsetWidth;
                readoutEl.classList.add('is-readout-settled');
                clearTimeout(readoutTimer);
                readoutTimer = setTimeout(() => readoutEl.classList.remove('is-readout-settled'), 280);
            }
            const targetSection = sectionId ? document.getElementById(sectionId) : null;
            if (targetSection) {
                targetSection.classList.remove('is-cut-landed');
                void targetSection.offsetWidth;
                targetSection.classList.add('is-cut-landed');
                clearTimeout(landTimer);
                landTimer = setTimeout(() => targetSection.classList.remove('is-cut-landed'), 660);
            }
        }
        playWav('cut', sectionId || 'chapter');
    };

    syncButtons();
}

function initMobileNavDrawer() {
    const navEl = document.getElementById('siteNav');
    const menuBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileNavDrawer');
    const navShowreelBtn = document.getElementById('navShowreelBtn');
    const drawerShowreelBtn = document.getElementById('drawerShowreelBtn');

    if (navShowreelBtn) {
        navShowreelBtn.addEventListener('click', () => {
            if (typeof window.openMasterShowreelModal === 'function') {
                window.openMasterShowreelModal(navShowreelBtn, 0);
            }
        });
    }

    if (!menuBtn || !drawer) return;

    let drawerRaf = null;
    const closeDrawer = () => {
        if (drawerRaf) {
            window.cancelAnimationFrame(drawerRaf);
            drawerRaf = null;
        }
        drawer.classList.remove('is-drawer-entering');
        drawer.hidden = true;
        drawer.style.top = '';
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Open navigation menu');
        if (navEl) navEl.classList.remove('is-drawer-open');
    };

    menuBtn.addEventListener('click', () => {
        const nextOpen = drawer.hidden;
        if (!nextOpen) {
            closeDrawer();
            return;
        }
        const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        const drawerLinks = drawer.querySelectorAll('.mobile-nav-link');
        drawerLinks.forEach((link, idx) => {
            link.style.transitionDelay = reduced ? '0ms' : `${idx * 22}ms`;
        });
        if (!reduced) drawer.classList.add('is-drawer-entering');
        const hitPad = navEl ? (parseFloat(window.getComputedStyle(navEl).getPropertyValue('--clip-hit-pad') || '0') || 0) : 0;
        drawer.style.top = navEl ? `${Math.max(48, Math.round(navEl.getBoundingClientRect().height - hitPad))}px` : '';
        drawer.hidden = false;
        menuBtn.setAttribute('aria-expanded', 'true');
        menuBtn.setAttribute('aria-label', 'Close navigation menu');
        if (navEl) navEl.classList.add('is-drawer-open');
        if (!reduced) {
            drawerRaf = window.requestAnimationFrame(() => {
                drawerRaf = window.requestAnimationFrame(() => {
                    drawer.classList.remove('is-drawer-entering');
                    drawerRaf = null;
                });
            });
        }
        if (typeof window.playCutTransitionSound === 'function') {
            window.playCutTransitionSound('drawer');
        }
    });

    if (drawerShowreelBtn) {
        drawerShowreelBtn.addEventListener('click', () => {
            closeDrawer();
            if (typeof window.openMasterShowreelModal === 'function') {
                window.openMasterShowreelModal(drawerShowreelBtn, 0);
            }
        });
    }

    drawer.querySelectorAll('a.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            const secId = link.getAttribute('data-section') || (link.getAttribute('href') || '').replace('#', '');
            closeDrawer();
            if (secId && typeof window.triggerDeliberateCutFeedback === 'function') {
                window.triggerDeliberateCutFeedback(secId, null);
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.hidden) {
            closeDrawer();
            menuBtn.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && !drawer.hidden) {
            closeDrawer();
        }
    }, { passive: true });
}

function initVerticalReelCarousel() {
    const deck = document.getElementById('verticalPosterDeck');
    const prevBtn = document.getElementById('verticalReelPrev');
    const nextBtn = document.getElementById('verticalReelNext');
    const cards = deck ? Array.from(deck.querySelectorAll('.poster-plate')) : [];
    if (!deck || !prevBtn || !nextBtn || cards.length < 2) return;

    let updateRaf = null;
    const updateButtons = () => {
        const maxScroll = Math.max(0, deck.scrollWidth - deck.clientWidth);
        const scrollLeft = Math.max(0, deck.scrollLeft);
        const deckRect = deck.getBoundingClientRect();
        const firstCardRect = cards[0].getBoundingClientRect();
        const startScroll = Math.max(0, firstCardRect.left - deckRect.left + scrollLeft);
        const hasCarousel = maxScroll > 2;
        prevBtn.disabled = !hasCarousel || scrollLeft <= startScroll + 2;
        nextBtn.disabled = !hasCarousel || scrollLeft >= maxScroll - 2;
    };
    const scheduleButtonUpdate = () => {
        if (updateRaf) return;
        updateRaf = window.requestAnimationFrame(() => {
            updateRaf = null;
            updateButtons();
        });
    };
    const scrollOneReel = (direction) => {
        const card = cards[0];
        const gap = parseFloat(window.getComputedStyle(deck).columnGap || window.getComputedStyle(deck).gap) || 0;
        const step = card ? card.getBoundingClientRect().width + gap : deck.clientWidth * 0.8;
        const reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        deck.scrollBy({ left: direction * step, behavior: reducedMotion ? 'auto' : 'smooth' });
        window.setTimeout(updateButtons, reducedMotion ? 0 : 360);
    };

    prevBtn.addEventListener('click', () => scrollOneReel(-1));
    nextBtn.addEventListener('click', () => scrollOneReel(1));
    deck.addEventListener('scroll', scheduleButtonUpdate, { passive: true });
    deck.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        scrollOneReel(event.key === 'ArrowLeft' ? -1 : 1);
    });
    window.addEventListener('resize', scheduleButtonUpdate, { passive: true });
    updateButtons();
}

function initPageTimelineRail() {
    const navEl = document.getElementById('siteNav');
    const railEl = document.getElementById('pageTimelineRail');
    const seqReadoutEl = document.getElementById('nleSeqReadout');
    const viewportEl = document.getElementById('timelineNleViewport');
    const trackCanvasEl = document.getElementById('timelineTrackCanvas');
    const rulerEl = document.getElementById('timelineRulerTrack');
    const needleEl = document.getElementById('timelinePlayheadNeedle');
    const rulerSegs = railEl ? Array.from(railEl.querySelectorAll('.nle-ruler-seg[data-section]')) : [];
    const clipSlots = railEl ? Array.from(railEl.querySelectorAll('.nle-clip-slot')) : [];
    const clips = railEl ? Array.from(railEl.querySelectorAll('.timeline-clip[data-section]')) : [];
    const sections = clips.map((clip) => document.getElementById(clip.getAttribute('data-section')));
    const chapterLabels = clips.map((clip) => {
        const label = (clip.querySelector('.clip-label') && clip.querySelector('.clip-label').textContent.trim()) || 'Section';
        return label.toUpperCase();
    });

    let ticking = false;
    let isRulerScrubbing = false;
    let deliberateTargetIdx = -1;
    let deliberateTargetY = 0;
    let deliberateStartTime = 0;
    let deliberateUntil = 0;
    let glideTimer = null;
    let userViewportPanUntil = 0;
    let programmaticViewportScrollUntil = 0;

    const getVisualHeaderHeight = () => {
        if (!navEl) return 102;
        const hitPad = parseFloat(window.getComputedStyle(navEl).getPropertyValue('--clip-hit-pad') || '0') || 0;
        const rectH = navEl.getBoundingClientRect().height || navEl.offsetHeight || 102;
        return Math.max(54, Math.round(rectH - hitPad));
    };

    const syncHeaderMetrics = () => {
        const visualH = getVisualHeaderHeight();
        document.documentElement.style.setProperty('--nav-sticky-offset', `${visualH + 8}px`);
        return visualH;
    };
    if (navEl) {
        navEl.addEventListener('transitionend', () => syncHeaderMetrics(), { passive: true });
    }

    const setPlayheadPx = (px) => {
        if (needleEl) needleEl.style.setProperty('--playhead-px', `${px.toFixed(1)}px`);
    };

    const cancelDeliberateGlide = () => {
        deliberateTargetIdx = -1;
        deliberateUntil = 0;
        clearTimeout(glideTimer);
        if (needleEl) needleEl.classList.remove('is-cut-gliding');
        if (typeof window.__setEditorialJumpTarget === 'function') {
            window.__setEditorialJumpTarget(null, false);
        }
    };

    const computeAnchors = (scrollY, maxScroll) => {
        const navHeight = syncHeaderMetrics();
        const anchors = sections.map((sec, idx) => {
            if (idx === 0 || !sec) return 0;
            const top = sec.getBoundingClientRect().top + scrollY;
            return Math.max(0, Math.min(maxScroll, top - navHeight - 8));
        });
        for (let i = 1; i < anchors.length; i += 1) {
            if (anchors[i] < anchors[i - 1]) anchors[i] = anchors[i - 1];
        }
        return anchors;
    };

    const setActiveClipState = (activeIndex, spanIdx, progInSpan) => {
        clips.forEach((clip, idx) => {
            const isActive = idx === activeIndex;
            clip.classList.toggle('is-active', isActive);
            if (rulerSegs[idx]) rulerSegs[idx].classList.toggle('is-active', isActive);
            if (isActive) {
                clip.setAttribute('aria-current', 'location');
            } else {
                clip.removeAttribute('aria-current');
            }

            let clipFill = 0;
            if (idx < spanIdx) clipFill = 1;
            else if (idx === spanIdx) clipFill = progInSpan;
            clip.style.setProperty('--clip-prog', clipFill.toFixed(4));
        });
        if (seqReadoutEl && chapterLabels[activeIndex]) {
            seqReadoutEl.textContent = chapterLabels[activeIndex];
        }
    };

    const markUserViewportPan = () => {
        userViewportPanUntil = performance.now() + 2000;
    };
    if (viewportEl) {
        viewportEl.addEventListener('touchstart', markUserViewportPan, { passive: true });
        viewportEl.addEventListener('pointerdown', markUserViewportPan, { passive: true });
        viewportEl.addEventListener('wheel', markUserViewportPan, { passive: true });
        viewportEl.addEventListener('scroll', () => {
            if (performance.now() > programmaticViewportScrollUntil) {
                markUserViewportPan();
            }
        }, { passive: true });
    }

    const scrollViewportToNeedle = (needlePx, smooth, forceCenter = false) => {
        if (!viewportEl || isRulerScrubbing || viewportEl.scrollWidth <= viewportEl.clientWidth + 4) return;
        const now = performance.now();
        if (!forceCenter) {
            if (now < userViewportPanUntil) return;
            const visibleLeft = viewportEl.scrollLeft;
            const visibleRight = visibleLeft + viewportEl.clientWidth;
            if (needlePx >= visibleLeft + 28 && needlePx <= visibleRight - 28) return;
        } else {
            userViewportPanUntil = 0;
        }
        const desiredLeft = Math.max(0, Math.min(viewportEl.scrollWidth - viewportEl.clientWidth, needlePx - viewportEl.clientWidth * 0.45));
        if (Math.abs(viewportEl.scrollLeft - desiredLeft) > 8) {
            programmaticViewportScrollUntil = now + (smooth ? 650 : 120);
            if (smooth && typeof viewportEl.scrollTo === 'function') {
                viewportEl.scrollTo({ left: desiredLeft, behavior: 'smooth' });
            } else {
                viewportEl.scrollLeft = desiredLeft;
            }
        }
    };

    let clearHistoryScroll = null;

    window.activateTimelineCutTarget = (sectionId, opts = {}) => {
        if (!opts.isHistory && typeof clearHistoryScroll === 'function') {
            clearHistoryScroll();
        }
        const targetIdx = clips.findIndex((c) => c.getAttribute('data-section') === sectionId);
        if (targetIdx < 0 || !trackCanvasEl || !clipSlots[targetIdx]) return;

        const scrollY = window.scrollY || window.pageYOffset || 0;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const anchors = computeAnchors(scrollY, maxScroll);
        const canvasWidth = trackCanvasEl.offsetWidth || 0;
        const slotLeft = clipSlots[targetIdx].offsetLeft;
        const slotW = clipSlots[targetIdx].offsetWidth;
        const atDocEnd = targetIdx === clips.length - 1 && anchors[targetIdx] >= maxScroll - 4;
        const targetNeedlePx = canvasWidth > 0
            ? Math.max(4, Math.min(canvasWidth - 4, slotLeft + (atDocEnd ? slotW : 0)))
            : 24;

        setActiveClipState(targetIdx, targetIdx, atDocEnd ? 1 : 0);

        if (typeof window.__setEditorialJumpTarget === 'function') {
            window.__setEditorialJumpTarget(sectionId, Boolean(opts.immediate));
        }

        if (opts.immediate) {
            cancelDeliberateGlide();
            setPlayheadPx(targetNeedlePx);
            if (rulerEl && canvasWidth > 0) rulerEl.setAttribute('aria-valuenow', String(Math.round((targetNeedlePx / canvasWidth) * 100)));
            scrollViewportToNeedle(targetNeedlePx, false, true);
            return;
        }

        deliberateTargetIdx = targetIdx;
        deliberateTargetY = anchors[targetIdx];
        deliberateStartTime = performance.now();
        deliberateUntil = deliberateStartTime + (opts.isHistory ? 1900 : 1200);
        clearTimeout(glideTimer);
        if (needleEl) {
            needleEl.classList.add('is-cut-gliding');
            setPlayheadPx(targetNeedlePx);
        }
        if (rulerEl && canvasWidth > 0) {
            rulerEl.setAttribute('aria-valuenow', String(Math.round((targetNeedlePx / canvasWidth) * 100)));
        }
        scrollViewportToNeedle(targetNeedlePx, true, true);
        const firstHopMs = opts.isHistory ? 450 : 420;
        const stepGlideSettle = () => {
            if (deliberateTargetIdx < 0) return;
            const curY = window.scrollY || window.pageYOffset || 0;
            const now = performance.now();
            if (Math.abs(curY - deliberateTargetY) <= 24 || now >= deliberateUntil) {
                cancelDeliberateGlide();
                update();
                return;
            }
            glideTimer = setTimeout(stepGlideSettle, Math.min(220, Math.max(60, Math.ceil(deliberateUntil - now))));
        };
        glideTimer = setTimeout(stepGlideSettle, firstHopMs);
    };

    const syncClipProportions = () => {
        if (!sections.length) return;
        const compactMobileTimeline = window.matchMedia('(max-width: 767px)').matches;
        const mobileWeights = [0, 1, 1, 0, 0, 1, 1];
        const mobilePrimarySections = new Set(['experience-edit', 'selected-work', 'about', 'contact']);
        clips.forEach((clip) => {
            const primaryMobileLink = mobilePrimarySections.has(clip.getAttribute('data-section'));
            if (compactMobileTimeline && !primaryMobileLink) {
                clip.setAttribute('aria-hidden', 'true');
                clip.setAttribute('tabindex', '-1');
            } else {
                clip.removeAttribute('aria-hidden');
                clip.removeAttribute('tabindex');
            }
        });
        const heights = sections.map((sec) => (sec ? Math.max(320, sec.offsetHeight) : 640));
        const avgH = heights.reduce((acc, h) => acc + h, 0) / heights.length;
        const cols = heights.map((h, idx) => {
            const weight = compactMobileTimeline
                ? (mobileWeights[idx] ?? 0)
                : Math.max(0.95, Math.min(1.58, Math.pow(h / Math.max(1, avgH), 0.36)));
            const wStr = weight.toFixed(3);
            if (clipSlots[idx]) clipSlots[idx].style.setProperty('--clip-weight', wStr);
            if (rulerSegs[idx]) rulerSegs[idx].style.setProperty('--clip-weight', wStr);
            return `${wStr}fr`;
        });
        if (railEl) railEl.style.setProperty('--nle-cols', cols.join(' '));
    };

    const update = () => {
        ticking = false;
        const scrollY = window.scrollY || window.pageYOffset || 0;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (navEl) navEl.classList.toggle('is-scrolled', scrollY > 36);

        if (!clips.length) return;
        const navHeight = syncHeaderMetrics();
        const probeY = scrollY + navHeight + Math.min(200, window.innerHeight * 0.24);
        const anchors = computeAnchors(scrollY, maxScroll);
        const count = clips.length;

        let spanIdx = 0;
        let progInSpan = 0;
        if (scrollY >= maxScroll - 3) {
            spanIdx = count - 1;
            progInSpan = 1;
        } else {
            for (let i = 0; i < count; i += 1) {
                const startY = anchors[i];
                const endY = i < count - 1 ? anchors[i + 1] : maxScroll;
                if (scrollY < endY || i === count - 1) {
                    spanIdx = i;
                    const span = Math.max(1, endY - startY);
                    progInSpan = Math.max(0, Math.min(1, (scrollY - startY) / span));
                    break;
                }
            }
        }

        const canvasWidth = trackCanvasEl ? trackCanvasEl.offsetWidth : 0;
        if (deliberateTargetIdx >= 0) {
            const now = performance.now();
            const arrived = Math.abs(scrollY - deliberateTargetY) <= 24;
            if ((now - deliberateStartTime >= 380 && arrived) || now >= deliberateUntil) {
                cancelDeliberateGlide();
            } else {
                setActiveClipState(deliberateTargetIdx, deliberateTargetIdx, deliberateTargetIdx === count - 1 && scrollY >= maxScroll - 4 ? 1 : 0);
                return;
            }
        }

        let needlePx = 24;
        if (canvasWidth > 0 && clipSlots[spanIdx]) {
            const slotLeft = clipSlots[spanIdx].offsetLeft;
            const slotW = clipSlots[spanIdx].offsetWidth;
            needlePx = Math.max(4, Math.min(canvasWidth - 4, slotLeft + progInSpan * slotW));
            setPlayheadPx(needlePx);
            if (rulerEl) rulerEl.setAttribute('aria-valuenow', String(Math.round((needlePx / canvasWidth) * 100)));
        }

        // Keep active clip visible horizontally inside mobile strip WITHOUT scrolling the page vertically
        scrollViewportToNeedle(needlePx, false);

        let activeIndex = 0;
        if (scrollY >= maxScroll - 3) {
            activeIndex = count - 1;
        } else {
            for (let i = count - 1; i >= 0; i -= 1) {
                const sec = sections[i];
                if (!sec) continue;
                const secTop = sec.getBoundingClientRect().top + scrollY;
                if (secTop <= probeY) {
                    activeIndex = i;
                    break;
                }
            }
        }

        setActiveClipState(activeIndex, spanIdx, progInSpan);
    };

    const scheduleUpdate = () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
    };

    const scrollFromRulerX = (clientX) => {
        if (!trackCanvasEl || !clipSlots.length) return;
        cancelDeliberateGlide();
        const rect = trackCanvasEl.getBoundingClientRect();
        const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
        const scrollY = window.scrollY || window.pageYOffset || 0;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const anchors = computeAnchors(scrollY, maxScroll);
        const count = clipSlots.length;

        let targetIdx = count - 1;
        let frac = 0;
        for (let i = 0; i < count; i += 1) {
            const left = clipSlots[i].offsetLeft;
            const width = Math.max(1, clipSlots[i].offsetWidth);
            if (x <= left + width || i === count - 1) {
                targetIdx = i;
                frac = Math.max(0, Math.min(1, (x - left) / width));
                break;
            }
        }
        const startY = anchors[targetIdx];
        const endY = targetIdx < count - 1 ? anchors[targetIdx + 1] : maxScroll;
        const targetY = Math.max(0, Math.min(maxScroll, startY + frac * (endY - startY)));
        window.scrollTo({ top: targetY, behavior: 'instant' });
        update();
    };

    if (rulerEl) {
        let activePointerId = null;
        rulerEl.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            cancelDeliberateGlide();
            isRulerScrubbing = true;
            if (typeof window.__setEditorialScrubbing === 'function') window.__setEditorialScrubbing(true);
            activePointerId = e.pointerId;
            try { rulerEl.setPointerCapture(e.pointerId); } catch (_) {}
            scrollFromRulerX(e.clientX);
        });
        rulerEl.addEventListener('pointermove', (e) => {
            if (!isRulerScrubbing || e.pointerId !== activePointerId) return;
            scrollFromRulerX(e.clientX);
        });
        const endScrub = (e) => {
            if (!isRulerScrubbing || (activePointerId !== null && e.pointerId !== activePointerId)) return;
            isRulerScrubbing = false;
            if (typeof window.__setEditorialScrubbing === 'function') window.__setEditorialScrubbing(false);
            try { rulerEl.releasePointerCapture(e.pointerId); } catch (_) {}
            activePointerId = null;
        };
        rulerEl.addEventListener('pointerup', endScrub);
        rulerEl.addEventListener('pointercancel', endScrub);
        rulerEl.addEventListener('keydown', (e) => {
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const cur = window.scrollY || window.pageYOffset || 0;
            const step = Math.max(120, Math.round(maxScroll * 0.06));
            if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                e.preventDefault();
                cancelDeliberateGlide();
                window.scrollTo({ top: Math.min(maxScroll, cur + step), behavior: 'instant' });
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                e.preventDefault();
                cancelDeliberateGlide();
                window.scrollTo({ top: Math.max(0, cur - step), behavior: 'instant' });
            } else if (e.key === 'Home') {
                e.preventDefault();
                cancelDeliberateGlide();
                window.scrollTo({ top: 0, behavior: 'instant' });
            } else if (e.key === 'End') {
                e.preventDefault();
                cancelDeliberateGlide();
                window.scrollTo({ top: maxScroll, behavior: 'instant' });
            }
        });
    }

    clips.forEach((clip, idx) => {
        clip.addEventListener('click', (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const secId = clip.getAttribute('data-section');
            if (secId && typeof window.triggerDeliberateCutFeedback === 'function') {
                window.triggerDeliberateCutFeedback(secId, clip);
            }
        });
        clip.addEventListener('keydown', (e) => {
            if (e.key === ' ') {
                e.preventDefault();
                clip.click();
                return;
            }
            let targetIdx = null;
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                targetIdx = Math.min(clips.length - 1, idx + 1);
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                targetIdx = Math.max(0, idx - 1);
            } else if (e.key === 'Home') {
                targetIdx = 0;
            } else if (e.key === 'End') {
                targetIdx = clips.length - 1;
            }
            if (targetIdx !== null) {
                e.preventDefault();
                clips[targetIdx].focus();
            }
        });
    });

    window.addEventListener('wheel', cancelDeliberateGlide, { passive: true });
    window.addEventListener('touchstart', (e) => {
        if (navEl && !navEl.contains(e.target)) cancelDeliberateGlide();
    }, { passive: true });

    const navCta = document.querySelector('.nav-cta-btn[href="#contact"]');
    if (navCta) {
        navCta.addEventListener('click', () => {
            if (typeof window.triggerDeliberateCutFeedback === 'function') {
                window.triggerDeliberateCutFeedback('contact', null);
            }
        });
    }
    const heroSelectedBtn = document.querySelector('#cold-open a.hairline-link-btn[href="#selected-work"]');
    if (heroSelectedBtn) {
        heroSelectedBtn.addEventListener('click', () => {
            if (typeof window.triggerDeliberateCutFeedback === 'function') {
                window.triggerDeliberateCutFeedback('selected-work', null);
            }
        });
    }

    syncClipProportions();
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            syncClipProportions();
            update();
        });
    }
    const mainEl = document.getElementById('main-content');
    if (mainEl && typeof window.ResizeObserver === 'function') {
        const ro = new ResizeObserver(() => {
            syncClipProportions();
            scheduleUpdate();
        });
        ro.observe(mainEl);
    }
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', () => {
        syncClipProportions();
        scheduleUpdate();
    }, { passive: true });
    window.addEventListener('load', () => {
        syncClipProportions();
        update();
    }, { once: true });
    let historyRestoreSeq = 0;
    let historyScrollRaf = 0;
    let historySettleTimer = 0;
    const cancelHistoryScroll = () => {
        historyRestoreSeq += 1;
        window.cancelAnimationFrame(historyScrollRaf);
        clearTimeout(historySettleTimer);
        historyScrollRaf = 0;
        historySettleTimer = 0;
    };
    clearHistoryScroll = cancelHistoryScroll;

    window.addEventListener('wheel', cancelHistoryScroll, { passive: true });
    window.addEventListener('pointerdown', (e) => {
        if (navEl && !navEl.contains(e.target)) cancelHistoryScroll();
    }, { passive: true });

    const scheduleHistoryAnchorAlign = (hashId, reduced) => {
        cancelHistoryScroll();
        const seq = historyRestoreSeq;
        const targetIdx = clips.findIndex((c) => c.getAttribute('data-section') === hashId);
        if (targetIdx < 0) return;

        const computeTargetY = () => {
            const curY = window.scrollY || window.pageYOffset || 0;
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const anchors = computeAnchors(curY, maxScroll);
            return anchors[targetIdx];
        };

        // Wait until after browser same-document history scroll restoration runs,
        // then align to the section anchor if restoration stayed at a stale offset.
        historyScrollRaf = window.requestAnimationFrame(() => {
            historyScrollRaf = 0;
            if (seq !== historyRestoreSeq) return;
            const currentHash = (window.location.hash || '').replace(/^#/, '');
            if (currentHash !== hashId) return;

            const sampleY = window.scrollY || window.pageYOffset || 0;
            const targetY = computeTargetY();
            deliberateTargetY = targetY;

            if (Math.abs(sampleY - targetY) > 24) {
                window.scrollTo({ top: targetY, behavior: reduced ? 'auto' : 'smooth' });
                if (reduced) {
                    cancelDeliberateGlide();
                    update();
                } else {
                    deliberateStartTime = performance.now();
                    deliberateUntil = deliberateStartTime + 1900;
                }
            }

            historySettleTimer = window.setTimeout(() => {
                historySettleTimer = 0;
                if (seq !== historyRestoreSeq) return;
                const liveHash = (window.location.hash || '').replace(/^#/, '');
                if (liveHash !== hashId) return;

                const curY2 = window.scrollY || window.pageYOffset || 0;
                const targetY2 = computeTargetY();
                const distBefore = Math.abs(targetY - sampleY);
                const distNow = Math.abs(targetY2 - curY2);
                deliberateTargetY = targetY2;

                if (distNow > 24 && distNow >= distBefore - 8) {
                    window.scrollTo({ top: targetY2, behavior: reduced ? 'auto' : 'smooth' });
                    if (reduced) {
                        cancelDeliberateGlide();
                        update();
                    } else {
                        deliberateStartTime = performance.now();
                        deliberateUntil = deliberateStartTime + 1900;
                    }
                }
            }, 75);
        });
    };

    const handleHistoryRestore = (fromHashChange = false) => {
        const hashId = (window.location.hash || '').replace(/^#/, '');
        const isKnownSection = Boolean(hashId && sections.some((s) => s && s.id === hashId));
        if (isKnownSection) {
            const targetIdx = clips.findIndex((c) => c.getAttribute('data-section') === hashId);
            if (fromHashChange && targetIdx >= 0 && deliberateTargetIdx === targetIdx) return;
            const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
            window.activateTimelineCutTarget(hashId, { immediate: reduced, isHistory: true });
            scheduleHistoryAnchorAlign(hashId, reduced);
            return;
        }
        cancelHistoryScroll();
        cancelDeliberateGlide();
        update();
    };

    window.addEventListener('hashchange', () => handleHistoryRestore(true), { passive: true });
    window.addEventListener('popstate', () => handleHistoryRestore(false), { passive: true });
    update();
}

/* ==========================================================================
   3A. HERO APERTURE MOTION (#cold-open)
   ========================================================================== */
function initEditedSequenceHero() {
    const heroSection = document.getElementById('cold-open');
    const teaserVideo = document.getElementById('heroTeaserVideo');
    const watchBtn = document.getElementById('coldOpenWatchBtn');
    const motionBtn = document.getElementById('heroToggleMotionBtn');
    const motionLabel = document.getElementById('heroToggleLabel');
    const chapterCues = document.querySelectorAll('.hero-chapter-cue[data-reel-chapter]');

    const reducedMotion = () =>
        Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const isSaveData = () => {
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        return Boolean(conn && conn.saveData);
    };

    let manualPaused = false;
    let ambientSuppressed = false;
    let heroInView = true;
    let teaserLoaded = false;

    const syncMotionButton = (playing) => {
        if (motionBtn) motionBtn.setAttribute('aria-pressed', manualPaused ? 'true' : 'false');
        if (motionLabel) {
            motionLabel.textContent = (manualPaused || reducedMotion() || isSaveData())
                ? 'Play Reel'
                : (playing ? 'Pause Reel' : 'Play Reel');
        }
    };

    const syncAmbientPlayback = () => {
        if (!teaserVideo) return;
        const allowPlay = !reducedMotion() && !isSaveData() && !manualPaused && !ambientSuppressed && heroInView;
        if (!allowPlay) {
            try { teaserVideo.pause(); } catch (_) {}
            teaserVideo.classList.remove('is-playing');
            syncMotionButton(false);
            return;
        }
        if (!teaserLoaded) {
            const isMob = window.innerWidth <= 767;
            const chosenSrc = isMob
                ? (teaserVideo.getAttribute('data-src-mobile') || teaserVideo.getAttribute('data-src-desktop'))
                : teaserVideo.getAttribute('data-src-desktop');
            if (chosenSrc) {
                teaserVideo.src = chosenSrc;
                teaserVideo.load();
                teaserLoaded = true;
            }
        }
        const p = teaserVideo.play();
        if (p && typeof p.then === 'function') {
            p.then(() => {
                teaserVideo.classList.add('is-playing');
                syncMotionButton(true);
            }).catch(() => syncMotionButton(false));
        }
    };

    window.setHeroAmbientSuppressed = (flag) => {
        ambientSuppressed = Boolean(flag);
        syncAmbientPlayback();
    };

    if (teaserVideo && heroSection) {
        if (typeof window.IntersectionObserver === 'function') {
            const obs = new IntersectionObserver((entries) => {
                heroInView = Boolean(entries[0] && entries[0].isIntersecting);
                syncAmbientPlayback();
            }, { threshold: 0.1 });
            obs.observe(heroSection);
        }
        if (!reducedMotion() && !isSaveData()) {
            setTimeout(syncAmbientPlayback, 320);
        } else {
            syncMotionButton(false);
        }
    }

    if (motionBtn) {
        motionBtn.addEventListener('click', () => {
            manualPaused = !manualPaused;
            syncAmbientPlayback();
        });
    }

    if (watchBtn) {
        watchBtn.addEventListener('click', () => {
            if (typeof window.openMasterShowreelModal === 'function') {
                window.openMasterShowreelModal(watchBtn, 0);
            }
        });
    }

    chapterCues.forEach((cue) => {
        cue.addEventListener('mouseenter', () => {
            chapterCues.forEach((c) => c.classList.toggle('is-active', c === cue));
        });
        cue.addEventListener('click', () => {
            chapterCues.forEach((c) => c.classList.toggle('is-active', c === cue));
            const seekSec = Number(cue.getAttribute('data-reel-chapter') || '0');
            if (typeof window.openMasterShowreelModal === 'function') {
                window.openMasterShowreelModal(cue, seekSec);
            }
        });
    });
}

/* ==========================================================================
   3B. MASTER SHOWREEL SCREENING ROOM (#showreelModal, On-Demand 25s MP4)
   ========================================================================== */
function initShowreelScreeningModal() {
    const modal = document.getElementById('showreelModal');
    const backdrop = document.getElementById('showreelBackdrop');
    const closeBtn = document.getElementById('showreelCloseBtn');
    const backBtn = document.getElementById('showreelCloseBackBtn');
    const video = document.getElementById('masterShowreelVideo');
    const playPauseBtn = document.getElementById('reelPlayPauseBtn');
    const playPauseLabel = document.getElementById('reelPlayPauseLabel');
    const restartBtn = document.getElementById('reelRestartBtn');
    const scrubRange = document.getElementById('reelScrubRange');
    const tcEl = document.getElementById('reelTimecode');
    const exploreBtn = document.getElementById('reelExploreBtn');
    const actBtns = document.querySelectorAll('.reel-act-chip[data-seek]');
    const creditsToggleBtn = document.getElementById('reelCreditsToggleBtn');
    const creditsDrawer = document.getElementById('showreelCreditsDrawer');
    const creditsGrid = document.getElementById('showreelCreditsGrid');
    const endBar = document.getElementById('showreelEndBar');
    const endFilmsBtn = document.getElementById('reelEndFilmsBtn');
    const endStartBtn = document.getElementById('reelEndStartBtn');

    if (!modal || !video) return;

    const featuredIds = [
        { id: 6, beat: '00:00 · 01 Cold Open' },
        { id: 2, beat: '00:04 · 02 Eyeline' },
        { id: 5, beat: '00:06 · 03 Tension' },
        { id: 3, beat: '00:08 · 04 Lift' },
        { id: 9, beat: '00:11 · 05 Gold Glass' },
        { id: 10, beat: '00:14 · 06 Hospitality' },
        { id: 32, beat: '00:16 · 07 Live Stage' },
        { id: 25, beat: '00:18 · 08 EN/AR 9:16' },
        { id: 33, beat: '00:19 · 09 Celebration' }
    ];

    let returnFocusEl = null;
    let isSeeking = false;

    const formatTc = (sec) => {
        const s = Math.max(0, Number(sec) || 0);
        const whole = Math.floor(s);
        const tenth = Math.floor((s - whole) * 10);
        const mm = String(Math.floor(whole / 60)).padStart(2, '0');
        const ss = String(whole % 60).padStart(2, '0');
        return `${mm}:${ss}.${tenth}`;
    };

    const syncTransportUi = () => {
        const cur = video.currentTime || 0;
        const dur = (Number.isFinite(video.duration) && video.duration > 0) ? video.duration : 26.48;
        const formattedCur = formatTc(cur);
        if (tcEl) tcEl.textContent = `${formattedCur} / ${formatTc(dur)}`;
        if (scrubRange && !isSeeking) {
            scrubRange.value = String(Math.round((cur / dur) * 1000));
        }
        if (playPauseLabel) {
            playPauseLabel.innerHTML = video.paused ? '&#9654; PLAY' : '&#10074;&#10074; PAUSE';
        }
        let activeSeek = 0;
        actBtns.forEach((b) => {
            const t = Number(b.getAttribute('data-seek') || '0');
            if (cur >= t - 0.15) activeSeek = t;
        });
        actBtns.forEach((b) => {
            b.classList.toggle('is-current', Number(b.getAttribute('data-seek')) === activeSeek);
        });
    };

    const populateCreditsGrid = () => {
        if (!creditsGrid || creditsGrid.children.length > 0) return;
        featuredIds.forEach((entry) => {
            const p = byId(entry.id);
            if (!p) return;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'reel-credit-card';
            btn.setAttribute('aria-label', `Watch source film ${getDisplayTitle(p)}`);
            btn.innerHTML = `
                <img src="${p.thumbnail}" alt="" width="128" height="72" loading="lazy">
                <span>
                    <strong>${getDisplayTitle(p)}</strong>
                    <span>${entry.beat}</span>
                </span>
            `;
            btn.addEventListener('click', () => {
                closeShowreelModal(false);
                if (typeof window.openPortfolioProjectModal === 'function') {
                    window.openPortfolioProjectModal(p.id, document.getElementById('coldOpenWatchBtn'));
                }
            });
            creditsGrid.appendChild(btn);
        });
    };

    let pendingMetaSeekHandler = null;

    const clearPendingMetaSeek = () => {
        if (pendingMetaSeekHandler) {
            video.removeEventListener('loadedmetadata', pendingMetaSeekHandler);
            pendingMetaSeekHandler = null;
        }
    };

    let showreelEnterRaf = null;
    const clearShowreelEnterRaf = () => {
        if (showreelEnterRaf) {
            window.cancelAnimationFrame(showreelEnterRaf);
            showreelEnterRaf = null;
        }
        modal.classList.remove('is-monitor-entering');
    };

    const openShowreelModal = (triggerEl = null, seekSec = 0) => {
        returnFocusEl = triggerEl || document.activeElement;
        clearShowreelEnterRaf();
        if (typeof window.stopAllCutAudio === 'function') window.stopAllCutAudio();
        populateCreditsGrid();
        if (typeof window.setHeroAmbientSuppressed === 'function') window.setHeroAmbientSuppressed(true);
        if (endBar) endBar.hidden = true;
        clearPendingMetaSeek();

        const targetSeek = Math.max(0, Number(seekSec) || 0);
        const masterSrc = video.getAttribute('data-src');
        const srcChanged = Boolean(masterSrc && video.getAttribute('src') !== masterSrc);
        if (srcChanged) {
            video.preload = 'auto';
            video.src = masterSrc;
            video.load();
        }

        const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        if (!reduced) modal.classList.add('is-monitor-entering');
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        document.body.style.overflow = 'hidden';
        if (!reduced) {
            showreelEnterRaf = window.requestAnimationFrame(() => {
                showreelEnterRaf = window.requestAnimationFrame(() => {
                    modal.classList.remove('is-monitor-entering');
                    showreelEnterRaf = null;
                });
            });
        }

        const applySeekAndPlay = () => {
            try { video.currentTime = targetSeek; } catch (_) {}
            const p = video.play();
            if (p && typeof p.catch === 'function') p.catch(() => syncTransportUi());
            syncTransportUi();
        };

        if (!srcChanged && video.readyState >= 1) {
            applySeekAndPlay();
        } else {
            pendingMetaSeekHandler = () => {
                pendingMetaSeekHandler = null;
                applySeekAndPlay();
            };
            video.addEventListener('loadedmetadata', pendingMetaSeekHandler, { once: true });
            const p = video.play();
            if (p && typeof p.catch === 'function') p.catch(() => syncTransportUi());
            syncTransportUi();
        }

        if (closeBtn) {
            try { closeBtn.focus({ preventScroll: true }); } catch (_) { closeBtn.focus(); }
        }
    };

    const closeShowreelModal = (restoreFocus = true) => {
        if (modal.getAttribute('aria-hidden') === 'true') return;
        clearShowreelEnterRaf();
        clearPendingMetaSeek();
        try {
            video.pause();
            video.removeAttribute('src');
            video.preload = 'none';
            video.load();
        } catch (_) {}
        if (endBar) endBar.hidden = true;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        if (creditsDrawer && creditsToggleBtn) {
            creditsDrawer.hidden = true;
            creditsToggleBtn.setAttribute('aria-expanded', 'false');
        }
        if (typeof window.setHeroAmbientSuppressed === 'function') window.setHeroAmbientSuppressed(false);
        if (restoreFocus && returnFocusEl && typeof returnFocusEl.focus === 'function') {
            try { returnFocusEl.focus({ preventScroll: true }); } catch (_) { returnFocusEl.focus(); }
        }
        returnFocusEl = null;
    };

    window.openMasterShowreelModal = openShowreelModal;

    video.addEventListener('timeupdate', syncTransportUi);
    video.addEventListener('loadedmetadata', syncTransportUi);
    video.addEventListener('play', () => {
        if (typeof window.stopAllCutAudio === 'function') window.stopAllCutAudio();
        if (endBar) endBar.hidden = true;
        syncTransportUi();
    });
    video.addEventListener('pause', syncTransportUi);
    video.addEventListener('ended', () => {
        if (endBar) endBar.hidden = false;
        syncTransportUi();
    });

    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            if (video.paused || video.ended) {
                if (video.ended) video.currentTime = 0;
                const p = video.play();
                if (p && typeof p.catch === 'function') p.catch(() => {});
            } else {
                video.pause();
            }
        });
    }

    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            video.currentTime = 0;
            const p = video.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
        });
    }

    if (scrubRange) {
        scrubRange.addEventListener('input', () => {
            isSeeking = true;
            const dur = (Number.isFinite(video.duration) && video.duration > 0) ? video.duration : 26.48;
            video.currentTime = (Number(scrubRange.value) / 1000) * dur;
            syncTransportUi();
        });
        scrubRange.addEventListener('change', () => {
            isSeeking = false;
            syncTransportUi();
        });
    }

    actBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const t = Number(btn.getAttribute('data-seek') || '0');
            video.currentTime = t;
            const p = video.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
            syncTransportUi();
        });
    });

    if (creditsToggleBtn && creditsDrawer) {
        creditsToggleBtn.addEventListener('click', () => {
            const next = creditsDrawer.hidden;
            creditsDrawer.hidden = !next;
            creditsToggleBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
        });
    }

    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            closeShowreelModal(false);
            if (typeof window.triggerDeliberateCutFeedback === 'function') {
                window.triggerDeliberateCutFeedback('selected-work', null);
            }
            const target = document.getElementById('selected-work');
            if (target) {
                const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
            }
        });
    }

    if (endFilmsBtn) {
        endFilmsBtn.addEventListener('click', () => {
            closeShowreelModal(false);
            if (typeof window.triggerDeliberateCutFeedback === 'function') {
                window.triggerDeliberateCutFeedback('selected-work', null);
            }
            const target = document.getElementById('selected-work');
            if (target) {
                const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
            }
        });
    }

    if (endStartBtn) {
        endStartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            closeShowreelModal(false);
            if (typeof window.triggerDeliberateCutFeedback === 'function') {
                window.triggerDeliberateCutFeedback('contact', null);
            }
            const briefToggle = document.getElementById('toggleBriefDrawerBtn');
            const drawer = document.getElementById('briefDrawer');
            if (briefToggle && drawer && drawer.hidden) briefToggle.click();
            const target = document.getElementById('contact');
            if (target) {
                const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
            }
        });
    }

    if (closeBtn) closeBtn.addEventListener('click', () => closeShowreelModal(true));
    if (backBtn) backBtn.addEventListener('click', () => closeShowreelModal(true));
    if (backdrop) backdrop.addEventListener('click', () => closeShowreelModal(true));

    document.addEventListener('keydown', (e) => {
        if (modal.getAttribute('aria-hidden') !== 'false') return;
        if (e.key === 'Escape') {
            e.preventDefault();
            closeShowreelModal(true);
        } else if (e.key === ' ') {
            e.preventDefault();
            if (playPauseBtn) playPauseBtn.click();
        }
    });
}

/* ==========================================================================
   4. BEFORE / AFTER COLOR COMPARISON (#experience-edit)
   ========================================================================== */
function initColorGradeCompare() {
    const viewport = document.getElementById('matchViewport');
    const rangeInput = document.getElementById('matchCutRange');
    const imgLeft = document.getElementById('matchImgLeft');
    const imgRight = document.getElementById('matchImgRight');
    const fgStage = document.getElementById('gradeFgStage');
    const underlayEl = document.getElementById('gradeTransitionUnderlay');
    const underImgLeft = document.getElementById('gradeUnderImgLeft');
    const underImgRight = document.getElementById('gradeUnderImgRight');
    const plateTitleEl = document.getElementById('gradePlateTitle');
    const projTabsEl = document.getElementById('gradeProjTabs');
    const thumbStripEl = document.getElementById('gradeThumbStrip');
    const simNoteEl = document.getElementById('gradeSimNote');
    if (!viewport || !rangeInput) return;

    const gradeProjects = [
        { key: 'p06', projectId: 6, label: 'The Ballet Girls', defaultPair: 'p06-02' },
        { key: 'p02', projectId: 2, label: 'Lonely Mother', defaultPair: 'p02-01' },
        { key: 'p10', projectId: 10, label: 'BS Hospitality', defaultPair: 'p10-02' }
    ];

    const gradePairs = [
        {
            id: 'p06-01', projKey: 'p06', projLabel: 'The Ballet Girls', ts: '00:14',
            title: 'The Ballet Girls',
            beforeSimulated: true,
            before: 'assets/grade/p06-01-before.jpg?v=slog3',
            after: 'assets/grade/p06-01-after.jpg?v=slog3',
            thumb: 'assets/grade/thumbs/p06-01.jpg?v=slog3'
        },
        {
            id: 'p06-02', projKey: 'p06', projLabel: 'The Ballet Girls', ts: '00:32',
            title: 'The Ballet Girls',
            beforeSimulated: true,
            before: 'assets/grade/p06-02-before.jpg?v=slog3',
            after: 'assets/grade/p06-02-after.jpg?v=slog3',
            thumb: 'assets/grade/thumbs/p06-02.jpg?v=slog3'
        },
        {
            id: 'p06-03', projKey: 'p06', projLabel: 'The Ballet Girls', ts: '01:54',
            title: 'The Ballet Girls',
            beforeSimulated: true,
            before: 'assets/grade/p06-03-before.jpg?v=slog3',
            after: 'assets/grade/p06-03-after.jpg?v=slog3',
            thumb: 'assets/grade/thumbs/p06-03.jpg?v=slog3'
        },
        {
            id: 'p02-01', projKey: 'p02', projLabel: 'Lonely Mother', ts: '00:18',
            title: 'Lonely Mother Short Film',
            beforeSimulated: true,
            before: 'assets/grade/p02-01-before.jpg?v=slog3',
            after: 'assets/grade/p02-01-after.jpg?v=slog3',
            thumb: 'assets/grade/thumbs/p02-01.jpg?v=slog3'
        },
        {
            id: 'p02-02', projKey: 'p02', projLabel: 'Lonely Mother', ts: '01:12',
            title: 'Lonely Mother Short Film',
            beforeSimulated: true,
            before: 'assets/grade/p02-02-before.jpg?v=slog3',
            after: 'assets/grade/p02-02-after.jpg?v=slog3',
            thumb: 'assets/grade/thumbs/p02-02.jpg?v=slog3'
        },
        {
            id: 'p02-03', projKey: 'p02', projLabel: 'Lonely Mother', ts: '01:48',
            title: 'Lonely Mother Short Film',
            beforeSimulated: true,
            before: 'assets/grade/p02-03-before.jpg?v=slog3',
            after: 'assets/grade/p02-03-after.jpg?v=slog3',
            thumb: 'assets/grade/thumbs/p02-03.jpg?v=slog3'
        },
        {
            id: 'p10-01', projKey: 'p10', projLabel: 'BS Hospitality', ts: '00:13',
            title: 'BS Hospitality',
            beforeSimulated: true,
            before: 'assets/grade/p10-01-before.jpg?v=slog3',
            after: 'assets/grade/p10-01-after.jpg?v=slog3',
            thumb: 'assets/grade/thumbs/p10-01.jpg?v=slog3'
        },
        {
            id: 'p10-02', projKey: 'p10', projLabel: 'BS Hospitality', ts: '00:18',
            title: 'BS Hospitality',
            beforeSimulated: true,
            before: 'assets/grade/p10-02-before.jpg?v=slog3',
            after: 'assets/grade/p10-02-after.jpg?v=slog3',
            thumb: 'assets/grade/thumbs/p10-02.jpg?v=slog3'
        },
        {
            id: 'p10-03', projKey: 'p10', projLabel: 'BS Hospitality', ts: '00:24',
            title: 'BS Hospitality',
            beforeSimulated: true,
            before: 'assets/grade/p10-03-before.jpg?v=slog3',
            after: 'assets/grade/p10-03-after.jpg?v=slog3',
            thumb: 'assets/grade/thumbs/p10-03.jpg?v=slog3'
        }
    ];

    let activePairId = 'p06-02';
    let swapSeq = 0;
    let currentSplitPct = 50;
    let pairWipeAnim = null;
    let pairGlideRaf = 0;

    const updateSplit = (val, { exact = false } = {}) => {
        const parsed = Number(val);
        const clamped = Math.max(0, Math.min(100, Number.isFinite(parsed) ? (exact ? parsed : Math.round(parsed)) : 50));
        currentSplitPct = clamped;
        viewport.style.setProperty('--split', `${exact ? clamped.toFixed(2) : clamped}%`);
        const roundedStr = String(Math.round(clamped));
        if (String(rangeInput.value) !== roundedStr) {
            rangeInput.value = roundedStr;
        }
    };

    const DEMO_DURATION_MS = 1380;
    const SWAP_WIPE_MS = 380;
    const reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const demoState = {
        status: reducedMotion ? 'skipped-reduced' : 'idle',
        startedAt: null,
        endedAt: null,
        durationMs: null,
        minSplit: 50,
        maxSplit: 50,
        interrupted: false,
        interruptedAtSplit: null,
        reason: reducedMotion ? 'reduced-motion' : null
    };
    window.__gradeDemoState = demoState;
    window.__gradeSwapState = { swapCount: 0, lastWipeAnimated: false };

    let demoStarted = false;
    let demoDismissed = reducedMotion;
    let demoRafId = 0;
    let demoObserver = null;
    let decodePending = false;

    const cancelPairMotion = () => {
        if (pairWipeAnim) {
            try { pairWipeAnim.cancel(); } catch (_) {}
            pairWipeAnim = null;
        }
        if (pairGlideRaf) {
            window.cancelAnimationFrame(pairGlideRaf);
            pairGlideRaf = 0;
        }
        if (fgStage) fgStage.style.clipPath = '';
        if (underlayEl) underlayEl.classList.remove('is-active');
        viewport.classList.remove('is-wiping-pair');
    };

    const cancelSplitGlide = () => {
        if (pairGlideRaf) {
            window.cancelAnimationFrame(pairGlideRaf);
            pairGlideRaf = 0;
        }
    };

    const detachDemoWatchers = () => {
        if (demoObserver) {
            demoObserver.disconnect();
            demoObserver = null;
        }
        window.removeEventListener('scroll', onDemoScrollCheck);
        window.removeEventListener('resize', onDemoScrollCheck);
    };

    const cancelDemo = (reason = 'user-interact') => {
        cancelSplitGlide();
        if (demoRafId) {
            window.cancelAnimationFrame(demoRafId);
            demoRafId = 0;
        }
        if (demoDismissed) return;
        demoDismissed = true;
        detachDemoWatchers();
        if (demoStarted && demoState.status === 'animating') {
            demoState.status = 'interrupted';
            demoState.interrupted = true;
            demoState.interruptedAtSplit = Number(currentSplitPct.toFixed(2));
            demoState.endedAt = Math.round(performance.now());
            demoState.reason = reason;
        } else if (!demoStarted) {
            demoState.status = 'skipped-user';
            demoState.reason = reason;
        }
    };

    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const computeDemoSplit = (elapsedMs) => {
        const t = Math.max(0, Math.min(1, elapsedMs / DEMO_DURATION_MS));
        if (t < 0.25) {
            return 50 + (14 - 50) * easeInOutCubic(t / 0.25);
        }
        if (t < 0.75) {
            return 14 + (86 - 14) * easeInOutCubic((t - 0.25) / 0.5);
        }
        return 86 + (50 - 86) * easeInOutCubic((t - 0.75) / 0.25);
    };

    const areBothImagesReady = () => Boolean(
        imgLeft && imgRight &&
        imgLeft.complete && imgLeft.naturalWidth > 0 &&
        imgRight.complete && imgRight.naturalWidth > 0
    );

    const isViewportMeaningfullyVisible = () => {
        const rect = viewport.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return false;
        const vh = window.innerHeight || document.documentElement.clientHeight || 900;
        const nav = document.getElementById('siteNav');
        const hitPad = parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue('--clip-hit-pad') || '0') || 0;
        const headerBottom = nav ? Math.max(0, Math.round(nav.getBoundingClientRect().height - hitPad)) : 0;
        const visibleTop = Math.max(rect.top, headerBottom);
        const visibleBottom = Math.min(rect.bottom, vh);
        return (visibleBottom - visibleTop) >= Math.min(rect.height * 0.35, 130);
    };

    const runDemoAnimation = () => {
        if (demoDismissed || demoStarted) return;
        if (!areBothImagesReady() || !isViewportMeaningfullyVisible()) return;
        demoStarted = true;
        demoState.status = 'animating';
        const startTime = performance.now();
        demoState.startedAt = Math.round(startTime);
        demoState.minSplit = 50;
        demoState.maxSplit = 50;
        detachDemoWatchers();

        const step = (now) => {
            if (demoDismissed) return;
            const elapsed = now - startTime;
            if (elapsed >= DEMO_DURATION_MS) {
                demoRafId = 0;
                updateSplit(50);
                demoDismissed = true;
                demoState.status = 'completed';
                demoState.endedAt = Math.round(now);
                demoState.durationMs = Math.round(now - startTime);
                return;
            }
            const pct = computeDemoSplit(elapsed);
            if (pct < demoState.minSplit) demoState.minSplit = Number(pct.toFixed(2));
            if (pct > demoState.maxSplit) demoState.maxSplit = Number(pct.toFixed(2));
            updateSplit(pct, { exact: true });
            demoRafId = window.requestAnimationFrame(step);
        };

        demoRafId = window.requestAnimationFrame(step);
    };

    const maybeStartDemo = () => {
        if (demoDismissed || demoStarted || decodePending) return;
        if (!isViewportMeaningfullyVisible() || !areBothImagesReady()) return;
        const decodeOne = (img) => (img && typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve());
        decodePending = true;
        Promise.all([decodeOne(imgLeft), decodeOne(imgRight)]).then(() => {
            decodePending = false;
            runDemoAnimation();
        });
    };

    function onDemoScrollCheck() {
        maybeStartDemo();
    }

    const preloadPairImage = (src) =>
        new Promise((resolve) => {
            const im = new Image();
            im.decoding = 'async';
            const done = () => {
                if (typeof im.decode === 'function') {
                    im.decode().catch(() => {}).finally(() => resolve(true));
                } else {
                    resolve(true);
                }
            };
            im.onload = done;
            im.onerror = () => resolve(false);
            im.src = src;
            if (im.complete) done();
        });

    const syncSelectorUi = (pair, scrollThumb) => {
        if (projTabsEl) {
            projTabsEl.querySelectorAll('.grade-proj-btn').forEach((btn) => {
                const isProj = btn.getAttribute('data-proj') === pair.projKey;
                btn.classList.toggle('is-active', isProj);
                btn.setAttribute('aria-selected', isProj ? 'true' : 'false');
            });
        }
        if (thumbStripEl) {
            let activeCard = null;
            thumbStripEl.querySelectorAll('.grade-thumb-card').forEach((btn) => {
                const matchPair = btn.getAttribute('data-pair') === pair.id;
                const matchProj = btn.getAttribute('data-proj') === pair.projKey;
                btn.classList.toggle('is-active', matchPair);
                btn.classList.toggle('is-proj-group', matchProj);
                btn.setAttribute('aria-pressed', matchPair ? 'true' : 'false');
                if (matchPair) activeCard = btn;
            });
            if (scrollThumb && activeCard && thumbStripEl.scrollWidth > thumbStripEl.clientWidth + 4) {
                const desiredLeft = Math.max(
                    0,
                    Math.min(
                        thumbStripEl.scrollWidth - thumbStripEl.clientWidth,
                        activeCard.offsetLeft - thumbStripEl.clientWidth * 0.35
                    )
                );
                thumbStripEl.scrollTo({ left: desiredLeft, behavior: 'auto' });
            }
        }
    };

    const glideSplitToCenter = (fromSplit) => {
        cancelSplitGlide();
        if (Math.abs(fromSplit - 50) <= 0.5 || reducedMotion) {
            updateSplit(50);
            return;
        }
        const t0 = performance.now();
        const tick = (now) => {
            const p = Math.min(1, (now - t0) / SWAP_WIPE_MS);
            if (p >= 1) {
                pairGlideRaf = 0;
                updateSplit(50);
                return;
            }
            const next = fromSplit + (50 - fromSplit) * easeOutQuart(p);
            updateSplit(next, { exact: true });
            pairGlideRaf = window.requestAnimationFrame(tick);
        };
        pairGlideRaf = window.requestAnimationFrame(tick);
    };

    const selectGradePair = (pairId, { scrollThumb = true } = {}) => {
        const pair = gradePairs.find((p) => p.id === pairId) || gradePairs[0];
        if (!pair) return;
        if (pair.id === activePairId) {
            syncSelectorUi(pair, scrollThumb);
            return;
        }
        activePairId = pair.id;
        syncSelectorUi(pair, scrollThumb);

        if (!imgLeft || !imgRight) return;
        const reqId = ++swapSeq;
        cancelPairMotion();

        const prevBeforeSrc = imgLeft.currentSrc || imgLeft.src;
        const prevAfterSrc = imgRight.currentSrc || imgRight.src;
        const startSplit = currentSplitPct;
        const canAnimateWipe = Boolean(!reducedMotion && fgStage && underlayEl && underImgLeft && underImgRight && prevBeforeSrc && prevAfterSrc && typeof fgStage.animate === 'function');

        Promise.all([preloadPairImage(pair.before), preloadPairImage(pair.after)]).then(() => {
            if (reqId !== swapSeq) return;
            window.requestAnimationFrame(() => {
                if (reqId !== swapSeq) return;

                if (canAnimateWipe) {
                    underImgLeft.src = prevBeforeSrc;
                    underImgRight.src = prevAfterSrc;
                    underlayEl.style.setProperty('--under-split', `${startSplit.toFixed(2)}%`);
                    underlayEl.classList.add('is-active');
                    viewport.classList.add('is-wiping-pair');
                }

                imgLeft.src = pair.before;
                imgLeft.alt = `Before simulated log preview from ${pair.title} at ${pair.ts}`;
                imgRight.src = pair.after;
                imgRight.alt = `After finished grade frame from ${pair.title} at ${pair.ts}`;
                if (plateTitleEl) {
                    plateTitleEl.textContent = `${pair.projLabel} (${pair.ts})`;
                }
                if (simNoteEl) {
                    simNoteEl.hidden = !pair.beforeSimulated;
                }

                window.__gradeSwapState.swapCount += 1;
                window.__gradeSwapState.lastWipeAnimated = canAnimateWipe;

                if (canAnimateWipe) {
                    glideSplitToCenter(startSplit);
                    const anim = fgStage.animate(
                        [
                            { clipPath: 'inset(0 100% 0 0)' },
                            { clipPath: 'inset(0 0% 0 0)' }
                        ],
                        {
                            duration: SWAP_WIPE_MS,
                            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                            fill: 'forwards'
                        }
                    );
                    pairWipeAnim = anim;
                    const cleanupWipe = () => {
                        if (pairWipeAnim === anim) pairWipeAnim = null;
                        if (reqId === swapSeq) {
                            fgStage.style.clipPath = '';
                            underlayEl.classList.remove('is-active');
                            viewport.classList.remove('is-wiping-pair');
                        }
                    };
                    anim.onfinish = cleanupWipe;
                    anim.oncancel = cleanupWipe;
                } else {
                    updateSplit(50);
                }

                maybeStartDemo();
            });
        });
    };

    if (projTabsEl && thumbStripEl) {
        projTabsEl.innerHTML = gradeProjects.map((proj) => `
            <button type="button" class="grade-proj-btn${proj.key === 'p06' ? ' is-active' : ''}" role="tab" aria-selected="${proj.key === 'p06' ? 'true' : 'false'}" data-proj="${proj.key}" data-default-pair="${proj.defaultPair}">
                ${escapeHtml(proj.label)}
            </button>
        `).join('');

        thumbStripEl.innerHTML = gradePairs.map((pair) => `
            <button type="button" class="grade-thumb-card${pair.id === activePairId ? ' is-active' : ''}${pair.projKey === 'p06' ? ' is-proj-group' : ''}" data-pair="${pair.id}" data-proj="${pair.projKey}" aria-pressed="${pair.id === activePairId ? 'true' : 'false'}" aria-label="Compare ${escapeHtml(pair.title)} at ${pair.ts}">
                <img src="${pair.thumb}" alt="${escapeHtml(pair.title)} ${pair.ts}" width="140" height="79" loading="lazy">
                <span class="grade-thumb-meta"><span class="grade-thumb-tc">${pair.ts}</span></span>
            </button>
        `).join('');

        projTabsEl.querySelectorAll('.grade-proj-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const targetPair = btn.getAttribute('data-default-pair');
                if (targetPair) selectGradePair(targetPair, { scrollThumb: true });
            });
        });

        thumbStripEl.querySelectorAll('.grade-thumb-card').forEach((btn) => {
            btn.addEventListener('click', () => {
                const targetPair = btn.getAttribute('data-pair');
                if (targetPair) selectGradePair(targetPair, { scrollThumb: true });
            });
        });
    }

    const setSplitFromClientX = (clientX) => {
        const rect = viewport.getBoundingClientRect();
        if (rect.width <= 0) return;
        const pct = Math.round(((clientX - rect.left) / rect.width) * 100);
        updateSplit(pct);
    };

    let dragging = false;
    rangeInput.addEventListener('touchstart', () => {
        cancelDemo('user-touch');
    }, { passive: true });
    rangeInput.addEventListener('pointerdown', (e) => {
        cancelDemo('user-pointer');
        dragging = true;
        if (typeof rangeInput.setPointerCapture === 'function') {
            try { rangeInput.setPointerCapture(e.pointerId); } catch (_) {}
        }
        setSplitFromClientX(e.clientX);
    });
    rangeInput.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        setSplitFromClientX(e.clientX);
    });
    const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        if (typeof rangeInput.releasePointerCapture === 'function') {
            try { rangeInput.releasePointerCapture(e.pointerId); } catch (_) {}
        }
    };
    rangeInput.addEventListener('pointerup', endDrag);
    rangeInput.addEventListener('pointercancel', endDrag);
    rangeInput.addEventListener('keydown', (e) => {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(e.key)) {
            cancelDemo(`user-key-${e.key}`);
        }
    });
    rangeInput.addEventListener('input', (e) => {
        cancelDemo('user-input');
        updateSplit(e.target.value);
    });
    rangeInput.addEventListener('change', (e) => {
        cancelDemo('user-change');
        updateSplit(e.target.value);
    });

    updateSplit(50);

    if (!reducedMotion) {
        if (imgLeft) imgLeft.addEventListener('load', maybeStartDemo, { passive: true });
        if (imgRight) imgRight.addEventListener('load', maybeStartDemo, { passive: true });
        if (typeof window.IntersectionObserver === 'function') {
            demoObserver = new IntersectionObserver(() => {
                maybeStartDemo();
            }, { threshold: [0, 0.25, 0.45, 0.65] });
            demoObserver.observe(viewport);
        }
        window.addEventListener('scroll', onDemoScrollCheck, { passive: true });
        window.addEventListener('resize', onDemoScrollCheck, { passive: true });
        window.requestAnimationFrame(maybeStartDemo);
    }

    window.__gradePairs = gradePairs;
}

/* ==========================================================================
   7. GLOBAL DELEGATED LAUNCHER FOR [data-screen-id] TRIGGERS
   ========================================================================== */
function initScreenIdDelegates() {
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-screen-id]');
        if (!trigger) return;
        const id = Number(trigger.getAttribute('data-screen-id'));
        if (id && window.openPortfolioProjectModal) {
            window.openPortfolioProjectModal(id, trigger);
        }
    });
}

/* ==========================================================================
   8. EDITORIAL CONTACT SHEET (#portfolio)
   ========================================================================== */
function initVaultArchive() {
    const trackEl = document.getElementById('portfolio-track');
    const filterTabs = document.getElementById('archiveFilterTabs');
    const aspectBtns = document.querySelectorAll('.aspect-btn[data-aspect]');
    const searchInput = document.getElementById('archiveSearchInput');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const emptyResetBtn = document.getElementById('emptyResetBtn');
    const emptyStateEl = document.getElementById('archiveEmptyState');
    const moreWrap = document.getElementById('archiveMoreWrap');
    const showMoreBtn = document.getElementById('archiveShowMoreBtn');
    if (!trackEl) return;

    const INITIAL_BATCH = 12;
    const STEP_BATCH = 12;

    let activeFilter = 'all';
    let activeAspect = 'all';
    let searchTerm = '';
    let visibleLimit = INITIAL_BATCH;

    const renderContactCard = (p) => {
        const title = getDisplayTitle(p);
        const ratioText = getAspectRatio(p);
        return `
            <button type="button" class="project-card" data-project-id="${p.id}" aria-label="Watch ${escapeHtml(title)}">
                <div class="contact-frame">
                    <img src="${escapeHtml(p.thumbnail)}" alt="${escapeHtml(title)}" loading="lazy">
                    <span class="contact-ratio-tag">${escapeHtml(ratioText)}</span>
                </div>
                <div class="contact-caption">
                    <span class="contact-title">${escapeHtml(title)}</span>
                    <span class="contact-role">${escapeHtml(p.role)}</span>
                </div>
            </button>
        `;
    };

    const getFilteredProjects = () => {
        const term = searchTerm.trim().toLowerCase();
        return projectsData.filter((p) => {
            if (!matchesArchiveFilter(p, activeFilter)) return false;
            if (activeAspect === 'landscape' && p.aspect === 'portrait') return false;
            if (activeAspect === 'portrait' && p.aspect !== 'portrait') return false;
            if (term) {
                const haystack = `${p.title} ${getCategoryText(p)} ${p.role} ${getToolsText(p)} ${p.description}`.toLowerCase();
                if (!haystack.includes(term)) return false;
            }
            return true;
        });
    };

    const renderArchive = ({ appendFromCount = -1 } = {}) => {
        const filtered = getFilteredProjects();
        const isDirty = activeFilter !== 'all' || activeAspect !== 'all' || Boolean(searchTerm.trim());
        if (resetBtn) resetBtn.hidden = !isDirty;
        if (emptyStateEl) emptyStateEl.hidden = filtered.length > 0;

        const visibleItems = filtered.slice(0, visibleLimit);
        if (appendFromCount >= 0 && appendFromCount < visibleItems.length) {
            const addedHtml = visibleItems.slice(appendFromCount).map(renderContactCard).join('');
            trackEl.insertAdjacentHTML('beforeend', addedHtml);
        } else {
            trackEl.innerHTML = visibleItems.map(renderContactCard).join('');
        }

        if (moreWrap) {
            moreWrap.hidden = visibleLimit >= filtered.length;
        }
    };

    const resetAllFilters = () => {
        activeFilter = 'all';
        activeAspect = 'all';
        searchTerm = '';
        visibleLimit = INITIAL_BATCH;
        if (searchInput) searchInput.value = '';
        if (filterTabs) {
            filterTabs.querySelectorAll('.idx-filter').forEach((btn) => {
                const isAll = btn.getAttribute('data-filter') === 'all';
                btn.classList.toggle('active', isAll);
                btn.setAttribute('aria-selected', isAll ? 'true' : 'false');
            });
        }
        aspectBtns.forEach((btn) => {
            const isAll = btn.getAttribute('data-aspect') === 'all';
            btn.classList.toggle('active', isAll);
            btn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
        });
        renderArchive();
    };

    if (filterTabs) {
        filterTabs.querySelectorAll('.idx-filter').forEach((btn) => {
            btn.addEventListener('click', () => {
                activeFilter = btn.getAttribute('data-filter') || 'all';
                visibleLimit = INITIAL_BATCH;
                filterTabs.querySelectorAll('.idx-filter').forEach((fBtn) => {
                    const active = fBtn === btn;
                    fBtn.classList.toggle('active', active);
                    fBtn.setAttribute('aria-selected', active ? 'true' : 'false');
                });
                renderArchive();
            });
        });
    }

    aspectBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            activeAspect = btn.getAttribute('data-aspect') || 'all';
            visibleLimit = INITIAL_BATCH;
            aspectBtns.forEach((aBtn) => {
                const active = aBtn === btn;
                aBtn.classList.toggle('active', active);
                aBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            renderArchive();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchTerm = e.target.value || '';
            visibleLimit = INITIAL_BATCH;
            renderArchive();
        });
    }

    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', () => {
            const prevScrollY = window.scrollY || window.pageYOffset || 0;
            const prevAnchor = document.documentElement.style.overflowAnchor;
            document.documentElement.style.overflowAnchor = 'none';
            const prevCount = trackEl.querySelectorAll('.project-card[data-project-id]').length;
            visibleLimit += STEP_BATCH;
            renderArchive({ appendFromCount: prevCount });
            if (Math.abs((window.scrollY || window.pageYOffset || 0) - prevScrollY) > 2) {
                window.scrollTo({ top: prevScrollY, behavior: 'instant' });
            }
            requestAnimationFrame(() => {
                if (Math.abs((window.scrollY || window.pageYOffset || 0) - prevScrollY) > 2) {
                    window.scrollTo({ top: prevScrollY, behavior: 'instant' });
                }
                document.documentElement.style.overflowAnchor = prevAnchor;
            });
        });
    }

    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    trackEl.addEventListener('click', (e) => {
        const card = e.target.closest('.project-card[data-project-id]');
        if (!card) return;
        const projectId = Number(card.getAttribute('data-project-id'));
        if (projectId && window.openPortfolioProjectModal) {
            window.openPortfolioProjectModal(projectId, card);
        }
    });

    renderArchive();
}

/* ==========================================================================
   9. GUIDED BRIEF DRAWER (#contact)
   ========================================================================== */
function initBriefDrawer() {
    const toggleBtn = document.getElementById('toggleBriefDrawerBtn');
    const drawer = document.getElementById('briefDrawer');
    const laneBtns = document.querySelectorAll('.request-lane-btn[data-lane]');
    const focusHeader = document.getElementById('requestFocusHeader');
    const focusGroup = document.getElementById('focusSelectorGroup');
    const hiddenSelect = document.getElementById('requestTypeSelect');
    const previewEl = document.getElementById('briefPreviewText');
    const providerBtns = document.querySelectorAll('.provider-opt[data-provider]');
    const copyMsgEl = document.getElementById('copyMessage');

    if (!drawer || !focusGroup || !previewEl) return;

    const lanes = {
        editing: {
            header: '2. CHOOSE EDITING FORMAT',
            options: [
                'Commercial / Brand Film',
                'Narrative Short Film',
                'Event / Conference Recap',
                '9:16 Vertical Campaign'
            ]
        },
        color: {
            header: '2. CHOOSE COLOR DIRECTION',
            options: [
                'Desaturated Drama Look',
                'Warm Gold Commercial Grade',
                'Log / Camera Matching',
                'Full Edit + Color Finish'
            ]
        },
        translation: {
            header: '2. CHOOSE LANGUAGE & TIMING',
            options: [
                'Arabic to English Subtitling',
                'English to Arabic Subtitling',
                'SRT Timing & Localization',
                'Cut + Bilingual Subtitles'
            ]
        },
        longterm: {
            header: '2. CHOOSE COLLABORATION MODEL',
            options: [
                'Monthly Agency Retainer',
                'Creator / Channel Series',
                'On-Site Shoot + Post (Cairo)',
                'Remote Post-Production Partner'
            ]
        }
    };

    const laneLabels = {
        editing: 'Video Editing',
        color: 'Color Grading',
        translation: 'Translation & Subtitling',
        longterm: 'Ongoing Collaboration'
    };

    let activeLane = 'editing';
    let activeFocus = lanes.editing.options[0];
    let copyTimer = null;

    const buildInquiryBody = () => ({
        subject: `[Project Inquiry] ${laneLabels[activeLane]} — ${activeFocus}`,
        body: [
            'Hi Islam,',
            '',
            `I would like to discuss a ${laneLabels[activeLane]} project focused on: ${activeFocus}.`,
            '',
            '- Footage / deliverable format:',
            '- Approximate runtime & timeline:',
            '- Reference link or notes:',
            '',
            'Looking forward to hearing your availability.'
        ].join('\n')
    });

    const syncPreview = () => {
        const { subject, body } = buildInquiryBody();
        previewEl.textContent = `Subject: ${subject}\n\n${body}`;
    };

    const renderFocusOptions = () => {
        const cfg = lanes[activeLane] || lanes.editing;
        if (focusHeader) focusHeader.textContent = cfg.header;
        activeFocus = cfg.options[0];

        if (hiddenSelect) {
            hiddenSelect.innerHTML = cfg.options
                .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
                .join('');
            hiddenSelect.value = activeFocus;
        }

        focusGroup.innerHTML = cfg.options.map((opt, idx) => `
            <button type="button" class="focus-chip-btn${idx === 0 ? ' active' : ''}" data-focus="${escapeHtml(opt)}">
                ${escapeHtml(opt)}
            </button>
        `).join('');

        focusGroup.querySelectorAll('.focus-chip-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                activeFocus = btn.getAttribute('data-focus') || cfg.options[0];
                if (hiddenSelect) hiddenSelect.value = activeFocus;
                focusGroup.querySelectorAll('.focus-chip-btn').forEach((cBtn) => {
                    cBtn.classList.toggle('active', cBtn === btn);
                });
                syncPreview();
            });
        });

        syncPreview();
    };

    let briefEnterRaf = null;
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            if (briefEnterRaf) {
                window.cancelAnimationFrame(briefEnterRaf);
                briefEnterRaf = null;
            }
            const nextOpen = drawer.hidden;
            const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
            if (nextOpen && !reduced) drawer.classList.add('is-panel-entering');
            else drawer.classList.remove('is-panel-entering');
            drawer.hidden = !nextOpen;
            toggleBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
            if (nextOpen && !reduced) {
                briefEnterRaf = window.requestAnimationFrame(() => {
                    briefEnterRaf = window.requestAnimationFrame(() => {
                        drawer.classList.remove('is-panel-entering');
                        briefEnterRaf = null;
                    });
                });
            }
        });
    }

    laneBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const lane = btn.getAttribute('data-lane');
            if (!lane || !lanes[lane]) return;
            activeLane = lane;
            laneBtns.forEach((lBtn) => lBtn.classList.toggle('active', lBtn === btn));
            renderFocusOptions();
        });
    });

    providerBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const provider = btn.getAttribute('data-provider');
            const { subject, body } = buildInquiryBody();
            const encSub = encodeURIComponent(subject);
            const encBody = encodeURIComponent(body);
            const email = 'em99ve@gmail.com';

            if (provider === 'gmail') {
                window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encSub}&body=${encBody}`, '_blank', 'noopener');
            } else if (provider === 'outlook') {
                window.open(`https://outlook.live.com/mail/0/deeplink/compose?to=${email}&subject=${encSub}&body=${encBody}`, '_blank', 'noopener');
            } else if (provider === 'default') {
                window.location.href = `mailto:${email}?subject=${encSub}&body=${encBody}`;
            } else if (provider === 'copy') {
                const copyText = `To: ${email}\nSubject: ${subject}\n\n${body}`;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(copyText).catch(() => {});
                }
                if (copyMsgEl) {
                    if (copyTimer) clearTimeout(copyTimer);
                    copyMsgEl.textContent = 'Brief copied to clipboard.';
                    copyTimer = setTimeout(() => {
                        copyMsgEl.textContent = '';
                        copyTimer = null;
                    }, 3000);
                }
            }
        });
    });

    renderFocusOptions();
}

/* ==========================================================================
   10. V5 "FROM FRAME TO FILM" SHARED-ELEMENT SCREENING ROOM CONTROLLER
   - Dedicated fixed FLIP Portal (uniform scale + clip-path inset, zero distortion)
   - 3 silent editorial beats (~560ms desktop / ~350ms mobile):
     1. Clicked still expands cleanly toward screening stage
     2. Hairline Copper (#D47A58) cut seam + crisp 1x-scale title/credit slate
     3. Docks onto real poster beneath drive-player.js; Drive mounts once settled
   - Directional Film-Splice Next/Prev/Related cuts & reverse close to card
   ========================================================================== */
function initScreeningModal() {
    const modal = document.getElementById('projectModal');
    const backdrop = modal ? modal.querySelector('.modal-backdrop') : null;
    const backBtn = document.getElementById('modalBackBtn');
    const closeBtn = document.getElementById('modalClapperboard');
    const mediaSide = modal ? modal.querySelector('.modal-media-side') : null;
    const stageBox = document.getElementById('screeningStageBox');
    const posterImg = document.getElementById('modalPosterImg');
    const spliceOverlay = document.getElementById('screeningSpliceOverlay');
    const mediaContainer = document.getElementById('modalMediaContainer');
    const externalLink = document.getElementById('modalExternalLink');
    const fallbackDriveLink = document.getElementById('modalFallbackDriveLink');
    const contactNudge = document.getElementById('modalContactNudge');
    const categoryEl = document.getElementById('modalCategory');
    const titleEl = document.getElementById('modalTitle');
    const descEl = document.getElementById('modalDescription');
    const roleEl = document.getElementById('modalRole');
    const toolsEl = document.getElementById('modalTools');
    const aspectEl = document.getElementById('modalAspect');
    const actionWrap = document.getElementById('modalActionWrap');
    const origPostLink = document.getElementById('modalOriginalPostLink');
    const relatedTrackEl = document.getElementById('modalRelatedTrack');
    const prevBtn = document.getElementById('modalPrevBtn');
    const nextBtn = document.getElementById('modalNextBtn');
    const storyToggleBtn = document.getElementById('toggleStoryDrawerBtn');
    const storyDrawer = document.getElementById('modalStoryDrawer');

    const portal = document.getElementById('frameToFilmPortal');
    const portalFrame = document.getElementById('ftfFrame');
    const portalImg = document.getElementById('ftfImg');
    const portalHud = document.getElementById('ftfHud');
    const portalSeam = document.getElementById('ftfCopperSeam');
    const portalKicker = document.getElementById('ftfKicker');
    const portalTitle = document.getElementById('ftfTitle');
    const portalCredit = document.getElementById('ftfCredit');

    if (!modal || !mediaContainer || !externalLink) return;

    let activeIndex = 0;
    let activeProject = null;
    let lastFocusedTrigger = null;
    let lastSourceInfo = null;
    let transitionToken = 0;
    let phase = 'idle'; // 'idle' | 'opening' | 'open' | 'splicing' | 'closing'
    let activeAnimations = [];
    let pendingTimers = [];
    let activeSourceHiddenEl = null;

    const prefersReducedMotion = () =>
        Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const scheduleTimer = (fn, delay) => {
        const id = setTimeout(() => {
            pendingTimers = pendingTimers.filter((t) => t !== id);
            fn();
        }, delay);
        pendingTimers.push(id);
        return id;
    };

    const restoreHiddenSource = () => {
        if (activeSourceHiddenEl) {
            activeSourceHiddenEl.style.opacity = '';
            activeSourceHiddenEl = null;
        }
    };

    const cancelActiveTransition = () => {
        transitionToken += 1;
        pendingTimers.forEach((id) => clearTimeout(id));
        pendingTimers = [];
        activeAnimations.forEach((anim) => {
            try { anim.cancel(); } catch (_) {}
        });
        activeAnimations = [];
        restoreHiddenSource();
        if (spliceOverlay) {
            spliceOverlay.classList.remove('is-splicing-next', 'is-splicing-prev');
        }
        modal.classList.remove('is-measuring', 'is-portal-opening', 'is-portal-fading-out', 'is-monitor-entering', 'is-monitor-staggering');
        if (portal) portal.hidden = true;
        if (portalFrame) {
            portalFrame.style.transform = '';
            portalFrame.style.clipPath = '';
        }
        if (portalHud) portalHud.style.opacity = '';
        if (portalSeam) portalSeam.style.transform = '';
        if (portalImg) portalImg.removeAttribute('src');
    };

    const isRectUsable = (rect) =>
        Boolean(rect && rect.width > 12 && rect.height > 12);

    const isElementVisibleInViewport = (el) => {
        if (!el || !el.isConnected) return false;
        const style = getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) {
            return false;
        }
        const rect = el.getBoundingClientRect();
        if (!isRectUsable(rect)) return false;
        return (
            rect.bottom > 16 &&
            rect.top < window.innerHeight - 16 &&
            rect.right > 16 &&
            rect.left < window.innerWidth - 16
        );
    };

    const clampRectToViewport = (rect) => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const left = Math.max(0, Math.min(vw, rect.left));
        const top = Math.max(0, Math.min(vh, rect.top));
        const right = Math.max(left, Math.min(vw, rect.right));
        const bottom = Math.max(top, Math.min(vh, rect.bottom));
        return {
            left,
            top,
            right,
            bottom,
            width: right - left,
            height: bottom - top
        };
    };

    const resolveSourceVisual = (project, triggerEl) => {
        if (triggerEl && triggerEl.id === 'coldOpenWatchBtn') {
            const heroStill = document.getElementById('heroColdPoster') || document.getElementById('apertureCanvas');
            if (heroStill) {
                return { imgEl: heroStill, rect: clampRectToViewport(heroStill.getBoundingClientRect()), hideSource: false };
            }
        }

        if (triggerEl && (triggerEl.id === 'heroWatchSourceBtn' || triggerEl.id === 'editPlayCutBtn')) {
            const gradeVp = document.getElementById('matchViewport');
            const gradeImg = document.getElementById('matchImgRight') || document.getElementById('matchImgLeft');
            if (gradeVp && isElementVisibleInViewport(gradeVp)) {
                return { imgEl: gradeImg || gradeVp, rect: clampRectToViewport(gradeVp.getBoundingClientRect()), hideSource: false };
            }
        }

        if (triggerEl) {
            const innerImg = triggerEl.querySelector('img');
            if (innerImg && isElementVisibleInViewport(innerImg)) {
                return { imgEl: innerImg, rect: innerImg.getBoundingClientRect(), hideSource: true };
            }
            if (isElementVisibleInViewport(triggerEl)) {
                return { imgEl: triggerEl, rect: triggerEl.getBoundingClientRect(), hideSource: false };
            }
        }

        const fallbackThumb = document.querySelector(`#portfolio-track .project-card[data-project-id="${project.id}"] img`);
        if (fallbackThumb && isElementVisibleInViewport(fallbackThumb)) {
            return { imgEl: fallbackThumb, rect: fallbackThumb.getBoundingClientRect(), hideSource: true };
        }
        return null;
    };

    const resolveReverseDestination = (project) => {
        if (lastSourceInfo && lastSourceInfo.imgEl && lastSourceInfo.imgEl.isConnected && isElementVisibleInViewport(lastSourceInfo.imgEl)) {
            if (lastFocusedTrigger && (lastFocusedTrigger.id === 'watchMatchLeftBtn' || lastFocusedTrigger.id === 'watchMatchRightBtn')) {
                const refreshed = resolveSourceVisual(project, lastFocusedTrigger);
                if (refreshed && isRectUsable(refreshed.rect)) return refreshed;
            }
            return {
                imgEl: lastSourceInfo.imgEl,
                rect: lastSourceInfo.imgEl.id === 'apertureCanvas' || lastSourceInfo.imgEl.classList.contains('aperture-still')
                    ? clampRectToViewport(lastSourceInfo.imgEl.getBoundingClientRect())
                    : lastSourceInfo.imgEl.getBoundingClientRect(),
                hideSource: Boolean(lastSourceInfo.hideSource)
            };
        }

        const vaultImg = document.querySelector(`#portfolio-track .project-card[data-project-id="${project.id}"] img`);
        if (vaultImg && isElementVisibleInViewport(vaultImg)) {
            return { imgEl: vaultImg, rect: vaultImg.getBoundingClientRect(), hideSource: true };
        }
        const vaultRow = document.querySelector(`#portfolio-track .project-card[data-project-id="${project.id}"]`);
        if (vaultRow && isElementVisibleInViewport(vaultRow)) {
            return { imgEl: vaultRow, rect: vaultRow.getBoundingClientRect(), hideSource: false };
        }
        return null;
    };

    const getRelatedProjects = (project) => {
        const targetCat = getCategoryText(project);
        const sameCategory = projectsData.filter((p) => p.id !== project.id && getCategoryText(p) === targetCat);
        const sameDiscipline = projectsData.filter((p) => p.id !== project.id && getCategoryText(p) !== targetCat && getProjectDiscipline(p) === getProjectDiscipline(project));
        const fallback = projectsData.filter((p) => p.id !== project.id);
        const pool = [];
        [...sameCategory, ...sameDiscipline, ...fallback].forEach((candidate) => {
            if (!pool.some((item) => item.id === candidate.id)) {
                pool.push(candidate);
            }
        });
        return pool.slice(0, 4);
    };

    const disposeCurrentDrive = () => {
        if (typeof window.disposeInlineDrivePlayer === 'function') {
            window.disposeInlineDrivePlayer();
        }
        mediaContainer.innerHTML = '';
        mediaContainer.classList.remove('drive-inline');
        if (stageBox) stageBox.style.setProperty('--toolbar-reserve', '0px');
        if (posterImg) posterImg.classList.remove('is-under-loaded');
    };

    const populateMetadata = (project) => {
        activeProject = project;
        const idx = projectsData.findIndex((p) => p.id === project.id);
        activeIndex = idx >= 0 ? idx : 0;

        if (mediaSide) {
            mediaSide.classList.toggle('is-portrait', project.aspect === 'portrait');
        }

        if (posterImg) {
            posterImg.src = project.thumbnail || '';
            posterImg.classList.remove('is-under-loaded');
        }

        externalLink.href = project.mediaUrl || '#';
        externalLink.textContent = 'Open Drive source link \u2192';
        if (fallbackDriveLink) {
            fallbackDriveLink.href = project.mediaUrl || '#';
        }

        if (categoryEl) categoryEl.textContent = `${getProjectDiscipline(project)} \u00B7 ${getCategoryText(project)}`.toUpperCase();
        if (titleEl) titleEl.textContent = getDisplayTitle(project);
        if (descEl) descEl.textContent = project.description || '';
        if (roleEl) roleEl.textContent = project.role || 'Video Editor';
        if (toolsEl) toolsEl.textContent = getToolsText(project);
        if (aspectEl) aspectEl.textContent = getAspectRatio(project);

        if (origPostLink) {
            if (project.originalPost) {
                origPostLink.href = project.originalPost;
                origPostLink.hidden = false;
            } else {
                origPostLink.href = '#';
                origPostLink.hidden = true;
            }
        }
        if (actionWrap) actionWrap.hidden = false;

        if (relatedTrackEl) {
            const related = getRelatedProjects(project);
            relatedTrackEl.innerHTML = related.map((rel) => `
                <button type="button" class="related-mini-card" data-related-id="${rel.id}" aria-label="Watch ${escapeHtml(getDisplayTitle(rel))}">
                    <img src="${escapeHtml(rel.thumbnail)}" alt="">
                    <span>${escapeHtml(getDisplayTitle(rel))}</span>
                </button>
            `).join('');

            relatedTrackEl.querySelectorAll('.related-mini-card[data-related-id]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const nextId = Number(btn.getAttribute('data-related-id'));
                    const nextProj = byId(nextId);
                    if (nextProj) runFilmSpliceCut(nextProj, 'next');
                });
            });
        }
    };

    const mountDriveIntoModal = (project) => {
        if (!project) return;
        if (typeof window.mountInlineDrivePlayer === 'function') {
            window.mountInlineDrivePlayer(project, mediaContainer, externalLink);
            const toolbar = mediaContainer.querySelector('.drive-toolbar');
            if (stageBox && toolbar) {
                stageBox.style.setProperty('--toolbar-reserve', `${Math.max(48, toolbar.offsetHeight)}px`);
            }
            const driveShell = mediaContainer.querySelector('.drive-player');
            const driveFrame = mediaContainer.querySelector('iframe');
            if (driveShell && project.thumbnail) {
                driveShell.style.setProperty('--stage-poster', `url("${encodeURI(project.thumbnail)}")`);
            }
            if (driveFrame && driveShell) {
                driveFrame.addEventListener('load', () => {
                    driveShell.classList.add('has-loaded');
                    if (posterImg) posterImg.classList.add('is-under-loaded');
                }, { once: true });
            }
        } else {
            mediaContainer.innerHTML = `<iframe src="${escapeHtml(project.mediaUrl)}" allow="autoplay; fullscreen" allowfullscreen title="${escapeHtml(getDisplayTitle(project))}"></iframe>`;
        }
    };

    const computeFlipKeyframes = (fromRect, toRect) => {
        const uScale = Math.max(fromRect.width / Math.max(1, toRect.width), fromRect.height / Math.max(1, toRect.height));
        const fromCx = fromRect.left + fromRect.width / 2;
        const fromCy = fromRect.top + fromRect.height / 2;
        const toCx = toRect.left + toRect.width / 2;
        const toCy = toRect.top + toRect.height / 2;
        const dx = fromCx - toCx;
        const dy = fromCy - toCy;
        const excessX = Math.max(0, (toRect.width - fromRect.width / uScale) / 2);
        const excessY = Math.max(0, (toRect.height - fromRect.height / uScale) / 2);

        return {
            sourceState: {
                transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${uScale.toFixed(5)})`,
                clipPath: `inset(${excessY.toFixed(2)}px ${excessX.toFixed(2)}px ${excessY.toFixed(2)}px ${excessX.toFixed(2)}px)`
            },
            targetState: {
                transform: 'translate3d(0px, 0px, 0) scale(1)',
                clipPath: 'inset(0px 0px 0px 0px)'
            }
        };
    };

    const setPortalGeometry = (targetRect, project) => {
        const applyBox = (el) => {
            if (!el) return;
            el.style.left = `${targetRect.left}px`;
            el.style.top = `${targetRect.top}px`;
            el.style.width = `${targetRect.width}px`;
            el.style.height = `${targetRect.height}px`;
        };
        applyBox(portalFrame);
        applyBox(portalHud);
        if (portalImg) portalImg.src = project.thumbnail || '';
        if (portalKicker) portalKicker.textContent = `${getProjectDiscipline(project).toUpperCase()} \u00B7 ${getAspectRatio(project)}`;
        if (portalTitle) portalTitle.textContent = getDisplayTitle(project);
        if (portalCredit) portalCredit.textContent = project.role || 'Video Editor';
    };

    const finalizeOpenModal = (project, tok) => {
        if (tok !== transitionToken) return;
        phase = 'open';
        modal.dataset.transitionState = 'open';
        modal.classList.remove('is-portal-opening');
        window.requestAnimationFrame(() => {
            if (tok === transitionToken) modal.classList.remove('is-monitor-staggering');
        });
        restoreHiddenSource();
        if (portal) portal.hidden = true;
        if (portalImg) portalImg.removeAttribute('src');
        if (closeBtn) {
            try { closeBtn.focus({ preventScroll: true }); } catch (_) { closeBtn.focus(); }
        }
        mountDriveIntoModal(project);
    };

    const openModalById = (projectId, triggerEl) => {
        const project = byId(Number(projectId));
        if (!project) return;

        cancelActiveTransition();
        disposeCurrentDrive();
        const tok = transitionToken;
        if (typeof window.setHeroAmbientSuppressed === 'function') window.setHeroAmbientSuppressed(true);
        if (typeof window.playCutTransitionSound === 'function') {
            window.playCutTransitionSound('monitor');
        }

        lastFocusedTrigger = (triggerEl && triggerEl instanceof HTMLElement) ? triggerEl : document.activeElement;
        lastSourceInfo = resolveSourceVisual(project, triggerEl);
        populateMetadata(project);

        const canFlip =
            !prefersReducedMotion() &&
            Boolean(portal && portalFrame && typeof portalFrame.animate === 'function') &&
            Boolean(lastSourceInfo && isRectUsable(lastSourceInfo.rect));

        if (!canFlip) {
            phase = 'open';
            modal.dataset.transitionState = 'open';
            const reduced = prefersReducedMotion();
            if (!reduced) modal.classList.add('is-monitor-entering');
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');
            document.body.style.overflow = 'hidden';
            if (!reduced) {
                window.requestAnimationFrame(() => {
                    window.requestAnimationFrame(() => {
                        if (tok === transitionToken) modal.classList.remove('is-monitor-entering');
                    });
                });
            }
            if (closeBtn) {
                try { closeBtn.focus({ preventScroll: true }); } catch (_) { closeBtn.focus(); }
            }
            window.requestAnimationFrame(() => {
                if (tok === transitionToken) mountDriveIntoModal(project);
            });
            return;
        }

        // Measure target #modalMediaContainer while modal is invisible
        modal.classList.add('is-measuring');
        const rawTargetRect = mediaContainer.getBoundingClientRect();
        modal.classList.remove('is-measuring');

        if (!isRectUsable(rawTargetRect)) {
            phase = 'open';
            modal.dataset.transitionState = 'open';
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');
            document.body.style.overflow = 'hidden';
            mountDriveIntoModal(project);
            return;
        }

        const isMobile = window.innerWidth <= 920;
        const duration = isMobile ? 240 : 300;
        const { sourceState, targetState } = computeFlipKeyframes(lastSourceInfo.rect, rawTargetRect);

        phase = 'opening';
        modal.dataset.transitionState = 'opening';
        setPortalGeometry(rawTargetRect, project);

        if (lastSourceInfo.hideSource && lastSourceInfo.imgEl) {
            activeSourceHiddenEl = lastSourceInfo.imgEl;
            activeSourceHiddenEl.style.opacity = '0';
        }

        portal.hidden = false;
        modal.classList.add('active', 'is-portal-opening', 'is-monitor-staggering');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        document.body.style.overflow = 'hidden';

        // Trigger backdrop fade slightly after start while card stays hidden until docking
        window.requestAnimationFrame(() => {
            if (tok !== transitionToken) return;
            const frameAnim = portalFrame.animate([sourceState, targetState], {
                duration,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                fill: 'forwards'
            });
            activeAnimations.push(frameAnim);

            if (portalSeam) {
                const seamAnim = portalSeam.animate(
                    [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
                    {
                        duration: Math.round(duration * 0.68),
                        delay: Math.round(duration * 0.14),
                        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                        fill: 'forwards'
                    }
                );
                activeAnimations.push(seamAnim);
            }

            if (portalHud) {
                const hudAnim = portalHud.animate(
                    [
                        { opacity: 0 },
                        { opacity: 1, offset: 0.4 },
                        { opacity: 1, offset: 0.84 },
                        { opacity: 0 }
                    ],
                    { duration, easing: 'ease-out', fill: 'forwards' }
                );
                activeAnimations.push(hudAnim);
            }

            // Reveal modal card around 55%, then cascade monitor chrome & controls right as frame docks
            scheduleTimer(() => {
                if (tok === transitionToken) {
                    modal.classList.remove('is-portal-opening');
                }
            }, Math.round(duration * 0.55));

            scheduleTimer(() => {
                if (tok === transitionToken) {
                    modal.classList.remove('is-monitor-staggering');
                }
            }, Math.round(duration * 0.72));

            frameAnim.onfinish = () => finalizeOpenModal(project, tok);
            scheduleTimer(() => finalizeOpenModal(project, tok), duration + 70);
        });
    };

    const runFilmSpliceCut = (nextProject, direction) => {
        if (!nextProject) return;

        if (phase === 'opening') {
            cancelActiveTransition();
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            phase = 'open';
        }

        const tok = ++transitionToken;
        disposeCurrentDrive();

        if (prefersReducedMotion() || !spliceOverlay) {
            populateMetadata(nextProject);
            phase = 'open';
            modal.dataset.transitionState = 'open';
            window.requestAnimationFrame(() => {
                if (tok === transitionToken) mountDriveIntoModal(nextProject);
            });
            return;
        }

        phase = 'splicing';
        modal.dataset.transitionState = 'splicing';
        const spliceClass = direction === 'prev' ? 'is-splicing-prev' : 'is-splicing-next';
        spliceOverlay.classList.remove('is-splicing-next', 'is-splicing-prev');
        void spliceOverlay.offsetWidth;
        spliceOverlay.classList.add(spliceClass);

        scheduleTimer(() => {
            if (tok !== transitionToken) return;
            populateMetadata(nextProject);
        }, 150);

        scheduleTimer(() => {
            if (tok !== transitionToken) return;
            spliceOverlay.classList.remove('is-splicing-next', 'is-splicing-prev');
            phase = 'open';
            modal.dataset.transitionState = 'open';
            mountDriveIntoModal(nextProject);
        }, 350);
    };

    const finalizeCloseModal = (tok) => {
        if (tok !== transitionToken) return;
        cancelActiveTransition();
        if (storyDrawer && storyToggleBtn) { storyDrawer.hidden = true; storyToggleBtn.setAttribute('aria-expanded', 'false'); }
        modal.classList.remove('active', 'is-portal-opening', 'is-portal-fading-out');
        modal.setAttribute('aria-hidden', 'true');
        modal.dataset.transitionState = 'closed';
        phase = 'idle';
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        if (typeof window.setHeroAmbientSuppressed === 'function') window.setHeroAmbientSuppressed(false);

        const focusTarget = (lastFocusedTrigger && isElementVisibleInViewport(lastFocusedTrigger))
            ? lastFocusedTrigger
            : document.querySelector('#portfolio-track .project-card, #coldOpenWatchBtn');
        if (focusTarget && typeof focusTarget.focus === 'function') {
            try { focusTarget.focus({ preventScroll: true }); } catch (_) { focusTarget.focus(); }
        }
        lastFocusedTrigger = null;
        lastSourceInfo = null;
        activeProject = null;
    };

    const closeModal = () => {
        if (phase === 'idle' && modal.getAttribute('aria-hidden') === 'true') return;
        if (phase === 'closing') {
            cancelActiveTransition();
            finalizeCloseModal(transitionToken);
            return;
        }

        const closingDuringOpen = phase === 'opening';
        const currentProj = activeProject;
        cancelActiveTransition();
        disposeCurrentDrive();
        const tok = transitionToken;
        if (typeof window.setHeroAmbientSuppressed === 'function') window.setHeroAmbientSuppressed(true);

        const destInfo = (!closingDuringOpen && currentProj && !prefersReducedMotion() && portal && portalFrame && typeof portalFrame.animate === 'function')
            ? resolveReverseDestination(currentProj)
            : null;
        const startRect = (!closingDuringOpen && !prefersReducedMotion()) ? mediaContainer.getBoundingClientRect() : null;

        if (closingDuringOpen || prefersReducedMotion() || !isRectUsable(startRect)) {
            finalizeCloseModal(tok);
            return;
        }

        const isMobile = window.innerWidth <= 920;

        if (!destInfo || !isRectUsable(destInfo.rect)) {
            // Opener card filtered out / hidden / scrolled out -> clean centered fade-scale
            phase = 'closing';
            modal.dataset.transitionState = 'closing';
            modal.classList.add('is-portal-fading-out');
            scheduleTimer(() => finalizeCloseModal(tok), isMobile ? 200 : 250);
            return;
        }

        // Reverse FLIP from modal poster stage back into card thumbnail
        const revDuration = isMobile ? 200 : 250;
        const { sourceState, targetState } = computeFlipKeyframes(destInfo.rect, startRect);

        phase = 'closing';
        modal.dataset.transitionState = 'closing';
        setPortalGeometry(startRect, currentProj);
        if (portalHud) portalHud.style.opacity = '0';
        if (portalSeam) portalSeam.style.transform = 'scaleX(0)';
        if (destInfo.hideSource && destInfo.imgEl) {
            activeSourceHiddenEl = destInfo.imgEl;
            activeSourceHiddenEl.style.opacity = '0';
        }

        portal.hidden = false;
        modal.classList.add('is-portal-fading-out');

        window.requestAnimationFrame(() => {
            if (tok !== transitionToken) return;
            const revAnim = portalFrame.animate([targetState, sourceState], {
                duration: revDuration,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'forwards'
            });
            activeAnimations.push(revAnim);
            revAnim.onfinish = () => finalizeCloseModal(tok);
            scheduleTimer(() => finalizeCloseModal(tok), revDuration + 60);
        });
    };

    const stepProject = (delta) => {
        if (!projectsData.length) return;
        const nextIdx = (activeIndex + delta + projectsData.length) % projectsData.length;
        runFilmSpliceCut(projectsData[nextIdx], delta < 0 ? 'prev' : 'next');
    };

    window.openPortfolioProjectModal = openModalById;

    if (backBtn) backBtn.addEventListener('click', closeModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);
    if (storyToggleBtn && storyDrawer) {
        storyToggleBtn.addEventListener('click', () => {
            const nextOpen = storyDrawer.hidden;
            storyDrawer.hidden = !nextOpen;
            storyToggleBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        });
    }
    if (prevBtn) prevBtn.addEventListener('click', () => stepProject(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepProject(1));
    if (contactNudge) {
        contactNudge.addEventListener('click', (e) => {
            e.preventDefault();
            cancelActiveTransition();
            disposeCurrentDrive();
            modal.classList.remove('active', 'is-portal-opening', 'is-portal-fading-out');
            modal.setAttribute('aria-hidden', 'true');
            modal.dataset.transitionState = 'closed';
            phase = 'idle';
            document.body.classList.remove('modal-open');
            document.body.style.overflow = '';
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        const isModalActive = modal.getAttribute('aria-hidden') === 'false' || phase === 'opening';
        if (!isModalActive) return;
        if (e.key === 'Escape') {
            e.preventDefault();
            closeModal();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepProject(-1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepProject(1);
        }
    });
}

/* ==========================================================================
   11. SCROLL REVEAL, LIGHTWEIGHT SECTION TYPING & DECORATIVE EDITOR CURSORS
   ========================================================================== */
function initScrollReveal() {
    const targets = Array.from(document.querySelectorAll('.reveal, #archiveCutBridge'));
    if (!targets.length) return;

    const markAllVisible = () => targets.forEach((el) => el.classList.add('is-visible'));
    const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = Boolean(conn && conn.saveData);
    if (saveData) document.documentElement.classList.add('save-data-active');

    window.__setEditorialJumpTarget = () => {};
    window.__setEditorialScrubbing = () => {};
    window.__editorialScrollBeats = { triggered: [], settledImmediate: [], events: {} };

    if (reduced || saveData || typeof window.IntersectionObserver !== 'function') {
        markAllVisible();
        return;
    }

    const SECTION_CONFIG = {
        'experience-edit': {
            kickerSel: '.paper-kicker',
            headingSel: '.paper-display-title',
            durationMs: 640,
            cursor: { label: 'GRADE · IN', mobileLabel: 'GRADE', target: 'grade-frame', frameSel: '#matchViewport' }
        },
        'selected-work': {
            kickerSel: '.chapter-kicker-subtle',
            headingSel: '.chapter-display-title',
            durationMs: 680,
            cursor: { label: 'CUT · 03', mobileLabel: 'CUT', target: 'heading-track' }
        },
        'vertical-stage': {
            kickerSel: '.chapter-kicker-subtle',
            headingSel: '.chapter-display-title',
            durationMs: 570,
            cursor: null
        },
        portfolio: {
            kickerSel: '.chapter-kicker-subtle',
            headingSel: '.chapter-display-title',
            durationMs: 530,
            cursor: { label: 'CONTACT SHEET', mobileLabel: 'SHEET', target: 'heading-mark' }
        },
        about: {
            kickerSel: '.paper-kicker',
            headingSel: '.paper-bio-quote',
            durationMs: 750,
            cursor: null
        },
        contact: {
            kickerSel: '.chapter-kicker-subtle',
            headingSel: '.curtain-headline',
            durationMs: 520,
            cursor: null
        }
    };

    const CURSOR_SVG = '<svg class="editor-cursor-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 2.5L19.5 11.2L12.8 13.4L10.3 20.5L4.5 2.5Z" fill="#f3f0ea" stroke="#070709" stroke-width="1.6" stroke-linejoin="round"/></svg>';

    const prepareSemanticReserve = (el, isKicker) => {
        if (!el) return null;
        const origNodes = Array.from(el.childNodes);
        const isInline = window.getComputedStyle(el).display === 'inline';
        const semanticWrap = document.createElement('span');
        semanticWrap.className = 'sec-type-semantic';
        semanticWrap.style.display = isInline ? 'inline' : 'block';
        origNodes.forEach((node) => semanticWrap.appendChild(node));
        el.appendChild(semanticWrap);
        el.classList.add('sec-type-host', 'is-typing-queued');
        if (isInline) el.classList.add('is-inline-host');
        if (isKicker) el.classList.add('is-kicker-host');
        return {
            el,
            semanticWrap,
            visualWrap: null,
            caretEl: null,
            chars: [],
            isKicker,
            settled: false
        };
    };

    const mountVisualTypingLayer = (prep) => {
        if (!prep || prep.settled || prep.visualWrap) return;
        const visualWrap = prep.semanticWrap.cloneNode(true);
        visualWrap.className = 'sec-type-visual';
        visualWrap.setAttribute('aria-hidden', 'true');

        const textNodes = [];
        const walker = document.createTreeWalker(visualWrap, NodeFilter.SHOW_TEXT);
        let cur;
        while ((cur = walker.nextNode())) {
            if (cur.nodeValue && cur.nodeValue.trim().length > 0) textNodes.push(cur);
        }

        const chars = [];
        textNodes.forEach((tn) => {
            const frag = document.createDocumentFragment();
            for (const ch of tn.nodeValue) {
                if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
                    frag.appendChild(document.createTextNode(' '));
                } else {
                    const span = document.createElement('span');
                    span.className = 'sty-c';
                    span.textContent = ch;
                    frag.appendChild(span);
                    chars.push(span);
                }
            }
            tn.parentNode.replaceChild(frag, tn);
        });

        prep.el.classList.remove('is-typing-queued');
        prep.el.classList.add('is-typing');
        prep.el.appendChild(visualWrap);

        const vr = visualWrap.getBoundingClientRect();
        const measureBox = (span) => {
            const r = span.getBoundingClientRect();
            return {
                x: r.right - vr.left + 1.5,
                y: r.top - vr.top + r.height * 0.09,
                h: Math.max(11, r.height * 0.82)
            };
        };
        const charCoords = chars.map(measureBox);
        const firstCoord = chars.length > 0 ? (() => {
            const r0 = chars[0].getBoundingClientRect();
            return {
                x: Math.max(0, r0.left - vr.left),
                y: r0.top - vr.top + r0.height * 0.09,
                h: Math.max(11, r0.height * 0.82)
            };
        })() : null;

        const caretEl = document.createElement('span');
        caretEl.className = 'sec-type-caret';
        caretEl.setAttribute('aria-hidden', 'true');
        if (firstCoord) {
            caretEl.style.height = `${firstCoord.h.toFixed(1)}px`;
            caretEl.style.transform = `translate3d(${firstCoord.x.toFixed(1)}px, ${firstCoord.y.toFixed(1)}px, 0)`;
        }
        visualWrap.appendChild(caretEl);

        prep.visualWrap = visualWrap;
        prep.caretEl = caretEl;
        prep.chars = chars;
        prep.charCoords = charCoords;
        prep.firstCoord = firstCoord;
    };

    const settleTypableElement = (prep) => {
        if (!prep || prep.settled) return;
        prep.settled = true;
        if (prep.caretEl && prep.caretEl.parentNode) prep.caretEl.remove();
        if (prep.visualWrap && prep.visualWrap.parentNode) prep.visualWrap.remove();
        // Keep prep.semanticWrap in place so settling triggers zero DOM-reparenting layout shift.
        prep.el.classList.remove('sec-type-host', 'is-typing-queued', 'is-typing', 'is-kicker-host');
    };

    const getVisualHeaderBottom = () => {
        const nav = document.getElementById('siteNav');
        if (!nav) return 88;
        const vh = window.innerHeight || document.documentElement.clientHeight || 900;
        const hitPad = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--clip-hit-pad') || '0') || 0;
        return Math.max(44, Math.min(Math.round(vh * 0.42), Math.round(nav.getBoundingClientRect().height - hitPad)));
    };

    const sectionStates = new Map();
    const triggerStates = new Map();
    const orderedStates = [];
    let activePlayingState = null;
    let jumpTargetId = null;
    let jumpTargetUntil = 0;
    let isEditorialScrubbing = false;
    let beatObserver = null;
    let beatObserverHeaderBottom = -1;

    targets.forEach((el) => {
        const id = el.id || '';
        const cfg = SECTION_CONFIG[id];
        if (!cfg) return;
        const kickerEl = cfg.kickerSel ? el.querySelector(cfg.kickerSel) : null;
        const headingEl = cfg.headingSel ? el.querySelector(cfg.headingSel) : null;
        const triggerEl = headingEl || kickerEl || el;
        const state = {
            id,
            sec: el,
            triggerEl,
            cfg,
            kicker: prepareSemanticReserve(kickerEl, true),
            heading: prepareSemanticReserve(headingEl, false),
            playing: false,
            settled: false,
            rafId: null,
            doneTimer: null,
            cursorStage: null
        };
        sectionStates.set(el, state);
        triggerStates.set(triggerEl, state);
        orderedStates.push(state);
    });

    const cleanupCursorStage = (state) => {
        if (state.cursorStage && state.cursorStage.parentNode) {
            state.cursorStage.remove();
        }
        state.cursorStage = null;
    };

    const settleSectionState = (state, reason = 'complete') => {
        if (!state || state.settled) return;
        if (state.rafId) {
            window.cancelAnimationFrame(state.rafId);
            state.rafId = null;
        }
        clearTimeout(state.doneTimer);
        state.doneTimer = null;
        state.playing = false;
        state.settled = true;
        if (beatObserver && state.triggerEl) beatObserver.unobserve(state.triggerEl);
        cleanupCursorStage(state);
        settleTypableElement(state.kicker);
        settleTypableElement(state.heading);
        state.sec.classList.add('is-visible');
        state.sec.dataset.editorialRevealed = '1';
        if (activePlayingState === state) activePlayingState = null;
        if (reason !== 'complete') {
            window.__editorialScrollBeats.settledImmediate.push(state.id);
        }
    };

    const easeSoft = (t) => {
        const x = Math.max(0, Math.min(1, t));
        return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    };
    const easeSoftDecel = (t) => {
        const x = Math.max(0, Math.min(1, t));
        return 1 - Math.pow(1 - x, 2.4);
    };
    const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));

    const startSectionBeat = (state) => {
        if (!state || state.settled || state.playing) return;
        if (activePlayingState && activePlayingState !== state) {
            settleSectionState(activePlayingState, 'preempt');
        }

        const vh = window.innerHeight || document.documentElement.clientHeight || 900;
        const headerBottom = getVisualHeaderBottom();
        const trigRect = state.triggerEl.getBoundingClientRect();

        activePlayingState = state;
        state.playing = true;
        state.sec.classList.add('is-visible');
        window.__editorialScrollBeats.triggered.push(state.id);

        if (state.kicker) mountVisualTypingLayer(state.kicker);
        if (state.heading) mountVisualTypingLayer(state.heading);

        const durationMs = state.cfg.durationMs || 610;
        const holdCaretMs = 85;
        const totalMs = Math.min(840, Math.max(400, durationMs + holdCaretMs));

        window.__editorialScrollBeats.events[state.id] = {
            triggerTop: Math.round(trigRect.top),
            triggerBottom: Math.round(trigRect.bottom),
            vh: Math.round(vh),
            triggerRatio: Number((trigRect.top / Math.max(1, vh)).toFixed(3)),
            headerBottom,
            durationMs,
            totalMs,
            scrollY: Math.round(window.scrollY || window.pageYOffset || 0)
        };

        const kChars = state.kicker ? state.kicker.chars : [];
        const hChars = state.heading ? state.heading.chars : [];
        const kCaret = state.kicker ? state.kicker.caretEl : null;
        const hCaret = state.heading ? state.heading.caretEl : null;

        let cursorCtrl = null;
        const cursorCfg = state.cfg.cursor;
        if (cursorCfg && state.heading && state.sec.offsetWidth > 0) {
            const isMobile = window.innerWidth <= 767;
            const secRect = state.sec.getBoundingClientRect();
            const headRect = state.heading.el.getBoundingClientRect();
            const kRect = state.kicker?.el ? state.kicker.el.getBoundingClientRect() : null;
            const clampX = (x) => Math.max(8, Math.min(Math.max(12, secRect.width - (isMobile ? 84 : 96)), x));
            const clampY = (y) => Math.max(8, Math.min(Math.max(12, secRect.height - 42), y));

            let targetX = isMobile
                ? clampX(headRect.left - secRect.left + Math.min(Math.max(96, headRect.width - 76), 178))
                : clampX(headRect.left - secRect.left + 6);
            let targetY = isMobile
                ? clampY((kRect ? kRect.top : headRect.top) - secRect.top - 4)
                : clampY(headRect.bottom - secRect.top + 2);

            if (!isMobile && cursorCfg.frameSel) {
                const frameEl = state.sec.querySelector(cursorCfg.frameSel);
                if (frameEl) {
                    const fr = frameEl.getBoundingClientRect();
                    if (fr.top < vh * 0.90 && fr.bottom > headerBottom + 10) {
                        targetX = clampX(fr.left - secRect.left - 8);
                        targetY = clampY(fr.top - secRect.top - 22);
                    }
                }
            }

            const startX = isMobile
                ? clampX(targetX + 26)
                : clampX(targetX + (cursorCfg.target === 'heading-track' ? -30 : 68));
            const startY = isMobile
                ? clampY(targetY - 10)
                : clampY(targetY - (cursorCfg.frameSel ? 18 : 14));
            const endX = isMobile
                ? clampX(targetX - 6)
                : clampX(targetX + (cursorCfg.target === 'heading-track' ? Math.min(96, headRect.width * 0.24) : 28));
            const endY = targetY;

            const stage = document.createElement('div');
            stage.className = 'sec-cursor-stage';
            stage.setAttribute('aria-hidden', 'true');
            stage.innerHTML = `
                <div class="editor-cursor-pointer">
                    ${CURSOR_SVG}
                    <span class="editor-cursor-tag">${isMobile ? cursorCfg.mobileLabel : cursorCfg.label}</span>
                </div>
                <span class="editor-cursor-ring"></span>
            `;
            state.sec.appendChild(stage);
            state.cursorStage = stage;

            cursorCtrl = {
                pointer: stage.querySelector('.editor-cursor-pointer'),
                ring: stage.querySelector('.editor-cursor-ring'),
                startX,
                startY,
                targetX,
                targetY,
                endX,
                endY,
                clicked: false
            };
        }

        const startTime = performance.now();
        let lastK = 0;
        let lastH = 0;

        const kCoords = state.kicker?.charCoords || [];
        const hCoords = state.heading.charCoords || [];
        const kFirst = state.kicker?.firstCoord || null;
        const hFirst = state.heading.firstCoord || null;
        const placeCaret = (caretEl, coord, visible) => {
            if (!caretEl) return;
            caretEl.style.opacity = visible ? '1' : '0';
            if (visible && coord) {
                caretEl.style.height = `${coord.h.toFixed(1)}px`;
                caretEl.style.transform = `translate3d(${coord.x.toFixed(1)}px, ${coord.y.toFixed(1)}px, 0)`;
            }
        };

        const tick = (now) => {
            if (state.settled) return;
            const elapsed = Math.max(0, now - startTime);
            const typeRatio = Math.min(1, elapsed / durationMs);
            const totalRatio = Math.min(1, elapsed / totalMs);

            // Optional brief kicker typing during 0..42% while heading runs 8..100%
            if (kChars.length > 0) {
                const kCount = Math.min(kChars.length, Math.floor(Math.min(1, typeRatio / 0.42) * kChars.length));
                for (let i = lastK; i < kCount; i += 1) {
                    if (kChars[i]) kChars[i].classList.add('is-typed');
                }
                if (kCount >= kChars.length) {
                    placeCaret(kCaret, null, false);
                } else {
                    const kc = kCount > 0 ? kCoords[kCount - 1] : kFirst;
                    placeCaret(kCaret, kc, true);
                }
                lastK = kCount;
            }

            if (hChars.length > 0) {
                const hProg = Math.max(0, Math.min(1, (typeRatio - 0.08) / 0.92));
                const hCount = Math.min(hChars.length, Math.floor(hProg * hChars.length));
                for (let i = lastH; i < hCount; i += 1) {
                    if (hChars[i]) hChars[i].classList.add('is-typed');
                }
                const showHCaret = hCount > 0 || kChars.length === 0 || lastK >= kChars.length;
                const hc = hCount > 0 ? hCoords[hCount - 1] : hFirst;
                placeCaret(hCaret, hc, showHCaret);
                lastH = hCount;
            }

            if (cursorCtrl && cursorCtrl.pointer) {
                let cx = cursorCtrl.targetX;
                let cy = cursorCtrl.targetY;
                let op = 1;
                if (totalRatio < 0.38) {
                    const u = easeSoft(totalRatio / 0.38);
                    cx = lerp(cursorCtrl.startX, cursorCtrl.targetX, u);
                    cy = lerp(cursorCtrl.startY, cursorCtrl.targetY, u);
                    op = Math.min(1, easeSoft(Math.min(1, totalRatio / 0.20)));
                } else if (totalRatio < 0.80) {
                    if (!cursorCtrl.clicked) {
                        cursorCtrl.clicked = true;
                        if (cursorCtrl.ring) {
                            cursorCtrl.ring.style.left = `${cursorCtrl.targetX.toFixed(1)}px`;
                            cursorCtrl.ring.style.top = `${cursorCtrl.targetY.toFixed(1)}px`;
                            cursorCtrl.ring.classList.add('is-pulsing');
                        }
                    }
                    const u = easeSoft((totalRatio - 0.38) / 0.42);
                    cx = lerp(cursorCtrl.targetX, cursorCtrl.endX, u);
                    cy = lerp(cursorCtrl.targetY, cursorCtrl.endY, u);
                } else {
                    const u = easeSoftDecel((totalRatio - 0.80) / 0.20);
                    cx = cursorCtrl.endX + 3 * u;
                    cy = cursorCtrl.endY;
                    op = Math.max(0, 1 - easeSoft((totalRatio - 0.80) / 0.20));
                }
                cursorCtrl.pointer.style.opacity = op.toFixed(3);
                cursorCtrl.pointer.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
            }

            if (totalRatio < 1) {
                state.rafId = window.requestAnimationFrame(tick);
            } else {
                settleSectionState(state, 'complete');
            }
        };

        state.rafId = window.requestAnimationFrame(tick);
        state.doneTimer = setTimeout(() => {
            if (!state.settled) settleSectionState(state, 'complete');
        }, totalMs + 60);
    };

    const settleSectionsAbove = (targetIdx) => {
        for (let i = 0; i < targetIdx; i += 1) {
            settleSectionState(orderedStates[i], 'skipped');
        }
    };

    window.__setEditorialScrubbing = (active) => {
        isEditorialScrubbing = Boolean(active);
        if (isEditorialScrubbing && activePlayingState) {
            settleSectionState(activePlayingState, 'scrub');
        }
    };

    window.__setEditorialJumpTarget = (secId, immediate) => {
        if (!secId) {
            jumpTargetId = null;
            jumpTargetUntil = 0;
            return;
        }
        jumpTargetId = secId;
        jumpTargetUntil = performance.now() + 1150;
        const targetIdx = orderedStates.findIndex((s) => s.id === secId);
        if (targetIdx > 0) settleSectionsAbove(targetIdx);
        if (immediate && targetIdx >= 0) {
            settleSectionState(orderedStates[targetIdx], 'direct-anchor');
            jumpTargetId = null;
        }
    };

    document.addEventListener('click', (e) => {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor) return;
        const href = anchor.getAttribute('href') || '';
        const id = href.replace(/^#/, '');
        if (!id) return;
        const idx = orderedStates.findIndex((s) => s.id === id);
        if (idx >= 0) {
            window.__setEditorialJumpTarget(id, false);
        }
    });

    const handleVisibilityAndBeats = (isInitialPass) => {
        const vh = window.innerHeight || document.documentElement.clientHeight || 900;
        const headerBottom = getVisualHeaderBottom();
        const triggerBottomY = Math.max(headerBottom + 36, Math.round(vh * 0.78));
        const now = performance.now();
        if (jumpTargetId && now > jumpTargetUntil) {
            jumpTargetId = null;
        }

        if (activePlayingState && activePlayingState.playing) {
            const hr = activePlayingState.triggerEl.getBoundingClientRect();
            if (hr.bottom < Math.max(0, headerBottom - 28) || hr.top > vh + 24) {
                settleSectionState(activePlayingState, 'offscreen');
            }
        }

        // Section reveal fade stays smooth as section enters viewport
        targets.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= vh * 0.96 && !el.classList.contains('is-visible')) {
                el.classList.add('is-visible');
                if (typeof revealObserver !== 'undefined' && revealObserver) revealObserver.unobserve(el);
            }
        });

        const scrollTop = window.scrollY || window.pageYOffset || 0;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
        const atPageBottom = maxScroll > 0 && scrollTop >= maxScroll - 4;

        // Heading beat triggers ONLY from the actual heading crossing readable region [headerBottom, 78% vh]
        const visibleUnplayed = [];
        orderedStates.forEach((st) => {
            if (st.settled || st.playing) return;
            const hRect = st.triggerEl.getBoundingClientRect();
            if (hRect.bottom <= headerBottom + 4) {
                settleSectionState(st, isInitialPass ? 'above-fold' : 'fast-scroll');
                return;
            }
            const inReadableBand = hRect.top <= triggerBottomY || (atPageBottom && hRect.top <= vh - 16);
            if (inReadableBand && hRect.bottom > headerBottom + 4) {
                visibleUnplayed.push(st);
            }
        });

        let toPlay = null;
        if (visibleUnplayed.length > 0) {
            if (isEditorialScrubbing) {
                visibleUnplayed.forEach((st) => settleSectionState(st, 'scrub'));
            } else if (jumpTargetId) {
                visibleUnplayed.forEach((st) => {
                    if (st.id === jumpTargetId) toPlay = st;
                    else settleSectionState(st, 'jump-pass');
                });
            } else {
                for (let i = 0; i < visibleUnplayed.length - 1; i += 1) {
                    settleSectionState(visibleUnplayed[i], 'multi-pass');
                }
                toPlay = visibleUnplayed[visibleUnplayed.length - 1];
            }
        }

        if (toPlay) {
            if (beatObserver && toPlay.triggerEl) beatObserver.unobserve(toPlay.triggerEl);
            startSectionBeat(toPlay);
        }
    };

    const revealObserver = new IntersectionObserver((entries, obs) => {
        let shouldReveal = false;
        entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 900) * 0.96) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
                shouldReveal = true;
            }
        });
        if (shouldReveal) handleVisibilityAndBeats(false);
    }, { threshold: 0.01, rootMargin: '0px 0px -4% 0px' });
    targets.forEach((el) => revealObserver.observe(el));

    const ensureBeatObserver = () => {
        const hb = getVisualHeaderBottom();
        if (beatObserver && Math.abs(hb - beatObserverHeaderBottom) <= 6) return;
        if (beatObserver) beatObserver.disconnect();
        beatObserverHeaderBottom = hb;
        beatObserver = new IntersectionObserver((entries) => {
            let triggered = false;
            entries.forEach((entry) => {
                if (entry.isIntersecting) triggered = true;
            });
            if (triggered) handleVisibilityAndBeats(false);
        }, { threshold: 0.01, rootMargin: `-${hb}px 0px -22% 0px` });
        window.__editorialObserver = beatObserver;
        orderedStates.forEach((st) => {
            if (!st.settled && !st.playing && st.triggerEl) {
                beatObserver.observe(st.triggerEl);
            }
        });
    };
    ensureBeatObserver();

    let revealRaf = false;
    const scheduleRevealCheck = () => {
        if (revealRaf) return;
        revealRaf = true;
        window.requestAnimationFrame(() => {
            revealRaf = false;
            handleVisibilityAndBeats(false);
        });
    };

    window.addEventListener('scroll', scheduleRevealCheck, { passive: true });
    window.addEventListener('resize', () => {
        ensureBeatObserver();
        scheduleRevealCheck();
    }, { passive: true });
    window.addEventListener('hashchange', () => {
        const hashId = (window.location.hash || '').replace(/^#/, '');
        if (hashId && orderedStates.some((s) => s.id === hashId)) {
            window.__setEditorialJumpTarget(hashId, true);
        }
        scheduleRevealCheck();
    }, { passive: true });

    // Respect direct URL hash on first load: settle immediately with zero backlog
    const initHash = (window.location.hash || '').replace(/^#/, '');
    if (initHash && orderedStates.some((s) => s.id === initHash)) {
        window.__setEditorialJumpTarget(initHash, true);
    }
    handleVisibilityAndBeats(true);
}

/* ==========================================================================
   12. BOOTSTRAP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('copyrightYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initEditorEntryAssembly();
    initCutSoundEngine();
    initMobileNavDrawer();
    initPageTimelineRail();
    initVerticalReelCarousel();
    initEditedSequenceHero();
    initShowreelScreeningModal();
    initColorGradeCompare();
    initScreenIdDelegates();
    initVaultArchive();
    initBriefDrawer();
    initScreeningModal();
    initScrollReveal();
});
