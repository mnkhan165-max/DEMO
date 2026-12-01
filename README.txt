SERENE STUDIO & EVENTS - LUXURY 3D WEBSITE (GitHub Pages ke liye ready)
========================================================================

Is folder me sab kuch pehle se taiyaar hai. Aapki videos aur photos site me judi hui hain.
Aapko bas isse GitHub par upload karna hai.

FOLDER STRUCTURE
----------------
index.html     <- website ka content (text yahan badalna hai)
style.css      <- colors, design, animation
main.js        <- 3D effects, reel carousel, buttons
media/         <- sab videos, photos, logo (is folder ko bhi upload karna hai)
   hero-bg.mp4            blurred background video (hero)
   hero-celebration.mp4   hero ke 3D card ke liye chhota clip
   reel-process.mp4, reel-celebration.mp4, reel-venue.mp4, reel-experience.mp4   3D reel carousel
   still-*.jpg            real event photos (gallery + 3D magnets)
   logo.png               Serene logo


STEP 1: GitHub par upload (free hosting)
----------------------------------------
1. github.com par login karo -> upar "+" -> "New repository".
2. Name likho: serene-studio  | "Public" select karo | "Create repository".
3. "uploading an existing file" link par click karo.
4. Is folder ki SAARI cheezein (index.html, style.css, main.js, README.txt aur "media" folder)
   drag karke daalo. Upload poora hone do, phir neeche "Commit changes" dabao.
   (Har file 25 MB se chhoti hai, isliye web upload chalega.)
5. Repo me Settings -> Pages -> Source: "Deploy from a branch"
   -> Branch: main, Folder: /(root) -> Save.
6. 1-2 minute baad link milega:
   https://<aapka-username>.github.io/serene-studio/
   Yahi link client ko share karo.


STEP 2: Phone aur laptop par test karo
--------------------------------------
[ ] Hero me 3 floating video cards dikh rahe hain
[ ] "The Serene Signature" me magnets mouse/ungli se hilte hain, hover/tap par palatte hain
[ ] Reels section me left/right arrow aur swipe chal raha hai
[ ] Beech wali reel par tap karo: full screen video sound ke saath khulti hai
[ ] Call, WhatsApp, Email, Instagram buttons sahi khulte hain
[ ] Enquiry form: "Send on WhatsApp" dabane par message ke saath WhatsApp khulta hai


NOTES (zaroor padhein)
----------------------
1. INSTAGRAM: Aapki video ke watermark me @serenestudio_events likha hai, wahi link site me
   lagaya hai (instagram.com/serenestudio_events). Publish se pehle ek baar click karke
   confirm kar lein ki sahi page khulta hai.
2. PRIVACY: Videos/photos me asli guests aur bachche dikh rahe hain. Public site par lagane se
   pehle event hosts ki permission le lena achha rehta hai.
3. Original videos site me nahi lagayi, unke chhote (compressed) versions lagaye hain taaki
   site phone par bhi tez chale. Total media size lagbhag 15 MB hai.
4. Pehli reel ke andar "Some people collect memories. I turn them into magnets." likha hai,
   wahi line site ke "Signature" section me bhi quote ki tarah hai.
5. Static site hai, isliye enquiry form ka data save nahi hota. Enquiry WhatsApp par jaati hai.


APNI VIDEO/PHOTO BADALNI HO TO
------------------------------
Nayi video ko media folder me wahi naam dekar daalo (jaise reel-process.mp4) aur GitHub par
upload karke purani file ko replace kar do. Video 540x960 (portrait) aur 5 MB se chhoti rakho.
