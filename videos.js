// VIDEO DATA - ADD YOUR IFRAME LINKS HERE
// Just copy and paste your iframe code and specify the category

const videoData = [
    {
        // Music Video
        iframe: `<iframe src="https://www.youtube.com/embed/poGHJgFwkgw" title="Namami Shamishan | Rudrashtakam | Bhakti Life" frameborder="0" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        // Music Video
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/5Eqb_-j3FDA" title="Coke Studio | Season 14 | Pasoori | Ali Sethi x Shae Gill" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        // Bhajan Video
        iframe: `<iframe width="1097" height="423" src="https://www.youtube.com/embed/OXm4-3Er8po?list=RDOXm4-3Er8po" title="Radhe Radhe - राधे राधे - Official Music Video | Hansraj Raghuwanshi | Mista Baaz | iSur" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        // Bhajan Video
        iframe: `<iframe width="783" height="440" src="https://www.youtube.com/embed/52P_CbO30k4" title="SHRI HANUMAN AMRITWANI IN PARTS Part 4 by ANURADHA PAUDWAL I Full Video Song" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        // Bhajan Video
        iframe: `<iframe width="783" height="440" src="https://www.youtube.com/embed/Hy55Ij78amM" title="Hey Ram Hey Ram - Shri Ram Dhun | Jagjit Singh | हे राम हे राम | Sudarshan Faakir" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        // Music Video
        iframe: `<iframe width="783" height="440" src="https://www.youtube.com/embed/UVvXK1rq3ZU?list=RDUVvXK1rq3ZU" title="Kalo Keshma Relimai - Dinesh Dhakal (Lyrics)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        // Music Video
        iframe: `<iframe width="783" height="440" src="https://www.youtube.com/embed/IySf4-aX_lM?list=RDIySf4-aX_lM" title="New Nepali Movie - &quot;Shatru Gate&quot; Song || Piratiko Barko || Kali Prasad Ft. Paul, Aanchal" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        // Education Video
        iframe: `<iframe width="738" height="415" src="https://www.youtube.com/embed/wjZofJX0v4M" title="Transformers, the tech behind LLMs | Deep Learning Chapter 5" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "education"
    },
    {
        // Education Video
        iframe: `<iframe width="738" height="415" src="https://www.youtube.com/embed/IHZwWFHWa-w" title="Gradient descent, how neural networks learn | Deep Learning Chapter 2" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "education"
    },
    {
        // Sports Video - Example
        iframe: `<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Sports Highlights" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "sports"
    },
    {
        // Entertainment Video - Example
        iframe: `<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Entertainment Show" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "entertainment"
    },
    {
        iframe: `<iframe width="862" height="485" src="https://www.youtube.com/embed/GBu54m0cEvg" title="Sushant KC - Aama" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="1422" height="889" src="https://www.youtube.com/embed/MuVrsDfgwI0" title="Shreeman Narayan Narayan Hari Hari - Dhun" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        iframe: `<iframe width="862" height="485" src="https://www.youtube.com/embed/mpQfVNcLHGA" title="The Essential Guide to Load Balancing Strategies and Techniques" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "education"
    },
    {
        iframe: `<iframe width="791" height="445" src="https://www.youtube.com/embed/tRScKDcYxlk?list=RDOnb6_bRJ0Bw" title="Jaikal Mahakal - Full Video | Goodbye | Amitabh Bachchan, Rashmika Mandanna| Amit Trivedi, Swanand K" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        iframe: `<iframe width="783" height="458" src="https://www.youtube.com/embed/b_yDzgq5Gas?list=RDjeeAt7tCkY4" title="bhajan श्री ठाकुर बांके बिहारी भजन। वृंदावन  हरे,हरे रामा रामा,हरे कृष्णा,#vrindavan#video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        iframe: `<iframe width="907" height="380" src="https://www.youtube.com/embed/JqZ7Owwt2Cw?list=RDJqZ7Owwt2Cw" title="Kafle [काफ्ले] Movie Song [ऊनको स्वीटर] Jhuma Limbu | Sujan Chapagain | In Cinemas Baisakh 26/May 09" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="1018" height="572" src="https://www.youtube.com/embed/S6UiK9YD0mE" title="Shri Krishan Govind Hare Murari || Bhajan by Jagjit Singh || Audio Song ||" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {   iframe: `<iframe width="976" height="549" src="https://www.youtube.com/embed/ZsXCkEbtznk" title="Sujan Chapagain | Gajale Sunchari [ गाजले सुनचरी ] ArtMandu | Travel Song | Feat. Sampada &amp; Samishan" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {   iframe: `<iframe width="1018" height="572" src="https://www.youtube.com/embed/0_sZlZn8aLY" title="Timro Pratiksa - Shallum Lama [To Mini][Official Video]" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/cCMSbph31PY" title="BATULO JUN Title Song | SD Yogi & Sanu Sunar" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/aGAcUiGMNYA" title="Hawa Jhai Shital | Dhaago - Sambandha Ko | SD Yogi & Subani Moktan" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/46Ie-GAR7ok" title="Mayalu - Swoopna Suman Ft. Dr. Trishala Gurung (Official MV)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/DXStTwh9SSA" title="Phool [फूल] | Oonko Sweater [ऊनको स्वीटर] | Sujan Chapagain" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/kJTgA-aBwZA" title="Jun Na Heri (Fulai Tipi) - Wangden Sherpa & Sushant Ghimire" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/p7wDS1VV3n4" title="Rukum Maikot | Khusma | SD Yogi & Shanti Shree Pariyar" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/BFZCUD7qL24" title="Phul Butte Sari (Female Version) - Milan Newar" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/wAHg_eK9eW4" title="Timi Nacha Na - Wangden Sherpa" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/7SaM24Cjzj0" title="Kasari Bhanu - Swoopna Suman" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/AS-TSTRRKgQ" title="Mayalu Mayalu - Subodh KC" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/pj13aJJnsA4" title="Thakkhola Ko Tirai Ma" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        // Bhajan Video - Krishna Ji
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/xVU2UDaFOfE" title="Radha Gori Gori (Lyrical Video) | Indresh Upadhyay | B Praak | Kripa Records" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        // Bhajan Video - Krishna Ji
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/rlLUjeZorq0" title="Achyutam Keshavam Krishna Damodaram | Alka Yagnik | Krishna Song for Peace | Full Audio" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        // Bhajan Video - Vishnu Ji
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/Im5TK-glA9M" title="Shantakaram Bhujagashayanam | Vishnu Mantra For Peace &amp; Protection | शान्ताकारं भुजगशयनं" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        // Bhajan Video - Shiv Ji
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/KRhcTPKdmrk" title="Shiv Tandav Stotram | Shankar Mahadevan" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        // Bhajan Video - Shiv Ji
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/gaJR15qWTDA" title="Mera Bhola Hai Bhandari | Hansraj Raghuwanshi | Suresh Verma | Official Video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        // Bhajan Video - Ram Sita
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/tQXUtu-D6ts" title="Sita Ram Sita Ram Sita Ram Kahiye | Ravindra Jain" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        // Bhajan Video - Ram Sita
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/s4AfkYHqNY0" title="सीता सीता सीता सीता राम गाइये - भजन !! SITA SITA SITA SITA RAM GAYIYE !! Pujya Rajan Jee" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/c1bLvzZYXjM" title="TIMRO AANKHA - Swoopna Suman (Official MV)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/4wIXoekdbsI" title="Upahaar - Swoopna Suman (Official M/V)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/PHWHxbg9dQU" title="Baacha Bhayo - (Our Wedding Song) - Jyotsna &amp; Swoopna" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "music"
    },
    {
        iframe: `<iframe width="853" height="480" src="https://www.youtube.com/embed/XGUs2vtxcHQ" title="Hey Krishna Gopal Hari | हे कृष्णा गोपाल हरी | Jagjit Singh | New Bhajan And Kirtan 2022" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        category: "bhajan"
    },
    // Template Format
    {
        iframe: ``,
        category: ""
    },

];
