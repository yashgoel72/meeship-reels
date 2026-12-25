# "Kurti bheji thi, wapas eent aayi!" Reel (wrong return claim, 2026-12-25)

26.3s, 1080x1920, 30fps. A return parcel holds a brick instead of the kurti. Three steps to claim, then "aur galti meri ho toh?" and the free label tool's Sort by SKU. Version 3, after Yash asked for simpler lines, a new opening and more on the claim and the sorter.

- The brick story is an example and is labelled so on screen.
- Claim path (Support, returns issue, Wrong product; sub-order number, unboxing video, product photo, label photo; 7 days from the return's delivery) comes from two third-party seller guides checked on 25 Dec 2026: oneclickoms.com/guides/meesho-wrong-return-claim and ecomvanshika.com/blog/meesho-return-claim-guide. The 7-day window was confirmed by Yash in his own Meesho supplier panel on 26 Dec 2026 (no public Meesho page found). Other guides give 48-72 hours, so the Reel and caption also tell sellers to check their own panel.
- The claim phone screen is a drawing, labelled "samjhane ke liye banayi screen". The label tool screen is a capture of the real page.
- Sort by SKU groups labels with the same SKU code, not by product type. The Reel's "saari kurti saath" is a shortcut for that; say "same SKU ke label saath" next time.
- Cover: `thumb_offset_ms` 1400.
- The caption must keep the words "label crop": the LINK auto-DM uses them to send the label tool.
- Voices are AI (Azure en-IN-Arjun:DragonHDV3Neural and hi-IN-Diya:DragonLatestNeural), so publish with the AI label on.

## Rebuild (from `source/`)
1. `npm i playwright three`. `vo.py` imports `KEY` from `reels/meeship-92-sasta/source/tts.py` and needs AZURE_OPENAI_API_KEY; the takes used are in `vo/`.
2. Third-party files, not committed: `font/` (Poppins, Kalam: SIL OFL 1.1), `tex/` (Poly Haven `wood_table_001` and `brown_photostudio_02`, CC0; label tool screenshots), `foot/tape` (JPEG frames of Mixkit 42137, Free License), `sfx/<id>.mp3` and `403.mp3` (Mixkit free licences, ids in `mix.py`). `scene.js` is the built scene; `mid.js` is this Reel's part of it (`build.py` joins it with two older scenes).
3. `python3 plan.py`, `node render.js meta > meta.json`, `python3 mix.py`, `node render.js v 0 790`, `bash enc.sh`.

## Caption

```
Kurti bheji thi, return mein eent aayi 🧱 Aapke parcel mein sabse ajeeb kya nikla? Comment mein batao 👇

Galat return aaye toh 3 kaam:
1️⃣ Parcel kholne se PEHLE video chalu karo. Label dikhao, phir kholo, bina cut
2️⃣ Supplier panel > Support > return wala issue > Wrong product
3️⃣ Sub-order number, unboxing video, product photo aur label photo daalo. Return milne ke 7 din ke andar

(Kahani ek example hai aur claim screen samjhane ke liye banayi hai. Rules badal sakte hain, apna panel check karo.)

Aur label badal jaaye toh customer ko doosra parcel jaata hai, kharcha aapka. Free label crop tool mein "Sort by SKU" chuno: saari kurti ke label saath, saari saree ke saath. Packing mein galti kam.

Tool chahiye? Comment karo LINK, DM mein bhej denge. Bio mein bhi hai.

Save kar lo, agle return par kaam aayega 📌

#meeshoseller #meeshosupplier #meeshoreturn #onlineseller #ecommerceindia
```
