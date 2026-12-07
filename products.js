const myProducts = [
  // ---------- 👰 فساتين الزفاف (38) ----------
  {
    id: 1,
    name_ar: "فستان شيفون أخضر مريمي بياقة عالية وأكمام طويلة",
    name_en:
      "Coutiva Elegant Queen Autumn/Winter Women's Chiffon High Collar Long Sleeve A-Line Swing Dress Sage Green Pearl Rhinestone Luxury Formal Wedding Gown",
    price: 47.95,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/04/28/49/1777352924819842f475fc733ca48eca22416a0ee2_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6qty6o2dk?ismg_ol=4JICHs4l71J_01_KOC-C",
  },
  {
    id: 2,
    name_ar: "فستان أحمر مطرز بياقة مستديرة وأكمام قصيرة مكشكشة",
    name_en:
      "Anewsta Women's Elegant Elegant Round Neck Hollow Embroidery Water-Soluble Floral Waist-Cinching Flared Hem Ruffle Short Sleeve Dress, Elegant, Formal, Party, Chic, Work, Graduation, Wedding, Redress",
    price: 45.56,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/07/14/c3/1783996376b43c47cf041ef9e4ce56a810108757a5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af78t4bvw9a?ismg_ol=BOXgjpbBLs1_01_KOC-C",
  },
  {
    id: 3,
    name_ar: "فستان شبكي مطرز بالزهور وأكمام فانوس للمقاسات الكبيرة",
    name_en:
      "Anewsta Plus Size Women's Elegant Floral Embroidered Lantern Sleeve Mesh Dress,Peach Summer Tea Party Boho Style,Birthday Wedding Guest Outfits For Spring",
    price: 44.97,
    image:
      "https://img.ltwebstatic.com/images3_pi/2025/01/13/50/1736778008ab03ca37fa59ff2cd9228dc12ead4e45_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7livi8cpa?ismg_ol=9BA8SadWGHE_01_KOC-C",
  },
  {
    id: 4,
    name_ar: "فستان سهرة أسود بقصة حورية البحر وأكمام مجمعة مزينة بالخرز",
    name_en:
      "Aureia Elegant Formal Luxurious Beaded Diamond Pattern Sheer Patchwork Elastic Knit Mesh Ruched Sleeve Mermaid Skirt Wedding Evening Black Fall Christmas",
    price: 44.14,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/08/10/30/17863576446c1eed6df2fb30acce0a5de1fdd89b03_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7x370zxgn?ismg_ol=G6eh7BFrwLU_01_KOC-C",
  },
  {
    id: 5,
    name_ar: "فستان ميدي ساتان وردي مغبر مزين بالخرز وأكمام قصيرة",
    name_en:
      "Anewsta Elegant Romantic Floral Beaded Satin Double-Layer Cap Sleeve Midi Dress For Women, Spring/Summer Wedding Party Dinner Dusty Pink",
    price: 43.29,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/05/28/f2/17799509062f410358ea15ca74bf90f8e32853202e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af85oyvojn7?ismg_ol=JBoDfqyItmh_01_KOC-C",
  },
  {
    id: 6,
    name_ar: "فستان بني مخملي بقصة حورية البحر وخصر محدد",
    name_en:
      "Anewsta Women's Elegant Cinched Waist Brown Flocked Burnout Mermaid Dress For Fall, Winter, Spring, New Year, Party, Wedding, Chic",
    price: 42.91,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/09/14/b8/17893570456b0c9567a4c7ebafe716e21af59bf55c_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af89ww9crpf?ismg_ol=HcPqHjxNorJ_01_KOC-C",
  },
  {
    id: 7,
    name_ar: "فستان زفاف عاجي مكشوف الكتفين بتطريز يدوي",
    name_en:
      "Ivory Elegant Off-Shoulder Hand-Beaded Applique Ball Gown Wedding Dress, Bridal Gown Perfect For Wedding Party (Petticoat Not Included)",
    price: 153.81,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/28/2c/179057224445a400ce9308d0b2180bfdaad7601add_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2fm6noobo?ismg_ol=Hgfv9CJnBfN_01_KOC-C",
  },
  {
    id: 8,
    name_ar: "فستان زفاف HEARBOBO بياقة عالية ودانتيل متباين وظهر مفتوح",
    name_en:
      "HEARBOBO Luxury Bridal Gown With Stand Collar Long Sleeves, Exquisite Contrast Lace Bodice And Classic Open Back Design, Creating An Elegant And Unforgettable Celebration Moment",
    price: 150.14,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/07/57/1794032133353824e2d1627a4bcad349d23cd22320_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2jadps75s?ismg_ol=EaEH6xw0nlA_01_KOC-C",
  },
  {
    id: 9,
    name_ar: "فستان سهرة AMILUCK بحورية البحر وياقة عميقة وكم كاب مزين",
    name_en:
      "AMILUCK Women's Elegant Luxury Sequin & Pearl Deep V-Neck Design One-Piece Mesh Sequin Decorated Cape Sleeve Fitted Long Mermaid Evening Gown, Suitable For Formal Dinner Party Wedding Events",
    price: 148.09,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/08/17/d8/1786931664536aee7fbab7eac34ace277ecc416c08_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2lt54yq1t?ismg_ol=AyQdmcgcczP_01_KOC-C",
  },
  {
    id: 10,
    name_ar: "فستان زفاف عاجي بتنورة واسعة وتطريز دانتيل وخرز",
    name_en:
      "Elegant Ivory Ball Gown Wedding Dress With O- Neck, Lace Appliques, Beaded Details, Sparkling Effect Perfect For The Brides (Petticoat Not Included)",
    price: 144.59,
    image:
      "https://img.ltwebstatic.com/v4/p/spmp/2026/10/18/cf/1792320300c82c050127d7101b890e0ba3eb959de2_thumbnail_405x552.png",
    url: "https://onelink.shein.com/63/6af2msnpfv36?ismg_ol=0JcwnE1ex2h_01_KOC-C",
  },
  {
    id: 11,
    name_ar: "فستان زفاف بتصميم كتف مكشوف وتطريز يدوي على التول",
    name_en:
      "Elegant Open Shoulder Handmade Beaded Applique Tulle Dress Wedding Dress (Slip Not Included), Bridal Gown Spring Fall",
    price: 138.8,
    image:
      "https://img.ltwebstatic.com/images3_spmp/2024/11/19/93/17319985663c0349680ec84b878ca532e6b8203a08_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2o7yiuuis?ismg_ol=GPTS9zDE9rG_01_KOC-C",
  },
  {
    id: 12,
    name_ar: "فستان سهرة IBTRLY وردي بتطريز خرز وذيل وزخارف زهرية",
    name_en:
      "IBTRLY New Luxury Elegant Pink Heavy Embellished Sequin Bead Embroidery Lace Contrast Mesh Train 3D Floral Decor Formal Evening Gown For Party, Wedding, Anniversary, Birthday, Red Carpet, Vacation, Holiday, Ceremony, Ball, New Year, Christmas",
    price: 131.09,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/27/21/17957808078a37fd8f76ae3d14a1532f18b364455f_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2s60qh8ow?ismg_ol=4ikzirO8yXj_01_KOC-C",
  },
  {
    id: 13,
    name_ar: "فستان زفاف أنيق بتطريز خرز وزخارف يدوية",
    name_en:
      "Elegant Wedding Dress, Handmade Beaded Applique, Beautiful Bridal Gown, Bride Dress Spring Fall",
    price: 127.7,
    image:
      "https://img.ltwebstatic.com/images3_pi/2024/08/09/e4/172319402440a987e7cdd127951a1a4f0d7a5323bb_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2tfefmckc?ismg_ol=JeO3cP5mmgZ_01_KOC-C",
  },
  {
    id: 14,
    name_ar: "فستان زفاف طويل مطرز بالخرز والزخارف اليدوية",
    name_en:
      "Women's Elegant Floor-Length Applique Hand-Beaded Wedding Dress, All-Season Long Gown For Bride & Wedding Guests,(Petticoat Not Included )",
    price: 124.45,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/16/ac/17895430669f4baf7cf638a1d69c342084b8288036_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2whw6neop?ismg_ol=8szDK5y29kb_01_KOC-C",
  },
  {
    id: 15,
    name_ar: "فستان سهرة طويل من MOTF بأكمام طويلة وكتف مكشوف وقصة حورية البحر",
    name_en:
      "MOTF Soiréza ELEGANT WOMEN OFF SHOULDER LONG SLEEVES MERMAID HEM BEADED MAXI GOWN FOR WEDDINGS, GALAS, FORMAL EVENTS",
    price: 119.22,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/09/30/61/17907782963f6d2066dff8574473692d5b163a894e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af30065ux3a?ismg_ol=9GCrbwNnCC6_01_KOC-C",
  },
  {
    id: 16,
    name_ar:
      "فستان سهرة أخضر طويل بكتف واحد وعباءة تول وتطريزات زهرية ثلاثية الأبعاد",
    name_en:
      "IBTRLY Luxury Elegant Green Beaded Sequin Patchwork Tulle Cape Sleeve 3D Floral Decor One Shoulder Full Skirt Formal Evening Gown For Party Wedding Birthday Party Prom Holiday Ceremony Red Carpet Back To School Graduation Party",
    price: 80.15,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/05/29/41/17800257103948cc6cbc8e3168d55a6ee622d4dd04_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3el0e18p9?ismg_ol=FAF4PiT6XWN_01_KOC-C",
  },
  {
    id: 17,
    name_ar: "فستان سهرة طويل أبيض وذهبي على طراز القفطان ومزين بالخرز والترتر",
    name_en:
      "JINLICX Luxury White Gold Sequin Beaded Kaftan Long Evening Gown Suitable For Wedding Party",
    price: 69.79,
    image:
      "https://img.ltwebstatic.com/images3_ps1/2025/03/20/dc/17424406428031921c260be6f1207c51ef36bc2c7d.png",
    url: "https://onelink.shein.com/63/6af3lhma85l6?ismg_ol=LYMxmwfQK6R_01_KOC-C",
  },
  {
    id: 18,
    name_ar: "فستان سهرة أسود بمقاسات كبيرة من الشيفون والترتر بقصة ضيقة",
    name_en:
      "UNITHORSE [Random Print] Plus Size Women Round Neck Sequin Fitted Chiffon Evening Dress Wedding Party Black, Formal Gown Fall",
    price: 69.72,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/01/07/3d/1767784135f005f0aa73f1029b7b19fcb726088653_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3mf5snj1y?ismg_ol=AE8H2BA8wHd_01_KOC-C",
  },
  {
    id: 19,
    name_ar: "فستان سهرة أخضر بمقاسات كبيرة وكتفين مكشوفين وتطريز زهري ودانتيل",
    name_en:
      "Glamrae Plus Size Elegant Classy Formal Sage Green Cold Shoulder Hanging Sleeve 3D Floral Bead Sequin Lace Mermaid Evening Dress Wedding Party Fall",
    price: 68.44,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/07/01/e2/178288440119ad9d7df932f2251393ea2def93514f_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3ruhvaiod?ismg_ol=5ROL4lKn0rk_01_KOC-C",
  },
  {
    id: 20,
    name_ar:
      "فستان سهرة بقصة حورية البحر وأكتاف مكشوفة وأكمام تول مطرزة بالخرز والترتر",
    name_en:
      "Glamrae Elegant Luxury Beaded Sequin Bubble Bead Sexy Cold Shoulder Tulle Sleeve Ruched Mermaid Dress, Suitable For Wedding Events, Bachelorette Parties, Vacations, Balls, Evening Gowns (Heavy Craftsmanship Style)",
    price: 68.24,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/11/09/0e/1794209790a7507eee4dd4a9a800d3ba6f262d070e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3su0fbi8x?ismg_ol=H26r1I5JvgF_01_KOC-C",
  },
  {
    id: 21,
    name_ar: "فستان شتوي بيج بأكمام طويلة وخصر مكشكش ونقش زهري",
    name_en:
      "Anewsta Women's Winter Beige Elegant Romantic Ruffle Waist Hollow Lace Floral Print Long Sleeve Dress Date Night Party Wedding Guest Christmas New Year",
    price: 66.24,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/08/05/47/1754379037a738fcaa0b5fdb668d4348794469b630_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3xjp3085o?ismg_ol=9gKind0zJ3z_01_KOC-C",
  },
  {
    id: 22,
    name_ar: "فستان سهرة ساتان بقصة حورية البحر وتطريز لامع",
    name_en:
      "Aureia Elegant Luxurious Beaded Embroidered Sequin Patchwork Satin Sheer Sleeve Mermaid Dress Conservative Full Skirt Sheer Sleeve Mermaid Dress Ruched Suitable For Wedding Events Bachelorette Party Vacation Ball Evening Gala Dress (Heavy Workmanship Style)",
    price: 64.12,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026120117976/60d8d478ac85732e5599493d2f02bb599e6ec0218d46ccd8a6e11cb8e756d3d9_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af45npnochn?ismg_ol=F4L8FyNF3yg_01_KOC-C",
  },
  {
    id: 23,
    name_ar: "فستان سهرة أخضر نعناعي بكاب وتطريز عند الخصر",
    name_en:
      "VIPGIRL Elegant Mint Green Cape Evening Gown, Square Neckline Sequin Embroidered Waist Twist Ruched Long Dress, Open Back Tie Wedding Guest Bridesmaid Graduation Prom Party Dress",
    price: 64.1,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/15/6f/1789442345b2adfb33e4bfa78b283f1dbf2fce95f6_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af46r69xfyr?ismg_ol=7fEUJtSSvMI_01_KOC-C",
  },
  {
    id: 24,
    name_ar: "فستان حورية البحر مطرز مع جاكيت وأكمام مزينة بشرابات",
    name_en:
      "Glamrae Plus Size Elegant Luxurious Beaded Sequin Floral Embroidered Mesh Patchwork Mermaid Skirt With Jacket, Tassel Sleeves, Suitable For Wedding, Party, Bachelor Party, Vacation, Ball, Evening Gala Dress (Heavy Workmanship Style)",
    price: 62.69,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/08/05/e0/1785901456ef4b89e17645de1f290e6ab8f066751a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4c2k9url4?ismg_ol=8cnWtaCaIgz_01_KOC-C",
  },
  {
    id: 25,
    name_ar: "فستان سهرة أسود بمقاس كبير، ساتان مطرز بأكمام طويلة",
    name_en:
      "Serin Plus Size Elegant Black Fall Formal Party Evening Dress Sequin Embroidered Satin Long Sleeve Mermaid Hem Wedding Gown Christmas New Year",
    price: 56.72,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/12/23/5a/17664743611783fa330138961feefa0b9869573bd5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4tpw7mvjn?ismg_ol=6Fz1EY4DL4p_01_KOC-C",
  },
  {
    id: 26,
    name_ar: "فستان سهرة بنفسجي فاتح بتطريز دانتيل وقصة حورية البحر",
    name_en:
      "GIFORU Women's Elegant Light Purple Long Sleeve Heavy Lace Embroidery Mermaid Evening Gown 2026 New Heart Neckline Backless Lace-Up Fitted Dress | High-End Embroidery Mesh Rhinestone Beaded Evening Gown | Wedding Guest Ball Graduation Ceremony Red Carpet Party Elegant Elegant Dress",
    price: 56.57,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/04/73/1793784027d66d63d1b5ee5b56dab18b4f67303ebc_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4unfqtn5m?ismg_ol=KHQDWD7FsrG_01_KOC-C",
  },
  {
    id: 27,
    name_ar: "فستان زفاف بمقاس كبير، كتف مكشوف وتطريز شبكي وقصة إيه",
    name_en:
      "Glamrae Plus Size Elegant Luxurious Cold Shoulder Exquisite Embroidered Mesh Patchwork Waist Applique A-Line Bridal Wedding Dress, Valentine's Day",
    price: 55.51,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/07/16/50/175264429070ba8398b1a8d18e6a25306ad938a748_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4wamo7ae8?ismg_ol=4JDHhuxtS8E_01_KOC-C",
  },
  {
    id: 28,
    name_ar: "فستان زفاف طويل بلون أبيض كريمي، دانتيل وترتر وذيل",
    name_en:
      "Aureia Elegant Romantic Vintage Glamorous 3D Cream White Lace Sequin Embroidered Long Sleeve Patchwork Mermaid Tail Oversized Bow Hem With Train Formal Women's Wedding Gown Evening Dress",
    price: 54.64,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026112521692/e1341ac6976a21f84f233dd6835786f8198b5f918ba635dce950539f25532347_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af53qyviqzm?ismg_ol=GJvZLSsItwG_01_KOC-C",
  },
  {
    id: 29,
    name_ar: "فستان حفلات شامبانيا بلا حمالات، مطرز بالترتر ومزين بالشراريب",
    name_en:
      "Glamrae Elegant Romantic Fashionable Graceful Champagne Sequin Embroidered Fabric Strapless Tassel Decor Bustier Extra Large Skirt Elegant Party Dress Wedding Guest Dress Bachelorette Party Dress Formal Evening Gown (Free Scarf)",
    price: 54.02,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/10/22/98/1792656414e3fccee901600d8933e25ea4476cc160_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af59i54k8jt?ismg_ol=Li3CEWwSR2P_01_KOC-C",
  },
  {
    id: 30,
    name_ar: "فستان رسمي بمقاس كبير، بني مطرز بالخرز والترتر وأكمام شفافة",
    name_en:
      "Aureia Plus Size Elegant Brown Beaded Sequin Embroidered Patchwork Elastic Knit Long Sleeve Sheer Ruched Decor Wedding Formal Dinner New Year Fall",
    price: 53.63,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/07/30/58/1785402698a0f4116d3f10abb490719130735ced5c_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5azexo074?ismg_ol=Cly0yXnLv7I_01_KOC-C",
  },
  {
    id: 31,
    name_ar: "فستان أحمر بأكمام طويلة، تطريز زهور وخصر محدد وحافة مكشكشة",
    name_en:
      "Anewsta Women's Elegant Elegant Round Neck Hollow Embroidery Water-Soluble Floral Waist-Cinching Flared Hem Ruffle Long Sleeve Dress, Elegant, Formal, Party, Chic, Work, Graduation, Wedding, Redress",
    price: 50.28,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/09/18/ea/1789716278776632d6804e0f8d7cf42613bb91ffc7_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5bwyhaxax?ismg_ol=DwNpQvQFj7f_01_KOC-C",
  },
  {
    id: 32,
    name_ar: "فستان أزرق فاتح بأكمام طويلة، دانتيل وخصر محدد وحافة مزمومة",
    name_en:
      "Anewsta Women's Elegant Light Blue Summer Wedding Guest Dress,Ruched Hem Waist Cinched Layered Lace Long Sleeve Formal Party Wedding Graduation Chic Stylish",
    price: 53.36,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/03/18/a0/1773801073034f1088130a816ac849a4a67db68529_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5de8amf66?ismg_ol=Icf8cmk47SR_01_KOC-C",
  },
  {
    id: 33,
    name_ar: "فستان سهرة بياقة عالية وأكمام طويلة، بتفاصيل لؤلؤية وحافة واسعة",
    name_en:
      "Coutiva Elegant High Neck Long Sleeve Pearl Design Patchwork Oversized Hem Formal Evening Gown, Suitable For Wedding Guest Dress, Graduation Ceremony, Mother Of The Bride Wedding Dress, Mother's Day, Party Dress",
    price: 52.03,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/10/08/c9/179144294793fe658cf796d9e0202b26b4ce398655_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5po78sfaj?ismg_ol=G3vh0hsslOV_01_KOC-C",
  },
  {
    id: 34,
    name_ar: "فستان سهرة بني مزين بالترتر، بكسرات يدوية وحافة ذيل السمكة",
    name_en:
      "Aureia Elegant, Fashionable Brown Sequin Fabric, Handmade Ruched, Fishtail Hem, Party Prom Dress, Wedding Guest Formal Evening Gown New Year Christmas Fall",
    price: 51.6,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/02/02/22/17700234317c7c75de5417a152b41ca142d78803da_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5smqvxo97?ismg_ol=0R12di2nEI7_01_KOC-C",
  },
  {
    id: 35,
    name_ar: "فستان سهرة أزرق فاتح بمقاس كبير وياقة مربعة وأكمام قصيرة",
    name_en:
      "Glamrae Plus Size Elegant Classy Light Blue Square Neck Short Sleeve Sheer Rhinestone Pearl Embellished A-Line Evening Gown Wedding Guest New Year Fall",
    price: 51.5,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/06/04/53/178056019469104f23399dfe21e7cff87a36c2f1e3_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5u02nr1np?ismg_ol=FjULcJQx8hJ_01_KOC-C",
  },
  {
    id: 36,
    name_ar: "فستان رسمي وردي فاتح مطرز بالترتر وأكمام مكشوفة الكتفين",
    name_en:
      "Aureia Elegant Romantic Haute Glamor Blush Pink Sequin Embroidered Cold Shoulder Sheer Long Sleeve Fitted Mermaid Tail Formal Gown For Women Wedding Prom Fall",
    price: 50.56,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202609153794/c710e6540c95117e5a44f31bcdaf6a947d31ca4d25feac01ac2d90b1d47609c6_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5z9hn0gsr?ismg_ol=BrVFDnL2T3o_01_KOC-C",
  },
  {
    id: 37,
    name_ar: "فستان كحلي طويل بياقة قائمة وأكمام منفوخة وزهور بارزة",
    name_en:
      "Anewsta Navy Blue Autumn/Winter 3D Floral Mesh Stand Collar Puff Long Sleeve Cinched Waist Long Dress For Date, Wedding, Store Visit, Daily Wear, Party, Women",
    price: 50.38,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611090507/0d46cebed9ba7e87d02ef0b961d2e4781d59fb231892e5f29510c13dab924d34_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af61kcxqrtr?ismg_ol=HS7yJBcxbZ7_01_KOC-C",
  },
  {
    id: 38,
    name_ar: "فستان قميص وردي فاتح بياقة زهرية مزينة باللؤلؤ",
    name_en:
      "Anewsta Soft Pink,Summer,Elegant,Wedding Ninang Palace Style Pearl Decor Floral Collar Semi-Sheer Long Sleeve Shirt Dress For Festival,Graduation,Valentine's",
    price: 49.26,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/06/09/49/17809777127dc2034a699eec211de0391bf7216882_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6elyb1dzj?ismg_ol=BWQkafN0mQe_01_KOC-C",
  },
  // ---------- 👗 فساتين سهرة ومناسبات (56) ----------
  {
    id: 39,
    name_ar: "فستان ماكسي مزهر مطرز بحمالات رفيعة",
    name_en:
      "Anewsta Women's Elegant Vacation & Date Vintage Floral Embroidery Spaghetti Strap Fitted Maxi Dress, Spring/Summer",
    price: 46.83,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/05/06/22/17780400199ccec5558bd4c6ac97f078bd32c6fb55_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6vjmtwmrp?ismg_ol=Ao2qS7efHSU_01_KOC-C",
  },
  {
    id: 40,
    name_ar: "طقم رسمي أسود من سترة وبنطال مستقيم",
    name_en:
      "ATUI Studio Sharp Black Blazer Trouser Suit Set - Power Dressing From Office Corporate To After-Hours PowerSuit Outfit Party Season Fall Business Casual Elegant",
    price: 45.69,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611170546/fe625c1f715c5e9de2ad3f691207e347233652b40fc2aaa068244e35acb7908e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af76eaynne6?ismg_ol=EnON18Ytztc_01_KOC-C",
  },
  {
    id: 41,
    name_ar: "فستان طويل أنيق بشرّابات لموسم الخريف والشتاء",
    name_en:
      "Anewsta Women's New Autumn/Winter Long Tassel Elegant Dress, Commuter Daily Wear, Women's Clothing, Christmas Outfit, Women's Dress, Women's Autumn/Winter Dress",
    price: 45.53,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202609102167/7d4d70c8847c8819843d89a0601771045422154e57c6d318344d87bd544abbe9_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af79ulx8nxd?ismg_ol=F4hnVbjx3Un_01_KOC-C",
  },
  {
    id: 42,
    name_ar: "فستان كحلي بطبقات وتفاصيل زهرية ثلاثية الأبعاد",
    name_en:
      "Anewsta Autumn Party Vacation Mesh High-End 3D Floral Patchwork Multi-Layer Tassel Navy Blue Elegant Women's Dress, Suitable For Vacations, Parties, Banquets",
    price: 45.34,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610020968/26abd6722bf1ce94a44ae8d36cec40857fbb5c75ad6da0f0110e2b1861b95368_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7ekakpnoh?ismg_ol=Hx52gIcTnt3_01_KOC-C",
  },
  {
    id: 43,
    name_ar: "فستان فضي رمادي متوسط الطول بأكمام دانتيل واسعة",
    name_en:
      "Anewsta Spring/Autumn Silver Gray French Elegant Round Neck Cinched Waist Rejuvenating Lace Lantern Sleeve High Waist Midi Dress For Women",
    price: 45.34,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/02/24/67/1771931302427fdb0b67b9902d7ef1fb7defe75c52_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7fnr76ha9?ismg_ol=K3uYXK9NYit_01_KOC-C",
  },
  {
    id: 44,
    name_ar: "سترة شتوية مزينة باللؤلؤ وأحجار الراين",
    name_en:
      "Anewsta Women's Winter Premium Heavy Embellished Pearl & Rhinestone Cardigan Sweater, New Year Evening Dress, Christmas Outfit",
    price: 45.15,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/11/04/e5/1793764112b7f32666106c54b22c3bffc93d56f1f3_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7i4jl183c?ismg_ol=G7KjCw9yFUc_01_KOC-C",
  },
  {
    id: 45,
    name_ar: "فستان جاكار شبكي مطرز متوسط الطول",
    name_en:
      "Anewsta New Spring/Summer Women Urban Elegant Mesh Embroidered Jacquard Midi Dress, Suitable For Valentine's Day, Date Night, Vacation Outfits",
    price: 44.97,
    image:
      "https://img.ltwebstatic.com/images3_pi/2025/01/03/c8/1735874025cd9a74f7b1b68879c7afd40f9a23fbc5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7mie1bmn6?ismg_ol=0wPzeoD7YvQ_01_KOC-C",
  },
  {
    id: 46,
    name_ar: "فستان أبيض ضيق بكتفين مكشوفين وأكمام واسعة",
    name_en:
      "Anewsta 1pc Women's White Stretchy Bodycon Flare Sleeve Off-Shoulder Dress",
    price: 44.78,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202609092094/63b7caca2a2e140d5332bb2e8fe614f1e03ad9545c5430cb80f14d7a63707765_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7nlunkq5g?ismg_ol=BJUpwtCGfR5_01_KOC-C",
  },
  {
    id: 47,
    name_ar: "فستان طويل بياقة V وأكمام منفوشة وحواف مكشكشة",
    name_en:
      "Anewsta New Fashion Romantic Ruffle Trim Patchwork V-Neck Puff Long Sleeve Holiday Outfit Long Dress For Women Autumn/Winter",
    price: 44.78,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/07/25/f7/17849871027e291a772c31d20ff4f69589647627be_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7pyozv8ny?ismg_ol=5kwryqy1au7_01_KOC-C",
  },
  {
    id: 48,
    name_ar: "فستان طويل بنفسجي داكن بتطريز دانتيل وأكمام منسدلة",
    name_en:
      "Anewsta Women's New Fashion Elegant Hollow Embroidery Patchwork Multi-Layer Lace Stand Collar Flutter Sleeve Deep Purple Long Dress",
    price: 44.41,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/09/29/7b/1790673541d3b01bc1c8cfcebc27f2ad5a6f6a8505_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7twr7z6ua?ismg_ol=H8U0MOI39YJ_01_KOC-C",
  },
  {
    id: 49,
    name_ar: "فستان صيفي مزهر بياقة V وحمالات رفيعة وحافة دانتيل",
    name_en:
      "Anewsta Summer Floral Print Lace Trim V-Neck Spaghetti Strap Romantic Vacation Cake Flared Dress For Travel, Party, Gathering, Pastoral Elegant Women's Dress",
    price: 44.03,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610261306/2254fdfb25b367bb7538bb080f04d8141b32312b61c7f807ec8234b0db2eced1_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7zzrnr403?ismg_ol=GUn1M0zbBSj_01_KOC-C",
  },
  {
    id: 50,
    name_ar: "فستان ماكسي بيج مزهر بياقة مطوية وأكمام منتفخة وحزام",
    name_en:
      "Anewsta Beige,Summer,Elegant,Tea Party Floral Print Maxi Dress,French Button Down Balloon Sleeve Turndown Collar Belted Vacation Outfits For Women,Easter",
    price: 42.17,
    image:
      "https://img.ltwebstatic.com/images3_pi/2025/03/27/3e/1743066844b25423030364ce2fb6d22a2cbdf6e7a0_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8jm4q2r8a?ismg_ol=Iw07zDx6Oxq_01_KOC-C",
  },
  {
    id: 51,
    name_ar: "فستان طويل بياقة V ودانتيل وأكمام طويلة وقصة واسعة",
    name_en:
      "Anewsta Vintage V-Neck Lace Patchwork Waist Cinched Long Sleeve Flared Dress, Slimming Elegant High-End",
    price: 41.98,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/03/23/0f/1774278095a63cff360ede911079288c934c8f901b_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8l7cm2ii6?ismg_ol=8TUEjhcHGIM_01_KOC-C",
  },
  {
    id: 52,
    name_ar: "فستان صيفي طويل واسع بتنورة كبيرة وتفاصيل دانتيل وأكمام قصيرة",
    name_en:
      "Anewsta Elegant Women's Long Dress With Large Skirt, Lace Patchwork, Short Sleeve, Design-Driven Style, Elegant Elegant, Summer Dresses For Women",
    price: 39.15,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026092221609/67c7fd8ecff139a7761e5bcffafffaf8c8d6b1565dd15f1400a4f0d539a90445_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8u2zmsynk?ismg_ol=5GImDqlLR3y_01_KOC-C",
  },
  {
    id: 53,
    name_ar: "فستان SHEIN MOD قصير بأشرطة قابلة للربط وتنورة واسعة بطبقات",
    name_en:
      "SHEIN MOD Stunning Women Short Dress With Adjustable Tie Straps A Fitted Bodice And A Flared Tiered Skirt Designed For Romantic Dates And Evening Events",
    price: 38.12,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611048398/a4c7d90864f88914547d1c411a3bbdecfab31c6d774f893ec76268fb92772704_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afa2yxx46t6?ismg_ol=FfmnuqF7vXK_01_KOC-C",
  },
  {
    id: 54,
    name_ar: "طقم بلون بني قهوي من فستان بكسرات وسترة كارديغان",
    name_en:
      "Siren Gaze Women's Solid Color Pleated Dress And Long Sleeve Cardigan Casual Elegant 2 Pieces Set Dinner High Tea Party Coffee Brown Fall",
    price: 35.82,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/09/03/f7/1788441482405817e3a44e915100ac01846e2354c0_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afao8hwth7w?ismg_ol=4e2NOVNkmqM_01_KOC-C",
  },
  {
    id: 55,
    name_ar: "طقم أبيض للحمل من فستان مزين بزهور وتوب قصير بعقدة",
    name_en:
      "SHEIN Pregnant Women's Elegant Sexy Solid Color 3D Floral Decor Camisole Dress Front Knot Cropped Top 2 Pieces Set Summer Photoshoot Baby Shower White",
    price: 35.72,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/04/27/a1/17772772276dfb340cbcc395218a823d75226c8561_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afap61gge9l?ismg_ol=KzBHL3X4noU_01_KOC-C",
  },
  {
    id: 56,
    name_ar: "طقم خريفي من فستان بلا أكمام وسترة كارديغان محاكة",
    name_en:
      "DAZY 2pcs Women's Elegant Sleeveless Dress And Cardigan Sweater Set, Autumn 50+ sold",
    price: 34.65,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/09/29/c9/17591111188e74650801f8ff8b639be1a8152cb5c5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afaybjmhaaq?ismg_ol=KEG7Yy0pcBk_01_KOC-C",
  },
  {
    id: 57,
    name_ar: "طقم رمادي من سترة بأزرار وفستان بلا أكمام مطوي من Elenzga",
    name_en:
      "Elenzga 2pcs Elegant Set: Gray Front Button Long Sleeve Sweater And Round Neck Pleated Sleeveless Dress",
    price: 30.65,
    image:
      "https://img.ltwebstatic.com/images3_pi/2024/11/04/d3/173069192596c74fb41400b4587c6cfb3d54b5a7c7_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afbmxghu71o?ismg_ol=0TniDWDtOCs_01_KOC-C",
  },
  {
    id: 58,
    name_ar: "فستان سهرة حورية البحر مخملي بلا أكتاف ومطرز بالخرز",
    name_en:
      "Elegant Strapless Velvet Beaded Trim Mermaid Long Dress, Heart-Shaped Neckline Slim Fit, Suitable For Photography, Beach Vacation, Resort, Evening Party And Formal Occasions",
    price: 157.87,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/04/19/179375944953a1346b8ee004cbf54f9e8865b4528c_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2e4wt71g9?ismg_ol=KCqA4e1JJrV_01_KOC-C",
  },
  {
    id: 59,
    name_ar: "فستان سهرة أخضر طويل بياقة عميقة وأكمام واسعة",
    name_en:
      "Elegant Green Mesh Long Ball Gown, Deep V-Neck, Bishop Sleeves, Applique Decor, Rhinestone Details, Suitable For Formal Evening Events",
    price: 151.86,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/20/a8/1792483350196b4074bb13dbdc295a983e7bf0bf3c_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2grmb1tsj?ismg_ol=9kAvA8F0Uy5_01_KOC-C",
  },
  {
    id: 60,
    name_ar: "فستان سهرة حورية البحر لامع بلا أكتاف وذيل مطرز",
    name_en:
      "Elegant Strapless Sequin Mermaid Evening Gown, Heart Neckline, Shawl Sleeves, Beaded Train, Slim Fit, For Photography",
    price: 150.23,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/18/be/178969596564c8328a1585560ce58fce4a12369ed0_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2i8w4n5mi?ismg_ol=0GDsjRF5uKl_01_KOC-C",
  },
  {
    id: 61,
    name_ar: "طقم Glamrae من فستان حورية البحر ووشاح مطرز",
    name_en:
      "Glamrae Elegant Luxurious Beaded Diamond Sequin Embroidered Lace 2 Pieces Set Shawl & Strapless Mermaid Dress,",
    price: 132.27,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026102617083/c5dd402ef68b2b21e7330855110bc59112d1e1f1fe465b430262ef3ba32dfcea_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2qkstrhwp?ismg_ol=AbX1cGkScOM_01_KOC-C",
  },
  {
    id: 62,
    name_ar: "فستان سهرة لامع بلا أكتاف مع كاب شفاف وذيل",
    name_en:
      "Elegant Strapless Sequin Beaded Sheer Cape Train Dress, Suitable For Photos, Beach Vacation",
    price: 126.73,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/06/d9/17939326666fea314a566ddd508c5ad014cabf6e4f_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2uynb81fy?ismg_ol=1FnXx4Ph5H2_01_KOC-C",
  },
  {
    id: 63,
    name_ar: "فستان سهرة نسائي بياقة قائمة وتفاصيل شبكية مرقعة",
    name_en:
      "Faeriesty Women's Mesh Patchwork Stand Collar Fashion Evening Gown",
    price: 120.18,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/04/a0/1793759786b0d6e918e5505ab3d0f6cc403918c669_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2ykvcxhqb?ismg_ol=6l6v9tKsjPX_01_KOC-C",
  },
  {
    id: 64,
    name_ar: "فستان سهرة بنفسجي طويل من MOTF بنقوش زهرية وتطريز خرزي",
    name_en:
      "MOTF Soiréza ELEGANT PURPLE FLORAL BEADED MAXI DRESS WOMEN LONG SLEEVE ROUND NECK SLIM FIT EVENING PARTY GOWN",
    price: 113.71,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611110735/1b6128c5f1dc68a171462e9aaa40a59cb1261e80f51e7cecc8b8fc353c551c67_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af313mru6mr?ismg_ol=9MIqDa4MgfM_01_KOC-C",
  },
  {
    id: 65,
    name_ar: "فستان سهرة طويل مزين بالترتر بأكمام واسعة وقصة حورية البحر",
    name_en:
      "Luxury Women's Formal Sequin Maxi Dress, Mermaid Silhouette, Round Neck Long Bishop Sleeves, Suitable For Evening Events",
    price: 103.24,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/08/db/1788835115178a94ccd06b3128a8b523262814accf_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af32ouodlw1?ismg_ol=1aoTy5wQvd1_01_KOC-C",
  },
  {
    id: 66,
    name_ar: "فستان سهرة بترتر وياقة مربعة وأكمام طويلة وحزام للخصر",
    name_en:
      "UNITHORSE [Random Cropped]Square Neck Long Sleeve Waist-Cinching Sequin Evening Dress",
    price: 93.38,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/13/46/1789296242c037bd3e942af8650872203b31c5a4be_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3636kn0w4?ismg_ol=IKT7yylE8AM_01_KOC-C",
  },
  {
    id: 67,
    name_ar: "فستان سهرة بترتر وياقة قائمة وربطة عنق وأكمام فانوس",
    name_en:
      "UNITHORSE [Random Cut] Women's Elegant Stand Collar Bow Tie Tie-Up Pleated Design Lantern Sleeve Sequin Patchwork Formal Evening Gown Dress",
    price: 78.25,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/20/8d/1789894737c69b34295bec45dfe20855fca393739d_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3ga6c1dsc?ismg_ol=AyKUr2UzjOO_01_KOC-C",
  },
  {
    id: 68,
    name_ar: "فستان شيفون أسود بمقاسات كبيرة وياقة V وأكمام منفوخة وتطريز",
    name_en:
      "UNITHORSE Plus Size V-Neck Long Puff Sleeve Black Chiffon Embroidered Dress",
    price: 74.53,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2025/05/25/15/1748165548293ec66beafb5a93b6aa34173a06dcc1_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3i3ad10zh?ismg_ol=J2wDdOVT5ds_01_KOC-C",
  },
  {
    id: 69,
    name_ar: "فستان سهرة خمري بمقاسات كبيرة مزين بالترتر والخرز والشراشيب",
    name_en:
      "Anewsta Women's Plus Size Fall Burgundy Elegant Dress, Outfit Party, Sequin Beaded Fashion Tassel, Gathering Evening, Long Christmas New Year",
    price: 72.02,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610269020/e4b8574af415d8f2af0d2462802f6e9aba0a14caaf386aad487ccc71d9e23886_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3joi8kmt2?ismg_ol=AeECwG4vlyq_01_KOC-C",
  },
  {
    id: 70,
    name_ar: "فستان سهرة أسود من الشيفون بياقة مستديرة ونقش أوراق وتطريز خرزي",
    name_en:
      "SUPGIR Round Neck Leaf Pattern Heavy Beaded Embellished Elegant Chiffon Formal Evening Gown Black",
    price: 63.7,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/07/14/17/17840292336c7f05b7ad5a312cabdcd4045e3cd169_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3prip0fnn?ismg_ol=IIoSV248S2r_01_KOC-C",
  },
  {
    id: 71,
    name_ar:
      "فستان سهرة فضي مزين بالترتر واللؤلؤ بقصة حورية البحر وأكمام شبكية",
    name_en:
      "Glamrae Women's Silver Sequin Fall Elegant Classy Sexy Formal Party Evening Dinner Diamond Pearl Mesh Patchwork Knit Mermaid Dress New Year Christmas",
    price: 66.85,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/02/10/c2/1770730141632163750da434817a2189f25e7795ce_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3w2f8116g?ismg_ol=5KmUniQpSTb_01_KOC-C",
  },
  {
    id: 72,
    name_ar: "فستان طويل نسائي بتفاصيل دانتيل وأكمام طويلة",
    name_en:
      "Anewsta Women's Elegant Lace Patchwork Maxi Dress, French Vintage Style, Suitable For Spring, Festival, Holiday",
    price: 64.18,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/05/06/6c/1746514873e1fdeafcecf7b07eec8254882cb69a90_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af44k90xouo?ismg_ol=0Ug90Vr8lgm_01_KOC-C",
  },
  {
    id: 73,
    name_ar: "فستان كوكتيل أبيض جاكار بمقاس كبير وتفاصيل خرزية",
    name_en:
      "MOTF Soiréza WOMEN'S PLUS SIZE WHITE JACQUARD BEADED TRIM SLEEVELESS COCKTAIL DRESS",
    price: 63.33,
    image:
      "https://img.ltwebstatic.com/images3_ps1/2025/03/20/dc/17424406428031921c260be6f1207c51ef36bc2c7d.png",
    url: "https://onelink.shein.com/63/6af47krqm9n0?ismg_ol=D2tqK6ICOvq_01_KOC-C",
  },
  {
    id: 74,
    name_ar: "فستان بني داكن بمقاس كبير، مطرز ومرصع بالترتر",
    name_en:
      "Glamrae Plus Size Elegant Classy Dark Brown Beaded Sequin Embroidered Lace Pearl Diamond Dress Tassel Patchwork Mesh Mermaid Skirt Christmas Dinner Fall",
    price: 63.16,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026101416104/6fdabb662512fc6ab3dea067373a246cebf42cd78e5d2c5c02ba70a8a1a70071_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af499xp3ytw?ismg_ol=L4v5sy8Jm9a_01_KOC-C",
  },
  {
    id: 75,
    name_ar: "فستان سهرة شيفون مطوي بقصة حورية البحر وتطريز خرزي",
    name_en:
      "Glamrae Elegant Filipiniana Luxury 3D Beaded Bandeau Slimming Pleated Front Chiffon Mermaid Hem Dress, Women's Evening Gown New Year Christmas Fall",
    price: 62.73,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/08/05/b4/1785916111fbf217a09e662392fb65d55d7964a42c_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4an9gpm4m?ismg_ol=2ce2nmNMpmL_01_KOC-C",
  },
  {
    id: 76,
    name_ar: "فستان زفاف أبيض دانتيل بتول بطبقتين وقصة حورية البحر",
    name_en:
      "Glamrae Elegant Formal Luxurious Embroidered Lace Applique Sheer Long Sleeve Strapless Corset Boning Double Layered Tulle Mermaid Tail Skirt White Fall",
    price: 61.31,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026101020550/86e26046ab671431e9a39040c081a9c3d0b476b22a6348a265458d1c806d92bd_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4j729k6ss?ismg_ol=3UnhCyj3dcg_01_KOC-C",
  },
  {
    id: 77,
    name_ar: "فستان نسائي طويل بأكمام طويلة وشرّابات وأحجار لامعة",
    name_en:
      "Elegant Women's Long Sleeve Tassel Rhinestone Hem Bandage Dress For New Year And Valentine's Day",
    price: 59.42,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/22/51/1792658994d72e1ccf8d560df05285020a6a75f589_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4mfh3nkvs?ismg_ol=3i7jlVOvnBJ_01_KOC-C",
  },
  {
    id: 78,
    name_ar: "فستان نسائي بياقة V ودانتيل زهري وأكمام واسعة",
    name_en:
      "Anewsta Elegant Vintage Style Feature Floral Lace V-Neck Semi-Sheer Flare Sleeve Woman Dress, Festival Vacation Outfit,Boho Beach For Women Dresses",
    price: 56.91,
    image:
      "https://img.ltwebstatic.com/images3_pi/2025/02/17/68/173973700718cc79a033816d164b6f8b94f9e53043_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4sihj5o60?ismg_ol=4dkR3xjhAXT_01_KOC-C",
  },
  {
    id: 79,
    name_ar: "رداء نسائي ساتان بياقة قائمة وأكمام واسعة وشق عالٍ",
    name_en:
      "UNITHORSE Plus Women's Stand Collar Flowy Sleeve Satin High Slit Morning Robe Dress Fall",
    price: 60.79,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2025/12/24/34/1766575496bb4a4bba50c1784298d20c6588b04e46_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af500ss2qt3?ismg_ol=7R50ZhPeLGs_01_KOC-C",
  },
  {
    id: 80,
    name_ar: "فستان سهرة طويل بلا أكمام، بياقة رسن وشراريب وترتر",
    name_en:
      "Charming Halter Neck Tassel Long Dress, Waist Embellished With Sequin Decor, Romantic Sleeveless Chiffon Formal Evening Gown, Suitable For Ball",
    price: 54.92,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/20/7e/1792477257bd09771c4c10a386ff95bcf861037960_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af529p1ozrr?ismg_ol=EoI2tNbcVq6_01_KOC-C",
  },
  {
    id: 81,
    name_ar: "فستان سهرة طويل أسود وذهبي مزين بالترتر وياقة دائرية",
    name_en:
      "Romagic Round Neck Black & Gold Sequin Elegant Long Evening Gown For Ball",
    price: 53.99,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/02/e6/17883287528e0eeae282513eebf760e4c7ee575530_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af58cpg9dh4?ismg_ol=1ZsOA7JmQyW_01_KOC-C",
  },
  {
    id: 82,
    name_ar: "شريط زينة من ريش النعام الصناعي، بطول مترين",
    name_en:
      "2m/Pc Faux Ostrich Feather Trim, Clothing Decoration Accessories, For Costumes, Evening Dresses, Dance Outfits, Party Wear, Extra Dense Faux Feather",
    price: 53.14,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2025/04/25/71/1745548500772fbfc70994b6abaf65e08b65ab75c1_square_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5evi5dw3m?ismg_ol=HHb9gPqpwnU_01_KOC-C",
  },
  {
    id: 83,
    name_ar: "فستان أنيق بأكمام منفوخة، دانتيل وتطريز زهور مفرغ",
    name_en:
      "Anewsta Women's Spring/Summer Elegant & Sophisticated Luxury Exquisite Heavy-Duty Water-Soluble Lace Hollow Floral Embroidery Puff Cake Dress, Elegant Slim Fit High-End Dress For Go Out, Elegant, Formal, Party, Fashion, Formal Wear, Work, Graduate",
    price: 52.99,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/07/10/55/1783681798d13975f0230db35fd350a99a5b705cb8_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5gql7fha7?ismg_ol=4WuC6XUUWQe_01_KOC-C",
  },
  {
    id: 84,
    name_ar: "فستان بمقاس كبير، قصة إيه وأكمام طويلة وطبعة زهور صغيرة",
    name_en:
      "Anewsta Plus Size Elegant Romantic 3D Ditsy Floral A-Line Long Sleeve Dress For Women, Spring/Summer Fall",
    price: 52.62,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/05/14/8f/1747234551969e3ce9475200f44942a94e9dc84d58_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5jh8r2810?ismg_ol=4ePPPPGr4RH_01_KOC-C",
  },
  {
    id: 85,
    name_ar: "فستان نسائي أنيق بقصة محددة، دانتيل وتفصيل رقع وفيونكة",
    name_en:
      "Anewsta Elegant Lady's Lace-Embroidered Patchwork Slim-Fit Commuter Dress With Romantic Bow",
    price: 52.62,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/02/09/9e/1770627471447ea664997cc2de24f3961baeb9974a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5kau7jbjh?ismg_ol=8Ege204mLWU_01_KOC-C",
  },
  {
    id: 86,
    name_ar:
      "فستان نسائي كحلي بمقاس كبير، أكمام طويلة وخصر من الدانتيل والترتر",
    name_en:
      "Anewsta Women's Fashion Spring/Autumn New 2 In 1 Sequin Lace Waistband Slimming Long Sleeve Navy Blue Plus Size Dress",
    price: 52.24,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026101622121/c4591949d746b99f16ce54624c091cacb427e949acabb28c518834fa20aa24d7_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5lo5ympgg?ismg_ol=4Z4rxsQ2FRQ_01_KOC-C",
  },
  {
    id: 87,
    name_ar: "فستان نسائي بمقاس كبير، طبعة زهور وأكمام فانوس",
    name_en:
      "Anewsta Elegant, Vacation, Date Night, Floral Pattern Women's Plus Size Floral Print Lantern Sleeve Elegant Dress",
    price: 52.78,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026103011805/10b255cafb87b66995a8f41f69c1a8dd66d99b247480f05eb1b977375af82ba3_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5qtmvo0n7?ismg_ol=EKR8ULX4W4Z_01_KOC-C",
  },
  {
    id: 88,
    name_ar: "فستان سهرة مطرز بالخرز والترتر بقصة حورية البحر",
    name_en:
      "Glamrae Plus Size Elegant Glamorous Beaded Embroidery Computer Sequins Craft Sleeveless Fitted Mermaid Hem Evening Gown Party Dinner New Year Christmas Fall",
    price: 50.75,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/07/08/69/178350661460fa2773ebc153d74e35733cb5f0d09a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5xy4vuzwq?ismg_ol=B4jRYPOEx5v_01_KOC-C",
  },
  {
    id: 89,
    name_ar: "فستان بني طويل بأكمام دانتيل واسعة وربطة فيونكة",
    name_en:
      "Anewsta Essential Women's Spring/Summer New Long Sleeve Lace Flared A-Line Vacation Dress With Bow, Elegant & Refined, Brown, Burgundy, Angola Red",
    price: 50.56,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202608201688/cad4810bdb6bba6c6d1960669d6782f9b737af8db379c18c7987cb1c0e724a49_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af60gwbz8fw?ismg_ol=ByqYzhsexOw_01_KOC-C",
  },
  {
    id: 90,
    name_ar: "فستان وردي طويل بأكمام طويلة وكشكشة ودانتيل",
    name_en:
      "Anewsta Women's New Pink Long Sleeve Elegant Ruffle Lace Dress, Suitable For Vacation, Outing, Party, Date, Daily Wear, Long Dress For Women",
    price: 50.0,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026081014984/db2dce4b43dee827bc95f454b85e7941f4423a9c7a531d714667318d652e3213_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af65aj1oc24?ismg_ol=HPyxxxr8HsA_01_KOC-C",
  },
  {
    id: 91,
    name_ar: "فستان صيفي بياقة دائرية وأكمام قصيرة وحزام فيونكة",
    name_en:
      "Anewsta Summer Vacation Water-Soluble Lace Romantic Light Dress, Round Neck Short Sleeve Romantic Bow Tie Waist Vacation Party Elegant Dress For Women",
    price: 49.26,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/03/12/6e/1773280662b94098b9205cfe8388b0c4a4c3a47195_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6flguunh6?ismg_ol=06Ie0yhI5j2_01_KOC-C",
  },
  {
    id: 92,
    name_ar: "فستان ميدي كحلي بمقاس كبير وتفاصيل دانتيل زهرية",
    name_en:
      "Anewsta Valentine Plus Size Women's Elegant Lace Patchwork Dress, Graceful Floral Lace Trim Short Sleeve Midi Dress, Navy Blue",
    price: 49.26,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/12/18/23/1766021200b8f1bc84a3a719502bfc1bc1820c299d_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6gkzevn0h?ismg_ol=7XwzqnU4jYn_01_KOC-C",
  },
  {
    id: 93,
    name_ar: "فستان احتفالي بياقة قميص وتفاصيل دانتيل وتنورة واسعة",
    name_en:
      "Anewsta 2026 New Autumn Holiday Elegant Women's Party Dress With Shirt Collar, Lace Trim, Water-Soluble Lace, Cinched Waist And A-Line Skirt For Holiday Gatherings",
    price: 49.07,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026111315188/985bc64d33a011c8f0273ebe8289d9db6ecfbdc9116be1008cd5ae9d9403a560_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6hud4gwf6?ismg_ol=9GCxhDsISVl_01_KOC-C",
  },
  {
    id: 94,
    name_ar: "فستان شيفون وردي بأكمام طويلة وترتر وثنيات أنيقة",
    name_en:
      "Anewsta Elegant Spring/Summer Long Sleeve Pink Chiffon Dress With Sequin Embroidery And Graceful Pleats For Women",
    price: 48.88,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/04/16/bc/1776332647eb60ac931538c606f2107821f6cd9d6e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6kwuuzp5b?ismg_ol=KSpIhVhZUMH_01_KOC-C",
  },
  // ---------- 🌸 الأزياء المحتشمة (1) ----------
  {
    id: 95,
    name_ar: "طقم نسائي رمادي داكن منسوج، بتصميم عباءة فضفاضة",
    name_en:
      "Anewsta Essential Elegant Casual Dark Grey Woven Wool Loose Cape Shawl Design Set For Women, Suitable For Holiday Business Office Banquets In Fall/",
    price: 54.11,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026092926981/6edb4ce890b015e301c172e01cdad2f2ef647c2055d740cdd22ac57f5b4d6e96_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af57b7v4bw6?ismg_ol=CDpmJ3uLAYT_01_KOC-C",
  },
  // ---------- 🧥 المعاطف والجاكيتات (44) ----------
  {
    id: 96,
    name_ar: "معطف شتوي أسود مبطن بقبعة ومقاس كبير",
    name_en:
      "SHEIN CURVE+ Plus Size Women's Black Winter Casual Hiking Long Quilted Down Jacket, Thick Velvet Hooded Down Coat, Autumn/Winter Long Outerwear 8XL Black Jacket",
    price: 46.01,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026092314134/122652c21d1a9a233a88d7feb29773239597187380f58bc2c42d9f74bc38a833_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af707cghapu?ismg_ol=JI9WZFem63t_01_KOC-C",
  },
  {
    id: 97,
    name_ar: "معطف شتوي طويل بقبعة وإغلاق بسحاب",
    name_en:
      "MISSGUIDED Oversized Longline Teddy Fleece Coat With Hood Zip Front Chest Pocket Ribbed Cuffs Winter Outerwear",
    price: 45.9,
    image:
      "https://img.ltwebstatic.com/v4/j/sxfs/2026/10/26/42/1793013698c502ae3bc3775e73af8e1a663df8bbd5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af73pmg4yl5?ismg_ol=F6bX40fR5mN_01_KOC-C",
  },
  {
    id: 98,
    name_ar: "معطف مبطن أسود بقبعة ورباط عند الخصر",
    name_en:
      "Editum Women's Plush Patchwork Waist Tie Casual Elegant Versatile Winter Hooded Padded Coat Everyday Travel Black Going Out Club",
    price: 45.85,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026120211414/cbc555edf32d1281a53148f55ce9441d36855ca890ea1d5c96808bc60cc41058_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af754x92dyf?ismg_ol=BShjSbUHNGg_01_KOC-C",
  },
  {
    id: 99,
    name_ar: "معطف شتوي مبطن بلون عاجي",
    name_en:
      "SHEIN EZwear Christmas New Winter Women Winter Coats Padded Coat Off-White Women Coat Y2k Casual Coat Women Winter Club Everyday",
    price: 45.4,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/09/29/ab/1759100326423c261b99783600c768b21b94e37a93_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7bhstolkc?ismg_ol=13VnJNUrSA6_01_KOC-C",
  },
  {
    id: 100,
    name_ar: "معطف شتوي مبطن بقبعة وألوان متباينة",
    name_en:
      "Elamini Women's Elegant Streetwear Casual Hooded Patchwork Contrast Color Fuzzy Long Sleeve Padded Coat, Versatile For Winter Daily Wear Going Out Date Black",
    price: 45.36,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202609262065/ac56594f251f144ffed954957ced9d878687b8946b70f29152349c37c293fdaf_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7cn8hrqj0?ismg_ol=CsS2kWQWlnT_01_KOC-C",
  },
  {
    id: 101,
    name_ar: "معطف ترنش كلاسيكي صوفي بأزرار مزدوجة",
    name_en:
      "Seelio Autumn/Winter New Women's European And American Fashion Classic Double-Breasted Windbreaker Coat Woolen Overcoat Fall",
    price: 45.28,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2025/12/06/27/176502005642523af2f49901799ff0a83d23be2968_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7gx4wk0nc?ismg_ol=11nM0mq6KmW_01_KOC-C",
  },
  {
    id: 102,
    name_ar: "معطف شتوي بقبعة وجيوب كبيرة قابل للارتداء على الوجهين",
    name_en:
      "Anewsta Reversible Hooded Winter Coat With Large Pockets For Women",
    price: 45.15,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611060507/5c019981aea3fb303ef8f4aa2798647fa24da752921164b619b333089ed8306c_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7j615ga2w?ismg_ol=LphZ1Fh5Qtp_01_KOC-C",
  },
  {
    id: 103,
    name_ar: "معطف أسود طويل بمقاس كبير، مزدوج الأزرار ومحدد الخصر",
    name_en:
      "SHEIN Clasi Plus Size Women's Elegant Black Winter Overcoat,Formal Evening Double-Breasted Long Jacket,Quilted Lining Warm Cold-Proof Knotted Waist Office Coat",
    price: 44.51,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611023761/cd6184a115f88a528ef519282fe1edc6ed14c9b4aa7559713ed139d08581d707_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7sjfg5tg1?ismg_ol=FAKSn8b7HyB_01_KOC-C",
  },
  {
    id: 104,
    name_ar: "سترة قصيرة أنيقة من الفرو الصناعي",
    name_en:
      "Anewsta Luxury Faux Fur Short Jacket, Elegant Chic Formal Outerwear For Autumn, Fall, Winter, Christmas",
    price: 43.38,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/11/03/d9/179370169407b3f689bce2240991d61d9cddb877b6_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af84nha1xys?ismg_ol=LAj3bDWFuBU_01_KOC-C",
  },
  {
    id: 105,
    name_ar: "معطف ترنش أزرق بذياقة عريضة من الجلد الصناعي",
    name_en:
      "Anewsta Essential Women's Fall/Winter Cornflower Blue Elegant PU Leather Oversized Lapel Trench Coat, Work Outfits Office Wear, Business Professional Going Out Party",
    price: 42.91,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/09/14/d9/1789380629a05d93ee4c820d7879d1b0fa709170af_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af88ljhpqn2?ismg_ol=8F4phZ1dgas_01_KOC-C",
  },
  {
    id: 106,
    name_ar: "سترة شتوية بغطاء رأس وياقة بسحاب وأكمام طويلة من DAZY",
    name_en:
      "DAZY Women's Solid Color Long Sleeve Zipper Collar Casual Hooded Winter Jacket Women Coats",
    price: 42.82,
    image:
      "https://img.ltwebstatic.com/images3_pi/2023/09/26/d6/169569262334cb23a6f7365eb3cd1f1fb2e00277de_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8bc72a72v?ismg_ol=2Mb3WRxDgpd_01_KOC-C",
  },
  {
    id: 107,
    name_ar: "معطف ترنش منقط بحزام وقصة كلاسيكية",
    name_en:
      "Anewsta Autumn/Winter High-Quality Fashion Standard Size Women's Vintage Minimalist Polka Dot Design Belted Trench Coat Jacket, Fall, Winter, Going Out, Elegant, Formal, Party, Chic, New Year, Graduation",
    price: 43.98,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202608180842/90bb806897f014f9d6badc88d043568bf08095171c01db0c9af8edf7e16248ac_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8e2ulwxs6?ismg_ol=93CdWzoIw5t_01_KOC-C",
  },
  {
    id: 108,
    name_ar: "معطف شتوي أسود مبطن بمقاس كبير وياقة قائمة وغطاء رأس",
    name_en:
      "Maweii Plus Size Women Stand Collar Ruffle Trim Zip-Up Hooded Padded Coat, Winter Outings, Snowy Season, Commuting Holiday Formal Black Casual Elegant",
    price: 41.94,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/10/09/6d/1759975770ad9d311788d256672e821635407cbe89_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8mgqb7men?ismg_ol=H9pJpsHnUPV_01_KOC-C",
  },
  {
    id: 109,
    name_ar: "معطف أسود مزدوج الأزرار بياقة من الفرو",
    name_en:
      "Modelyn Borg Collar Double Breasted Black Overcoat In Fall/Winter",
    price: 41.85,
    image:
      "https://img.ltwebstatic.com/images3_pi/2022/10/28/16669223050f52e7e0b40914388cf71c45ed614b4a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8nk6xgpy7?ismg_ol=8clUW2ztKff_01_KOC-C",
  },
  {
    id: 110,
    name_ar: "معطف متوسط الطول من الفرو الصناعي بياقة عريضة وأكمام طويلة",
    name_en:
      "Viva Relle Women's Winter Solid Color Lapel NeckLong Sleeve Loose Fashion Mid-Length Faux Fur Coat",
    price: 41.83,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/11/09/7e/179418885417662e0e0c3bb34d9649fb1ca118f34c_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8opmlrl0l?ismg_ol=2h0y2MT9ylk_01_KOC-C",
  },
  {
    id: 111,
    name_ar: "معطف شتوي أسود مبطن للنساء بياقة حرارية",
    name_en:
      "Editum Women's Solid Color Thermal Lined Casual Versatile Winter Padded Coat Travel Everyday Black Going Out Club Fall/Winter Christmas Festival Thanksgiving",
    price: 41.32,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026110523127/e0dddb02355cf14d72e96e9c648fac3f51751a65364e1002737c5b1c7ca9a87f_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8vu4lh06t?ismg_ol=JJov8bTIYlk_01_KOC-C",
  },
  {
    id: 112,
    name_ar: "سترة نسائية منسوجة بياقة قائمة وأكمام طويلة وجيوب",
    name_en:
      "Women's New Fashion Woven Long Sleeve Stand Collar Pocket Jacket, Suitable For Autumn/Winter Wear",
    price: 41.12,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/30/61/179334128221ebf01c0fe070a9fb0f75e798384f9a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af90lsazrjd?ismg_ol=3RN8jsjvj20_01_KOC-C",
  },
  {
    id: 113,
    name_ar: "معطف Auralis أسود مبطن طويل حتى الركبة بحزام معدني",
    name_en:
      "Auralis Autumn/Winter Long Sleeve Thick Plus Size Cinched Waist Metal Buckle Belt Decor Pockets Knee Length Black Padded, Fall/Winter, Thanksgiving, New Year",
    price: 41.05,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026113012234/77c160e77f44bd8f5bb8863f76f1ddd0e674ddb9e04ffee5486d77670c041b53_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af92707h2zt?ismg_ol=2GRjiPjBQVF_01_KOC-C",
  },
  {
    id: 114,
    name_ar: "سترة صوفية حمراء بأزرار ونقش منقط من xinmonlee",
    name_en:
      "xinmonlee French Vintage Soft Velvet Dotted Button Round Neck Cardigan, Winter Christmas Red Sweater Jacket, Elegant Travel Casual Vacation",
    price: 54.66,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/11/27/55/1795763177ed5fc180df6fe43f083064f31e683b61.png",
    url: "https://onelink.shein.com/63/6afbxu3ngu86?ismg_ol=GfjCVa0bpc0_01_KOC-C",
  },
  {
    id: 115,
    name_ar: "MISSGUIDED سترة قصيرة بأكمام قصيرة وياقة عريضة وأزرار مزدوجة",
    name_en:
      "MISSGUIDED Double-Breasted Short Sleeve Blazer Jacket With Spread Collar Structured Fitted Waist Curved Hem Holiday Party",
    price: 28.06,
    image:
      "https://img.ltwebstatic.com/v4/j/sxfs/2026/08/11/f8/17864276739ab1a2c0b246a5e5efb3572cf558f14e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afc9ah40b3e?ismg_ol=3beM3B7J1t5_01_KOC-C",
  },
  {
    id: 116,
    name_ar: "معطف صوفي نسائي مزدوج الأزرار من MOTF بحزام وياقة طية صدر",
    name_en:
      "MOTF WOMEN'S WOOL DOUBLE-BREASTED PLACKET LAPEL COLLAR BELTED OVERCOAT",
    price: 90.2,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026093010534/a36a8ca671d48d957fe3f2e4dab09e73e4a9db6787591659327abf9e576e85b7_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af38jyz5na3?ismg_ol=3IamLykGGyE_01_KOC-C",
  },
  {
    id: 117,
    name_ar: "معطف لفّ نسائي من مزيج الصوف مع حزام",
    name_en: "Anewsta Premium Wool Blend Belted Wrap Coat",
    price: 87.51,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026111717681/0c75b0fb3190bbacdf4143301e927128287ca4ac6bdc6a7e2666880c6f0a2238_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af39xaqz0n9?ismg_ol=64NumBvkSsq_01_KOC-C",
  },
  {
    id: 118,
    name_ar: "معطف نسائي طويل من الصوف مصنوع يدويًا بوجهين",
    name_en: "Anewsta Women's Handmade Double-Sided Wool Long Coat",
    price: 83.96,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202609260687/0b78e355e37fdd01991a6d2ac0b9699066da71566726603da0e4ba8efcc76317_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3bkhomhw4?ismg_ol=7tDT4ldaAMB_01_KOC-C",
  },
  {
    id: 119,
    name_ar: "معطف شتوي بني بمقاسات كبيرة وياقة فرو صناعي وأكمام محبوكة",
    name_en:
      "Anewsta Plus Size Luxury Brown Winter Elegant Night Out Club Women's Jacket,Faux Fur Collar V-Neck Patchwork Knit Sleeve Loose Thick Coat For Party,Wedding",
    price: 69.97,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/10/20/30/1760951905726194261f6151fe47edd6ba885e0fd4_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3qn36ll4o?ismg_ol=FIFomT9ALfc_01_KOC-C",
  },
  {
    id: 120,
    name_ar: "جاكيت فرو صناعي بني قصير بمقاس كبير وحزام",
    name_en:
      "Maweii Women's Plus Size Short Faux Fur Jacket, Small Lapel V-Neck, Brown Coffee Color, Cinched Waist With Belt, Long Sleeve, Fashionable Elegant Casual Vintage Old Money Style, Suitable For Home, Office, Shopping, Travel, Daily Wear, Holiday, Birthday, New Year, Winter",
    price: 65.72,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611130175/b535d99dd925a7fe6d8f1df3dfad0135f18cd5c26ae9ae01560753568d9f24ef_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3zyifqwwy?ismg_ol=KSvMzGMBDpv_01_KOC-C",
  },
  {
    id: 121,
    name_ar: "معطف شتوي نسائي بغطاء رأس وخصر برباط",
    name_en:
      "MOTF WOMEN'S LONG SLEEVE DRAWSTRING WAIST PATCHWORK FUR PARKA HOODED WINTER JACKET",
    price: 65.04,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/12/04/c8/1796329497b8419bdeded64a4d713293468809e713.png",
    url: "https://onelink.shein.com/63/6af41zikwy0q?ismg_ol=3Kf1jRNK5Vb_01_KOC-C",
  },
  {
    id: 122,
    name_ar: "معطف نسائي طويل من الفرو الصناعي لفصل الشتاء",
    name_en:
      "Maweii Women's Long Faux Fur Coat, Warm Winter Fuzzy Jacket Fall Cloth For Women Autumn",
    price: 62.42,
    image:
      "https://img.ltwebstatic.com/images3_pi/2024/08/13/59/1723546151182c6914b0075a74cb38780c1666ecef_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4d60vmaz4?ismg_ol=97G5GeabC20_01_KOC-C",
  },
  {
    id: 123,
    name_ar: "جاكيت جينز نسائي أسود مرصع بأحجار لامعة",
    name_en:
      "Anewsta Women's New Fashion Glamorous Sparkling Rhinestone Black Jeans Jacket 50+ sold",
    price: 59.73,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/08/07/fa/17860896816288eb8e4e2fce136166023d1b9c5fba_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4l82f6dga?ismg_ol=4rwkdGLp30E_01_KOC-C",
  },
  {
    id: 124,
    name_ar: "معطف نسائي بني داكن متوسط الطول بياقة قائمة",
    name_en:
      "Anewsta Women's Fall/Winter Dark Brown Elegant Minimalist Vintage Stand Collar Loose Mid-Length Wool Coat For Christmas New Year Office Dinner Outfits",
    price: 58.96,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611280647/7f4d93ad29e7f5fec5a17e3d9fa36ba516e3ca07ebb3288a36856118d915fbc2_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4o6m3j61y?ismg_ol=HXrCFWnMZir_01_KOC-C",
  },
  {
    id: 125,
    name_ar: "معطف نسائي طويل بياقة فرو وتفاصيل خصر محدد",
    name_en:
      "Anewsta Women's New Fur Collar Patchwork Waist-Cinching Long Overcoat",
    price: 57.57,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611041173/907f26b80d042b08a6fd0bdbb59444933abd7b551226551c24f5fbf1c3d15184_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4pc1qwbk2?ismg_ol=55rrPOq84a5_01_KOC-C",
  },
  {
    id: 126,
    name_ar: "معطف نسائي أبيض طويل بياقة من الفرو الصناعي",
    name_en:
      "Women's Luxury Solid Color Faux Fur Long Collar Coat, An Ideal Choice For Winter Casual White",
    price: 55.42,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2025/12/13/24/176558865158e5c2eb089781fe4182e58a40a718df_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4xe3a6jxj?ismg_ol=88xYnUa0zRa_01_KOC-C",
  },
  {
    id: 127,
    name_ar: "فستان سهرة قصير بلا أكمام، مزين بالفرو والمرايا",
    name_en:
      "Women's Charming Sleeveless Fur Trim Mirror Decor Bandage Mini Dress",
    price: 55.33,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/09/51/17889323430d7ff486fb1401255a0e0f4d7c4677f0_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4yte2nttz?ismg_ol=7dfHV0v5iOU_01_KOC-C",
  },
  {
    id: 128,
    name_ar: "سترة نسائية خريفية شتوية طويلة بأجزاء من الفرو الصناعي",
    name_en:
      "ROMWE EDITION Women's Vintage Autumn/Winter Faux Fur Patchwork Long Sleeve Jacket",
    price: 55.0,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026102011072/13a853d1c4e6156a0507ca77eb9bd66016f01a28d4b3e98903d6a9f4f44d83e0_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5187fm8p8?ismg_ol=KgLdigd7ASt_01_KOC-C",
  },
  {
    id: 129,
    name_ar: "معطف نسائي مبطن طويل بغطاء رأس وياقة فرو وخصر محدد",
    name_en:
      "Anewsta Women's Autumn/Winter Long Hooded Large Fur Collar Cinched Waist Waist Outdoor Casual Padded Coat",
    price: 54.48,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610250788/008afe18bee99abfff2f43b4473647a01832d1a7392d4796054faee96729d80e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af54ufhrui2?ismg_ol=FZWN2oDFMRr_01_KOC-C",
  },
  {
    id: 130,
    name_ar: "معطف نسائي أزرق بتصميم جينز وتطريز كثيف، مناسب للخريف والشتاء",
    name_en:
      "Anewsta Women's New Fashion Heavy Embroidery Casual Romantic Elegant Comfortable Blue Jeans Style Trench Coat Jacket Everyday Night Out Fall/Winter",
    price: 52.24,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610146377/533470371261054854a696aef1a084d61459c9205d7f695da2f7f03a02da9859_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5mpnkhqhr?ismg_ol=LAaC1XDMSK9_01_KOC-C",
  },
  {
    id: 131,
    name_ar: "معطف أسود طويل بمقاس كبير وقبعة وخصر برباط",
    name_en:
      "Muchica Plus Size Black Hooded Long Drawstring Waist Coat, Autumn/Winter Fall",
    price: 51.18,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026082510933/e17456e2f1f3ac99e63386bf87a3e2a45d9dbdf616173acafd94b083eb6f54f2_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5wms5lu0d?ismg_ol=4kF1jws50mj_01_KOC-C",
  },
  {
    id: 132,
    name_ar: "معطف ترنش خمري من الجلد الصناعي بنقشة الليتشي",
    name_en:
      "Muchica Women's Fall Coat, Burgundy Lychee Texture PU Leather Trench Coat, Sporty Style, Casual, Halloween, Christmas, New Year, Thanksgiving, Elegant",
    price: 50.38,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/08/21/c6/178727854479e60c80d667ee4cde128938584cdf4b_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af62ntjjpu3?ismg_ol=JKkBa9YtxUZ_01_KOC-C",
  },
  {
    id: 133,
    name_ar: "سترة شتوية سوداء من الشمواه الصناعي بياقة فرو",
    name_en:
      "Anewsta Winter Black Suede Composite Color Block Faux Fur Collar Long Sleeve Jacket",
    price: 50.19,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/10/27/fd/1793069480407f568e1138de478ae26f6219e7e506_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af63x7a2otw?ismg_ol=0fsxZBWVPW0_01_KOC-C",
  },
  {
    id: 134,
    name_ar: "بليزر طويل بمقاس كبير وياقة رسمية وأكمام طويلة",
    name_en:
      "Anewsta Plus Size Women's Autumn/Winter New Vintage Urban Modern Casual Minimalist Solid Color Everyday Versatile Professional Commute Lapel Long Sleeve Long Blazer",
    price: 49.63,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026112612292/874f3e16feb17d0644315a41715be8f63eb3071dabbaa0a706089b23a3fd161a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af67z7jh1cg?ismg_ol=IvGT8J9mMUa_01_KOC-C",
  },
  {
    id: 135,
    name_ar: "معطف أسود مبطن بأزرار وياقة من الفرو الصناعي",
    name_en:
      "Easura Plus Size French Vintage Casual Matching Faux Fur Collar Button Padded Coat For Commuting Winter Homewear Travel Black",
    price: 49.38,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610010449/0d99707aa7f45eba030953eab88e72cb508678aab4692b341cde229683b18093_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6cd217evk?ismg_ol=8TAl0KfPAj2_01_KOC-C",
  },
  {
    id: 136,
    name_ar: "معطف نسائي بأزرار وتفاصيل فرو صناعي عند الخصر",
    name_en:
      "Editum Women's Street Style Faux Fur Patchwork Button Waist-Cinching Overcoat",
    price: 49.04,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026110614122/c40fc6e933965db114f87a884edbfec8f77d5d9d3cc493cf64afabfe22ef5aac_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6irwmnuis?ismg_ol=IVt1D62qvNk_01_KOC-C",
  },
  {
    id: 137,
    name_ar: "معطف شتوي واسع من الفرو بياقة قابلة للطي",
    name_en:
      "MUSERA Oversized Loose Fit Foldover Collar Fur Coat Classy Sexy Cute Night Out Vacation Winter Outerwear September Valentines Day",
    price: 47.73,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/09/17/eb/17580746306b656c20cc5114facba629fffd7e861c_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6jpg6arkm?ismg_ol=7bpjgdgx5nZ_01_KOC-C",
  },
  {
    id: 138,
    name_ar: "سترة خمري بمقاس كبير من الجلد الصناعي بحزام وأزرار مزدوجة",
    name_en:
      "SHEIN BAE CURVE Plus Size Women'sSolid-Color PU Leather Collared Long-Sleeve Double-Breasted Belted Fashion Jacket Autumn Style Burgundy Grain Stylish Plus Size ,",
    price: 48.8,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026102821756/ee4de9e17a11e38914fb1cb841b730019fc8ff1abb7d47f2b9d0cd9e5314e052_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6lqgbgspv?ismg_ol=JclBjNGU38i_01_KOC-C",
  },
  {
    id: 139,
    name_ar: "سترة صوفية من MISSGUIDED بسحاب كامل ونقشة منقطة",
    name_en:
      "MISSGUIDED Oversized Sherpa Fleece Full-Zip Jacket With Stand Collar And Polka Dot Pattern For Fall Winter Cozy Casual Everyday Layering",
    price: 48.51,
    image:
      "https://img.ltwebstatic.com/v4/j/sxfs/2026/08/06/00/1786013721a66c1f9341cd5b2d6e47fb4fe46b8f2b_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6n9p6u25j?ismg_ol=KSFZdcri9lK_01_KOC-C",
  },
  // ---------- 🛍️ الأطقم والبدلات (42) ----------
  {
    id: 140,
    name_ar: "طقم نسائي بلون عاجي، سترة قصيرة وتنورة طويلة مطوية",
    name_en:
      "Anewsta Elegant Casual Decorative Buckle Waist-Cinching Short Blazer Pleated Long Skirt Women's Suit Set Office Business Off-White",
    price: 47.39,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026092123979/79382833904e246568bfcaba7757b2dea3bf79890a918edbd361b15dbfa7f59e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6ssza9w2d?ismg_ol=65whekK5YWv_01_KOC-C",
  },
  {
    id: 141,
    name_ar: "طقم من قطعتين: كنزة محاكة وتنورة ساتان متوسطة الطول",
    name_en:
      "Women's Fashion Deep V-Neck Hollow Knit Sweater With Elegant Satin Midi Skirt 2-Piece Set, Autumn Essential",
    price: 46.83,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/06/10/e3/17810789928f7f53799fdc56a70549c29d84e006e3_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6wp2h9say?ismg_ol=63ep75axq4v_01_KOC-C",
  },
  {
    id: 142,
    name_ar: "طقم من قطعتين: سترة محاكة بأكمام واسعة وبنطال",
    name_en:
      "DAZY 2pcs/Set Women New Arrival Solid Color Batwing Sleeve Cardigan & Knitted Pants, Autumn,Fall Women Clothes Women Sweater 50+ sold",
    price: 45.99,
    image:
      "https://img.ltwebstatic.com/images3_pi/2024/10/31/c9/1730340579e9763752f005427461bdfb3bef3c43d5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af71ip76m17?ismg_ol=3p0bNWMlUtx_01_KOC-C",
  },
  {
    id: 143,
    name_ar: "طقم أسود من سترة رسمية وبنطال واسع",
    name_en:
      "Elegant Women 2-Piece Black Long Sleeve Blazer And Flare Pants Set, Lapel Single-Button Fashion Business Formal Suit",
    price: 45.99,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/06/10/b9/1781062281f236657e480cff7299100a3d131068cc_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af72o4vhh6u?ismg_ol=4qyvpd8duJX_01_KOC-C",
  },
  {
    id: 144,
    name_ar: "طقم كحلي من سترة ساتان مربوطة وبنطال واسع",
    name_en:
      "Aveloria Modichic Satin Patchwork Tie-Front Women's Blazer, Elegant Casual Blazer + Casual Flare Leg Suit Pants Dinner Office Corporate Navy Blue Fall",
    price: 45.05,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/08/19/75/1787133084adb9c29fa1c7df2f6dac233bd00aa1cc_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7k9hs5j6x?ismg_ol=0oWmfZ6lbHV_01_KOC-C",
  },
  {
    id: 145,
    name_ar: "طقم رسمي أبيض من سترة طويلة بأزرار وبنطال",
    name_en:
      "Anewsta White Single-Button Long Sleeve Blazer Suit Set, Business Casual Vintage Style Women's Suit Set, Casual Sets For Women, Old-School Elegant, Dignified And Proper, Suitable For Wedding Guest Wear",
    price: 44.74,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/08/03/c3/1785759874c876977d7fef01f5d0b335df2df20fc1_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7ot9c1xkw?ismg_ol=FZLsf1NNfte_01_KOC-C",
  },
  {
    id: 146,
    name_ar: "طقم نسائي من قطعتين: سترة مطرزة بلا أكمام وبنطال واسع",
    name_en:
      "Anewsta Women's New Vacation Style Casual Loose Embroidered Sleeveless Vest Jacket With Rhinestone Decor+High Waist Drape Pants, 2-Piece Set, Spring/Summer",
    price: 44.78,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/07/14/8d/178403432582179b93bbe74e20acdb7f056598698e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7qy7kds8i?ismg_ol=HshqyWP2yX5_01_KOC-C",
  },
  {
    id: 147,
    name_ar: "طقم نسائي من قطعتين يتضمن سترة بياقة عالية",
    name_en:
      "Breezaya Elegant High Neck Long Sleeve Design Women's Sweater 2 Pieces Set",
    price: 42.79,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026101930059/271fda718dafd256b9fd793eddfa238b12bc7bf2e8f682d50ccc250374883317_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8cjlptoug?ismg_ol=91h9mUkMBor_01_KOC-C",
  },
  {
    id: 148,
    name_ar: "طقم بني من DAZY يتكون من بلوزة وبنطال مبطنين بالصوف",
    name_en:
      "DAZY 2pcs Women's Warm Fleece Solid Color Set Top And Pants,Thermal Lined Fall,Winter Tracksuits Women Set Lounge Sets For Women Lounge Brown Casual",
    price: 41.58,
    image:
      "https://img.ltwebstatic.com/images3_pi/2024/09/29/2b/1727594109265be273964217b52fce64f3e47f9521_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8snotdz6a?ismg_ol=CFHQtVag5zG_01_KOC-C",
  },
  {
    id: 149,
    name_ar: "طقم SHEIN BAE أسود من سترة رسمية وبنطال نسائي",
    name_en:
      "SHEIN BAE Black Slim Fit Blazer Pants Set For Women Fall Elegant Office Work Suit Thanksgiving Party Date Night Interview Professional Outfit,Social Suit Set",
    price: 41.23,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/08/21/1c/178728132778524e78e97af0ce9f895020b0a6b526_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8xl9m0h15?ismg_ol=B6fmqCcEY0o_01_KOC-C",
  },
  {
    id: 150,
    name_ar: "طقم ChicMe رياضي بلونين، بلوزة بسحاب وبنطال مستقيم",
    name_en:
      "ChicMe Women's Colorblock 2 Pieces Set With Two-Way Zipper Front Stand Collar Top And High-Waist Straight Leg Pants Casual Sports Outfit",
    price: 41.14,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/21/74/17952498380de946edb5ab7d624938e9300003336a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8ziboqo0g?ismg_ol=2UwhGdZoocy_01_KOC-C",
  },
  {
    id: 151,
    name_ar: "طقم محبوك وردي من سترة مزينة باللؤلؤ وتنورة متوسطة الطول",
    name_en:
      "Women's Elegant 2 Pieces Knit Set, Pink Pearl Decorated Sweater And Midi Skirt Outfit, Soft Casual Knitwear, Suitable For Autumn/Winter Dates, Parties, Daily Commute 100+ sold",
    price: 44.3,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/28/26/17905975520fdba4a926dd8606bde01f8efd9da664_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af9t7qf2f4a?ismg_ol=Dceb8rGtULT_01_KOC-C",
  },
  {
    id: 152,
    name_ar: "طقم MOTF من قطعتين، بلوزة دانتيل وتنورة ذيل سمكة",
    name_en:
      "MOTF PREMIUM 2PCS/SET LACE PATCHWORK HALTER TOP AND FISHTAIL SKIRT, SPRING/SUMMER",
    price: 42.17,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/02/03/8e/17700979387c302467ee1dd9a2b5f896dc2fa5af23_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af9uyvflw1d?ismg_ol=FJ2IM7vPvdo_01_KOC-C",
  },
  {
    id: 153,
    name_ar: "طقم Livesso بيج من بلوزة مكشوفة الكتفين وتنورة مطرزة",
    name_en:
      "Livesso Fall Lace Trim Patchwork Loose Floral Embroidery Wedding Casual Cottagecore Boho Vacation Off-Shoulder Blouse Skirt 2 Pieces Set For Women Beige",
    price: 42.11,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/06/05/d5/17806457216e1ea8827ee9bd3f164c0899095d32f0_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af9vweyb3jl?ismg_ol=6piqPxUOg5D_01_KOC-C",
  },
  {
    id: 154,
    name_ar: "طقم Anewsta أنيق من بلوزة قصيرة الأكمام وتنورة مزينتين بالخرز",
    name_en:
      "Anewsta New Women's Elegant Elegant Heavy Beaded Embellished Short Sleeve Blouse And Skirt 2 Pieces Set",
    price: 40.43,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/07/14/1f/1783997033dd9cbf29ea9a0592ce9b410bbb7914fb_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af9xpiyax6e?ismg_ol=9vYLKD1RAQx_01_KOC-C",
  },
  {
    id: 155,
    name_ar: "طقم DAZY شتوي من كارديغان وتنورة بلون موحد",
    name_en:
      "DAZY 2pcs/Set Women Solid Color Long Sleeve Cardigan And Skirt Sweater Set, Autumn/Winter",
    price: 39.98,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/10/22/21/17926419067b7fc57d2c3fa25540525f4df977a2a3_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af9yywocc52?ismg_ol=LNqokXESrS4_01_KOC-C",
  },
  {
    id: 156,
    name_ar: "طقم VIBEWAVE محبوك بنقشة ماسية من كارديغان وتنورة",
    name_en:
      "VIBEWAVE Christmas New Year Loose Argyle Jacquard Knit Cardigan & Skirt Set, European & American College Vintage Style Diamond Grid 2 Pieces Set, Soft Knit Outfit For Autumn/Winter City Street Style, Dating And Commuting",
    price: 39.43,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/22/cc/1790070876e4568504e88c8366bce9dd438a45550e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afa15txc36w?ismg_ol=DjulNFzKkdt_01_KOC-C",
  },
  {
    id: 157,
    name_ar: "طقم SHEIN Franclia شتوي من سترة محبوكة وتنورة كريمية",
    name_en:
      "SHEIN Franclia Women's Fall Winter Elegant French Knit TwoPiece Outfit, Crew Neck Textured Lace Sweater With Cream White ALine Umbrella Hem Skirt, Brunch Christmas",
    price: 37.46,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611300372/b927eadc627adac33c2bbb64e6b4b6600c13f02cb2ba8518d1d765dc64e7b4fa_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afa4aaor7sx?ismg_ol=6pxFN7AntrD_01_KOC-C",
  },
  {
    id: 158,
    name_ar: "طقم DAZY من كارديغان جلدي وتنورة متوسطة الطول محددة الخصر",
    name_en:
      "DAZY Autumn/Winter Leather Lapel Patchwork PU Leather Cardigan & Mid-Length Waist-Cinching Slimming Skirt 2pcs Set For Women, Commute, Date, Streetwear 100+ sold",
    price: 37.05,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/08/31/eb/1788139121e4619c9401e8f5e66c6b0b04ee98a0a0_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afa55v5mdu5?ismg_ol=5C4h1HVf6ju_01_KOC-C",
  },
  {
    id: 159,
    name_ar: "طقم نسائي من قطعتين: سترة وتنورة بشراشيب",
    name_en:
      "Aloruh Women's Autumn Winter Elegant Vintage Sexy Wool Blend Apple Collar Jacket And Fringed Skirt Two Pieces Set Party Date Streetwear 50+ sold",
    price: 36.07,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610245090/95e302b336209234bbe2c8c3b93cd9cb3abe9d8bec25f1cf368d97af809294e4_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afakkaupyey?ismg_ol=1lEGDZFEssG_01_KOC-C",
  },
  {
    id: 160,
    name_ar: "طقم نسائي من LUMIGAL: سترة وتنورة مخملية بشراشيب",
    name_en:
      "LUMIGAL Deerskin Velvet Blazer Collar Long Sleeve Fringe Women's Jacket + Deerskin Velvet Fringe Women's Skirt 50+ sold",
    price: 35.98,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611194482/aec2bb6f7e76775dbb417a0697f9c73d0c574f10e396e1e3a0890ea2b9002c54_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afaltojv28k?ismg_ol=JIRuMgg416n_01_KOC-C",
  },
  {
    id: 161,
    name_ar: "طقم نسائي من قطعتين من GlowEve للخريف",
    name_en: "GlowEve Fall Clothes FOR WomenWomen Two Pieces Outfits",
    price: 35.45,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/11/12/db/1794453830375a36ca3025fbf4752800df2f3351e9_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afaqbh3tjpe?ismg_ol=0H8dA9GocAC_01_KOC-C",
  },
  {
    id: 162,
    name_ar: "طقم أسود من بلوزة وتنورة بجيوب وتفاصيل متباينة",
    name_en:
      "YooLy Spring Elegant Front Trim Pocket Blouse And Skirt Set (2 Pieces), Color Block Design Black Fall",
    price: 34.65,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/29/67/1793246504f73a5baf199ee034482ea27445cfe1f7_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afawmdnzl01?ismg_ol=IvYe8AjLERq_01_KOC-C",
  },
  {
    id: 163,
    name_ar: "طقم شتوي مقاس كبير من كنزة وتنورة محاكة بنقشة ماسية",
    name_en:
      "Elaquor Plus Size Women's Diamond Pattern Long Sleeve Sweater And Knitted Skirt Casual Set Winter, Thanksgiving, New Year 50+ sold",
    price: 34.65,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610061061/4738f86d587c8655c9887cc60975b9be3fdae53e6f831336d16f1f8ea28698b3_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afaxhy5awj4?ismg_ol=8SJy5vgq3Kd_01_KOC-C",
  },
  {
    id: 164,
    name_ar: "طقم رمادي مقاس كبير من كارديغان محاك وتنورة بدانتيل",
    name_en:
      "SHEIN MOD Plus Size Lace Patchwork Cardigan Knit Skirt Set Fall Party Office Formal Vacation Grey Elegant Casual, Autumn/Winter 100+ sold",
    price: 34.38,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610161274/003907a7e17d4f147b38435ec699c969d7f04143f49cc0bafbb7fbbdfa7072c1_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afaz743cg7m?ismg_ol=33nqskYtSWv_01_KOC-C",
  },
  {
    id: 165,
    name_ar: "طقم بليزر وتنورة بمقاسات كبيرة وتفاصيل شبكية من GlowEve CURVE",
    name_en:
      "GlowEve CURVE Plus Size Women's Solid Color Notch Lapel Waist Tie Long Sleeve Blazer Mesh Patchwork Skirt Commute Suit Set Christmas New Year Office Party Fall",
    price: 34.12,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/06/15/4e/1781509458f6166fde08c4339be2d539d8ba3cdd3e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afb566hcf1o?ismg_ol=5zZU3Zen6w7_01_KOC-C",
  },
  {
    id: 166,
    name_ar: "طقم بليزر بأزرار وتنورة ميدي بكشكشة من GlowEve CURVE",
    name_en:
      "GlowEve CURVE Plus Size Elegant Button Long Sleeve Blazer And Ruffle Hem Soft Midi Skirt Suit Set",
    price: 34.12,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026120310128/3a864c3275c136a311c1fcd86685a17a3a2c5a9343b83c215411db7dfe6c0622_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afb61qzd0qp?ismg_ol=JuEKY4tUgNI_01_KOC-C",
  },
  {
    id: 167,
    name_ar: "طقم جاكيت بسحاب وتنورة من دنيم مغسول من Dayanna Comas",
    name_en:
      "Dayanna Comas Women's Fashion Funnel Neck Zipper Jacket & Skirt Washed Denim Set",
    price: 34.12,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611135083/7a2f01d81b14bb9e21e87b9f16f491228b58f9dcaae6d4c774da47324a390190_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afb6xbgy6a3?ismg_ol=3oXxJnSTgbV_01_KOC-C",
  },
  {
    id: 168,
    name_ar: "طقم جاكيت قصير وتنورة مطوية بنقشة مربعات من Dulcita",
    name_en:
      "Dulcita Women's Elegant Plaid Double-Breasted Cropped Jacket And Pleated Skirt Two-Piece Set For Spring And Autumn Y2K Outfit Fall Cloth For Women",
    price: 31.97,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610280640/74f28cdd8de45b21585898ec68b055c48a8ad10d7f0214f594f65afde566bce3_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afbdk26utq9?ismg_ol=0Xo1Vlyn4n4_01_KOC-C",
  },
  {
    id: 169,
    name_ar: "طقم نسائي من بلوزة فضفاضة وتنورة مطوية من Elenzga",
    name_en:
      "Elenzga Women Loose Casual Round Neck Textured Top And Pleated Skirt 2 Pieces Set 200+ sold",
    price: 30.39,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/09/28/57/17590590845b6fb71734a00e3169b1144143bb9d11_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afboiodtydj?ismg_ol=7dYvjfzM1U5_01_KOC-C",
  },
  {
    id: 170,
    name_ar: "تنورة خضراء داكنة بطابع قوطي وحافة مكشكشة من Dulcita",
    name_en:
      "Dulcita Y2K Goth Sexy Ruffle Hem Elegant Commuter Mermaid Skirt, Versatile 2 Pieces Set, Autumn Halloween Night Dark Green 100+ sold",
    price: 29.05,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/04/28/e4/177736748277d159576c523219d17569d05451228f_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afbtzzgnaev?ismg_ol=07Tq09cE2SY_01_KOC-C",
  },
  {
    id: 171,
    name_ar:
      "MUSERA ESSENTIALS طقمان من بلوزات واسعة سوداء وبيضاء بأكمام طويلة",
    name_en:
      "MUSERA ESSENTIALS 2PCS Black And White Long Sleeve Oversized Top Multipack Autumn Fall Winter Party Christmas New Year Thanksgiving",
    price: 23.19,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/04/17/f9/1776415090efd2987e26c01e60e728a3f59480447e.png",
    url: "https://onelink.shein.com/63/6afcgou9zznj?ismg_ol=4jUdSsIcIJg_01_KOC-C",
  },
  {
    id: 172,
    name_ar: "ساعة Emporio Armani فضية بمينا لؤلؤي وألماس، مقاس 32 مم",
    name_en:
      "Emporio Armani Women's Round Quartz Watch, 32mm, Silver Stainless Steel Strap, Mother-Of-Pearl Dial With Inset Diamonds, AR1908, Christmas Gift",
    price: 184.3,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/51/1784087775dfe27859fb49b13f3193e8eef93ec49a.png",
    url: "https://onelink.shein.com/63/6afd8v05mczs?ismg_ol=BxN889UYFi8_01_KOC-C",
  },
  {
    id: 173,
    name_ar: "طقم Silquee من بلوزة دانتيل وبنطال بلون أرجواني داكن",
    name_en:
      "Silquee Elegant Party Office Dinner Cocktail Lace Patchwork Top And Pants Set Christmas New Year Dark Purple Fall",
    price: 134.34,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026113017608/6d7338f0c8a3ad4a95f61ccc6eef1ecdafb6ca1a84eae1f63f7b56eb54c5318b_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2pbf4w7wt?ismg_ol=1NwOO9XqCRF_01_KOC-C",
  },
  {
    id: 174,
    name_ar: "طقم نسائي بني من قطعتين: بلوزة وتنورة واسعة",
    name_en:
      "Anewsta Women's Fall/Winter Brown Elegant Chic Glam Casual PU Top And Flared Skirt Two Pieces Set, Christmas Office Work Dinner Brunch New Year Party Outfits",
    price: 66.05,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026093012728/0aa67145f000d936be2c69ef853b827376fadd044c863dcecd86070a09efaf53_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3yt2sdrgc?ismg_ol=BlBOR6e48nb_01_KOC-C",
  },
  {
    id: 175,
    name_ar: "بدلة نسائية بيضاء من قطعتين، سترة وبنطال مستقيم",
    name_en:
      "Anewsta Essential Women's Suit Set, Vintage Style Solid Color Blazer + Straight Leg Pants, 2pcs White Outfits For Women White Suits For Woman",
    price: 64.38,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026111017474/86cfc3c1c632b7e4c5e11195d87a1ed214a4709d0c2f5f92ab9ca35dab2004c5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af436x9lvoe?ismg_ol=CLdIxmSvep0_01_KOC-C",
  },
  {
    id: 176,
    name_ar: "طقم صيفي من قطعتين بتطريز متباين: بلوزة وبنطال",
    name_en:
      "Anewsta Elegant Summer Exquisite Contrast Color Embroidered Fabric Top With Stand Collar, Sleeveless Fitted Straight Leg Pants Two Pieces Set For Holiday And Vacation Wear",
    price: 58.4,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610246126/71d2d0546ef41e5882b56fb2270edb02c9358923c7b80f82ff384ae09dab107a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4qrcj3rcc?ismg_ol=EGr690SpOKw_01_KOC-C",
  },
  {
    id: 177,
    name_ar: "طقم نسائي أسود من قطعتين، بليزر وبنطال بطبعة",
    name_en:
      "Anewsta Fashionable Maillard Autumn Outfit For Women, Black Printed Blazer Suit Set, Commuter Modern Office Wear, 2 Pieces Set",
    price: 54.11,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026100825480/c65ad21bd10d53b52b7af69a925539e06392274fe440c6b57452f57df65c4733_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af56bpbjhvw?ismg_ol=76xz5PHEpwz_01_KOC-C",
  },
  {
    id: 178,
    name_ar: "طقم سهرة من قطعتين، تنورة وقطعة علوية مطرزة بالخرز والشراريب",
    name_en:
      "Anewsta Women's Elegant Party Skirt, Fringed Beaded Top And Skirt 2 Pieces Set",
    price: 52.99,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/11/28/07/1764308290ca20e5da608f5181b1aecac8c92c978a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5hxzvoylz?ismg_ol=76ZYOcKuH3Q_01_KOC-C",
  },
  {
    id: 179,
    name_ar: "طقم من ثلاثة سراويل مستقيمة عالية الخصر للنساء",
    name_en:
      "Anewsta Essential 3 Pairs Elegant Chic Modern Straight Leg High Waisted Pants Set, Vacation, New Year Commute Everyday For Women, Fall Winter,Suitable For All Seasons",
    price: 49.63,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026110312350/46473ed7f86f6cd4090db5af14bbf1a3645cd98f52646a4460c5059a26fe32e6_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af698l9igee?ismg_ol=I0Z5RUnUdif_01_KOC-C",
  },
  {
    id: 180,
    name_ar: "بدلة نسائية بلون موحد وبليزر طويل بأزرار مفردة",
    name_en:
      "Anewsta Solid Color Single-Button Long Sleeve Blazer Suit, Business Casual Vintage Style Women's Suit Set, Casual Sets For Women, Old-School Elegant, Dignified And Appropriate, Suitable For Wedding Guest Wear",
    price: 49.38,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611285392/5eca66a643a48ee5e9ace3edd163f34e21c2f7c0f5adcd21a5216ae48d215bc7_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6dckkieyo?ismg_ol=JYoXQn7Z9eC_01_KOC-C",
  },
  {
    id: 181,
    name_ar: "طقم من قطعتين ببليزر بحزام وسروال واسع أنيق",
    name_en:
      "Anewsta Autumn/Winter Fashion Modern Solid Color Elegant Old Money Style Peak Lapel Double Stripe Decor Belt Blazer And Versatile Commute Minimalist Flared Pants Women's 2 Pieces Set",
    price: 48.14,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611281692/2605e3a01896500dd3564e4882088027d042d5881d639299030607b59a5e5509_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af6oozzjrd7?ismg_ol=FghsMtKu6w1_01_KOC-C",
  },
  // ---------- 👚 البلوزات والتوبات (18) ----------
  {
    id: 182,
    name_ar: "قميص دنيم نسائي يومي بأزرار أمامية",
    name_en: "Anewsta Women's Single-Breasted Casual Versatile Daily Denim Top",
    price: 44.03,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/09/21/d5/178996118030c1a20abd56fca82634d02dd8e5018a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7y8mod2yl?ismg_ol=FclhXDiYd0v_01_KOC-C",
  },
  {
    id: 183,
    name_ar: "بلوزة سوداء مطرزة بالترتر والخرز وأكمام طويلة",
    name_en:
      "Women's Elegant Black Sequin Embroidered Top, Holiday Outfit Fashion Handmade Beaded Embroidery Autumn Party Top, Sequin Long Sleeve Top",
    price: 43.59,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/08/f2/1791443545a8f4013b960e1b824df34528eeea1856_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af82mh55qw5?ismg_ol=8kCzVz7fZf2_01_KOC-C",
  },
  {
    id: 184,
    name_ar: "سترة رياضية بغطاء رأس من Adidas بتصميم كرة السلة",
    name_en:
      "Adidas Spring/Autumn Unisex Couple Basketball Sports Casual Hooded Pullover Sweatshirt JD6139",
    price: 42.41,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/22/2d/1790066763b5a20f95096e2d55bc5aa8ca8254d918_square_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8fm3h2h54?ismg_ol=2qLrgGnQ6U0_01_KOC-C",
  },
  {
    id: 185,
    name_ar: "بلوزة سهرة مطرزة بالزهور والترتر واللؤلؤ",
    name_en:
      "Vintage Women's Embroidered Round Neck Long Sleeve Party Sequin Top - Floral Sequin & Pearl Decor - Elegant Women's Holiday Outfit",
    price: 52.51,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/05/99/1793850796f30356d9949dcfcb64b5f5411d4b45ef_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afbylq2k1sb?ismg_ol=DbtXI34jRlH_01_KOC-C",
  },
  {
    id: 186,
    name_ar: "بلوزة وردية شفافة مزينة بشرّابات من اللؤلؤ الصناعي",
    name_en:
      "Women's Elegant Handmade Faux Pearl Tassel Semi-Sheer Pink Blouse, Shiny Casual Fashion Long Sleeve Top, Holiday Outfit, Sequin Decor",
    price: 43.27,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/03/fc/1791019844d42a5357ac2ccb0bcaea05ac017a7a39_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afc010vz1ax?ismg_ol=821B4OeHk85_01_KOC-C",
  },
  {
    id: 187,
    name_ar: "بلوزة شفافة بتطريز زهور وترتر وأكمام قصيرة",
    name_en:
      "Women's Elegant Sheer Floral Embroidered Sequin Top, Holiday Outfit Fashion Handmade Beaded Embroidery Party Top, Shiny Sequin Short Sleeve Top",
    price: 42.29,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/15/f9/179203258849e956716636bdf8fcd6b59079eb355c_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afc10jf2b73?ismg_ol=8qvYUZg3yTD_01_KOC-C",
  },
  {
    id: 188,
    name_ar: "بلوزة محبوكة بأكمام طويلة وكتف غير متماثل من xinmonlee",
    name_en:
      "xinmonlee Korean Style Asymmetric Shoulder Button-Front Cinched Cinched Waist Knit Long Sleeve Top, Elegant Casual Travel Vacation Early Autumn",
    price: 37.11,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/11/27/55/1795763177ed5fc180df6fe43f083064f31e683b61.png",
    url: "https://onelink.shein.com/63/6afc2zkju9w5?ismg_ol=5OrbdGaq7PX_01_KOC-C",
  },
  {
    id: 189,
    name_ar: "ثلاث بلوزات شتوية محبوكة مضلعة بياقة دائرية وجيوب",
    name_en:
      "3pcs Women's Ribbed Knit Crew Neck Long Sleeve Waist-Cinching Tops With Pockets, Comfortable Loose Fit Winter Sweaters, Effortlessly Create Fashionable Looks",
    price: 31.36,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/07/06/a4/1783336869ceaa035d230e5a9cd5a7057dfecba41f_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afc5edwsopp?ismg_ol=8x2E4QXsaJ2_01_KOC-C",
  },
  {
    id: 190,
    name_ar: "أربع بلوزات محبوكة مضلعة بأكمام راغلان وياقة دائرية",
    name_en:
      "4pcs Women's Ribbed Knit Crew Neck Raglan Long Sleeve Tops, Slightly Elastic Fabric, Perfect For Casual Wear In Autumn And Winter.",
    price: 29.98,
    image:
      "https://img.ltwebstatic.com/v4/j/ssms/2026/05/20/61/177923976534921f7ea9d88ed8c7a2759216528941_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afc6fvhnwb3?ismg_ol=9HF9L1M9bIF_01_KOC-C",
  },
  {
    id: 191,
    name_ar: "بلوزة نسائية بأكمام طويلة وياقة دانتيل من Anewsta",
    name_en:
      "Anewsta Modern Vintage Style Design Long Sleeve Lace Collar Women's Blouse, Women's Autumn Outfit, Women's Casual Top, Women's Commute Outfit",
    price: 29.05,
    image:
      "https://img.ltwebstatic.com/images3_ps1/2024/06/03/b7/17173946081b1c01c09b48137ba6d89a72038f313c.png",
    url: "https://onelink.shein.com/63/6afc79gycpvy?ismg_ol=Dt8TdSsT4jU_01_KOC-C",
  },
  {
    id: 192,
    name_ar: "Anewsta بلوزة دانتيل جاكار شفافة بأكمام طويلة وقصة ضيقة",
    name_en:
      "Anewsta Autumn/Winter New Elegant Fashion Sexy Versatile Slim Fit Sheer Suede Jacquard Lace Long Sleeve Base Layer Top",
    price: 28.89,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/11/19/10/179508076961fd5283bdf432bad6ecd05053f7d7ab_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afc851gn5l4?ismg_ol=100TE4dbL0G_01_KOC-C",
  },
  {
    id: 193,
    name_ar: "xinmonlee كارديغان محبوك بغطاء رأس وسحاب وقصة قصيرة فضفاضة",
    name_en:
      "xinmonlee Autumn New Relaxed Fit Hooded Zip-Up Knit Cardigan, Loose Versatile Soft Fluffy Sweater, Short Length Elegant Travel Casual Vacation",
    price: 27.47,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/17/b2/1792226036288126bfb79f9003b4cef8f7e1c9a8be_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afca9znjqjy?ismg_ol=Kw3rHdZygAU_01_KOC-C",
  },
  {
    id: 194,
    name_ar: "SHEIN BAE بلوزة واسعة بترتر وياقة عميقة وأكمام طويلة ذهبية",
    name_en:
      "SHEIN BAE Fall Solid Color Sexy Elegant Deep V-Neck Long Sleeve Sequin Embellished Loose Cover Up Top, Shiny Gold Metallic Party Night Cocktail 100+ sold",
    price: 26.12,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/10/27/a0/17615325472e5c6a7a4e2f3ed644f79a72762dce89_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afcbt8j6ty2?ismg_ol=3J0DEMjXrXr_01_KOC-C",
  },
  {
    id: 195,
    name_ar: "Elyressa بلوزة نسائية مزينة بالترتر باللون البيج للمناسبات",
    name_en:
      "Elyressa Women's Sequin Top, New Style Top, Luxury Top, Suitable For Daily Night/Party/Christmas New Year Beige Fall Elegant",
    price: 24.79,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2025/07/04/a0/1751612448a9528f9cef9e65d769dddbf6623ec46d.png",
    url: "https://onelink.shein.com/63/6afcdkdib120?ismg_ol=GuyfLPWq5QR_01_KOC-C",
  },
  {
    id: 196,
    name_ar: "Elyressa بلوزة ترتر بيج بأكمام طويلة للسهرات والحفلات",
    name_en:
      "Elyressa Women's Luxury Sexy Cocktail Sequin Long Sleeve Top Christmas New Year Night Party Beige Fall",
    price: 24.52,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2025/07/04/a0/1751612448a9528f9cef9e65d769dddbf6623ec46d.png",
    url: "https://onelink.shein.com/63/6afcers79sp9?ismg_ol=3eEpuI9cWN2_01_KOC-C",
  },
  {
    id: 197,
    name_ar:
      "SUNSTORY بلوزة بيضاء دانتيل بياقة قائمة وأكمام منفوخة وأزرار لؤلؤية",
    name_en:
      "SUNSTORY Women's Autumn Stand Collar Lace Long Sleeve Blouse, White Pearl Button Hollow Puff Sleeve Shirt, Elegant Vintage Style, Suitable For Commute",
    price: 22.63,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/08/28/cb/1787887645afb88ec62cea5cdbb23c4ddb593bdc20_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afchsaw934l?ismg_ol=9jbNGgM0NAy_01_KOC-C",
  },
  {
    id: 198,
    name_ar: "MOTF بلوزة أنيقة بقصة ضيقة وتطريز دانتيل مفرغ",
    name_en: "MOTF PREMIUM LACE HOLLOW EMBROIDERY FITTED FASHION TOP",
    price: 22.55,
    image:
      "https://img.ltwebstatic.com/images3_pi/2023/11/29/f6/170124415888f5c228076046c34a33ec0a37f6ed78.png",
    url: "https://onelink.shein.com/63/6afcijxbtut3?ismg_ol=2BREk2gh97C_01_KOC-C",
  },
  {
    id: 199,
    name_ar: "Denimoi كنزة رمادية بنقشة زهور وأزرار جانبية وياقة نصف عالية",
    name_en:
      "Denimoi Women's Gray Floral Diagonal Button Half-High Neck Sweatshirt, Loose Lazy Oversize Drawstring Cuffed Sleeve Pocket Casual Pullover Top For Autumn/Winter",
    price: 22.39,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610191066/cf656ae8b155549ba6dfaa062abb76d7fd86b8757d93c4d4edaf27ec6e6c4c20_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afcjpczeqf7?ismg_ol=8361gfWk5UL_01_KOC-C",
  },
  // ---------- 👗 التنانير (37) ----------
  {
    id: 200,
    name_ar: "تنورة ZEYLAH واسعة مزينة بنقوش زهور بارزة",
    name_en: "ZEYLAH STEREO FLORAL A LINE SKIRT",
    price: 51.2,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/02/06/96/17703563204ce6cdaeb51cc70acea91f57f2ef3033_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af98a0mhm2u?ismg_ol=6YjcQzImxtY_01_KOC-C",
  },
  {
    id: 201,
    name_ar: "تنورة MOTF جلدية بتطريز وقص ليزري للشتاء",
    name_en:
      "MOTF PREMIUM PU LEATHER EMBROIDERY LASER CUT SKIRT FOR AUTUMN & WINTER",
    price: 49.65,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/08/27/42/1756262268dd57f9f81fcd913b709eb5dc2e750c59_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af993m3g9rw?ismg_ol=H6rwYQRGRso_01_KOC-C",
  },
  {
    id: 202,
    name_ar: "تنورة Aflion كاكي متوسطة الطول مزدوجة الأزرار مع حزام",
    name_en:
      "Aflion Women's Fall Winter Khaki Double Breasted Midi Skirt With Belt, A-Line Swing Skirt, Retro Commute For Holiday Outfits",
    price: 49.11,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/30/c5/179602220009292d48b92b8ad0ef0f1bc9d1219630_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af9a34n7fcx?ismg_ol=8DsL6qqr2Rl_01_KOC-C",
  },
  {
    id: 203,
    name_ar: "تنورة MOTF جلدية مطرزة بقصة حرف إيه",
    name_en: "MOTF PREMIUM EMBROIDERY PU LEATHER A-LINE SKIRT",
    price: 48.51,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/10/28/12/17616538146199ff509060c2db8c3f1c8e3751b99a_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af9b6l90d8w?ismg_ol=BtWQyigE5mv_01_KOC-C",
  },
  {
    id: 204,
    name_ar: "تنورة MOTF شتوية من التويد بحزام خصر",
    name_en:
      "MOTF PREMIUM WOMEN'S AUTUMN/WINTER WOOL TWEED LOOSE WAIST BELT SKIRT",
    price: 42.59,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026102715902/266b0d80c66ea327cd58c231d57d8d8eb2396d959c9bf87f9750fef3f7eb9e5f_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af9glxc3ig3?ismg_ol=4sVF6Spl1oN_01_KOC-C",
  },
  {
    id: 205,
    name_ar: "تنورة رياضية نسائية من Adidas للاستخدام اليومي والخارجي",
    name_en:
      "Adidas Women's Skirt DCE SKO Daily Comfortable Casual Sports Outdoor Bottoms KR7605",
    price: 47.8,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/14/53/17893697324cb2c988e5e9e7c91064c286f1741164_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af9prfgyyss?ismg_ol=IONOx1aX8Cw_01_KOC-C",
  },
  {
    id: 206,
    name_ar: "تنورة MOTF أنيقة بخصر عالٍ وذيل مهدب",
    name_en:
      "MOTF PREMIUM WOMEN'S HIGH WAIST PATCHWORK TASSEL HEM ELEGANT SKIRT",
    price: 45.1,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/10/26/f7/1793004516f7359ff99f0da7140ed565fc8b2b48e5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af9rcndophn?ismg_ol=KYhOjQy5a7D_01_KOC-C",
  },
  {
    id: 207,
    name_ar: "تنورة Anewsta مطرزة بقصة واسعة على شكل حرف إيه",
    name_en:
      "Anewsta Elaire Women's Elegant Embroidered Flared Skirt, A-Line Skirt, Street Style Skirt, Autumn/Winter",
    price: 39.66,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/07/31/e1/1753954917446461eff71a8bf94779cef8e748a870_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afa08aef5n9?ismg_ol=2L6X15sihUe_01_KOC-C",
  },
  {
    id: 208,
    name_ar: "تنورة MOTF شتوية من التويد مع حزام",
    name_en: "MOTF PREMIUM WOMEN'S AUTUMN/WINTER WOOL TWEED SKIRT WITH BELT",
    price: 36.7,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026102714763/0d91fb9c593f4083698bc4da8b47e45040c7577b80eb29137680a6e3884f318e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afa63eojbe9?ismg_ol=0hM8wytRXJ2_01_KOC-C",
  },
  {
    id: 209,
    name_ar: "تنورة MOTF دانتيل سوداء وبيضاء بخصر عالٍ وقصة ضيقة",
    name_en:
      "MOTF PREMIUM ELEGANT VINTAGE LUXURY CHIC BLACK & WHITE CONTRAST WATER-SOLUBLE POSITIONED LACE, SEGMENTED LAYERED HOLLOW FLORAL LACE PATCHWORK, WAVY SHELL LACE TRIM, HIGH WAIST FITTED BODYCON LACE SKIRT FOR EVENING PARTY, DATE, COMMUTE, ELEGANT WOMEN'S SKIRT",
    price: 36.7,
    image:
      "https://img.ltwebstatic.com/images3_pi/2023/11/29/f6/170124415888f5c228076046c34a33ec0a37f6ed78.png",
    url: "https://onelink.shein.com/63/6afa6v144325?ismg_ol=6DW2nrCBGnQ_01_KOC-C",
  },
  {
    id: 210,
    name_ar: "تنورة MOTF واسعة بنقشة مربعات وقصة انسيابية محددة الخصر",
    name_en:
      "MOTF PREMIUM VINTAGE PLAID FASHION WAIST-CINCHING SLIMMING DRAPE A-LINE FULL SKIRT",
    price: 36.7,
    image:
      "https://img.ltwebstatic.com/images3_pi/2023/11/29/f6/170124415888f5c228076046c34a33ec0a37f6ed78.png",
    url: "https://onelink.shein.com/63/6afa7qllwymi?ismg_ol=HPIZfc9FV47_01_KOC-C",
  },
  {
    id: 211,
    name_ar: "تنورة ميدي بيج بطبقات وشراشيب أنيقة للنساء",
    name_en:
      "Anewsta Women's New Spring/Summer Beige Layered Tassel Elegant Midi Skirt, Flattering, Elegant, Formal, Party, Chic, Work, Graduation, Wedding",
    price: 36.46,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026100923241/6870db4e576245a98ee5d2092718e4d8d823cbd142569958d59d86e81b2246f1_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afa9pmqwndt?ismg_ol=302mrlDWRHU_01_KOC-C",
  },
  {
    id: 212,
    name_ar: "تنورة طويلة بنفسجية بكسرات وحافة مكشكشة من الشيفون",
    name_en:
      "Anewsta Elegant Fashion High Waist Pleated Purple Chiffon Ruffle Hem Long Skirt For Women, Party, New Year, Party, Wedding, Elegant, Chic, Stylish, Spring, Summer, Valentine",
    price: 36.27,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611142510/1404406ebb0d1184bcbda251fbe7d1c402a9ef5587092b170a56f4e1df9cbe22_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afaat3c81b6?ismg_ol=JJgApRA2RST_01_KOC-C",
  },
  {
    id: 213,
    name_ar: "تنورة نسائية بكسرات من MOTF لموسم الخريف والشتاء",
    name_en: "MOTF PREMIUM WOMEN'S PLEATED SKIRT, AUTUMN/WINTER",
    price: 36.23,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610220516/4d24f78b097533c97221b1e47df7e94f3d23008476f3634ad9bb01eda671e1c6_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afabyj01ca0?ismg_ol=7YDRAFqsjAA_01_KOC-C",
  },
  {
    id: 214,
    name_ar: "تنورة يومية من MOTF بحافة غير متماثلة وإبزيم معدني",
    name_en:
      "MOTF PREMIUM WOMEN'S CASUAL COMMUTER ASYMMETRIC HEM METAL BUCKLE DECOR SKIRT",
    price: 36.23,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/09/24/5b/17902286571bdc3584bddc38b9c9842e688a9c4c63_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afad00kq8bx?ismg_ol=25ispmctvJg_01_KOC-C",
  },
  {
    id: 215,
    name_ar: "تنورة نسائية من MOTF بتصميم شراشيب أنيق",
    name_en: "MOTF PREMIUM WOMEN'S TASSEL DESIGN FASHION VERSATILE SKIRT",
    price: 36.23,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026102918187/ae95036ced2359a4b6ae13c030c8e6a01d0890b7e0511c63c1154dad1c2b2dd5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afae5g8tda4?ismg_ol=9LZJnlrKD6t_01_KOC-C",
  },
  {
    id: 216,
    name_ar: "تنورة ذهبية من MOTF مزينة بترتر وشراشيب للحفلات",
    name_en: "MOTF PREMIUM WOMEN'S GOLD SEQUIN FRINGE SKIRT, FOR WINTER PARTY",
    price: 36.23,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/09/26/75/1758891383c9633f6222fba6417f76bf258a9a20f5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afago7nq26s?ismg_ol=8TPU1jDCgNg_01_KOC-C",
  },
  {
    id: 217,
    name_ar: "تنورة طويلة من MOTF بتصميم بارز لموسم الخريف والشتاء",
    name_en: "MOTF PREMIUM WOMEN'S TEXTURED DESIGN LONG SKIRT, AUTUMN/WINTER",
    price: 36.22,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/12/01/00/17645913500947faad92ea86c31d36e9b953a0a8b3_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afahvmcotr1?ismg_ol=0SMR9YJuwkG_01_KOC-C",
  },
  {
    id: 218,
    name_ar: "تنورة ميدي بنية قهوائية بقصة واسعة وخصر مرتفع",
    name_en:
      "Aflion Women's Fall Winter Coffee Brown Midi A Line Flared Skirt, High Waist Long Skirt With Hem Flare For Office, Date And Christmas",
    price: 36.13,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/27/31/17957586510f76a1aff6886fd40bf8065b44bbd89f_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afajev6wndu?ismg_ol=IE4QScZ3KvK_01_KOC-C",
  },
  {
    id: 219,
    name_ar: "تنورة من MOTF بتطريز زهور ودانتيل متباين",
    name_en: "MOTF PREMIUM EMBROIDERY FLOWER CONTRAST LACE SKIRT",
    price: 35.86,
    image:
      "https://img.ltwebstatic.com/images3_pi/2025/02/21/03/1740120968e9e8d2dbb1a8cee1293b948df47bdbad_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afan8zd8n7p?ismg_ol=Ha9ZdwfDHVm_01_KOC-C",
  },
  {
    id: 220,
    name_ar: "تنورة طويلة بنية داكنة من الجلد الصناعي بتصميم عقدة",
    name_en:
      "Anewsta Women's Winter Dark Brown PU Leather Tie Design Skirt, Fashion Versatile Elegant Office Commute Going Out Chic Casual Long Skirt Modern Style",
    price: 35.45,
    image:
      "https://img.ltwebstatic.com/images3_ps1/2024/06/03/b7/17173946081b1c01c09b48137ba6d89a72038f313c.png",
    url: "https://onelink.shein.com/63/6afaraznkpd0?ismg_ol=3cjXtQwVdkM_01_KOC-C",
  },
  {
    id: 221,
    name_ar: "تنورة أنيقة مطرزة بقصة إيه لاين للمناسبات",
    name_en:
      "Anewsta Women's Autumn/Winter Elegant Casual Vintage Embroidered A-Line Skirt, Suitable For Wedding Guest, Party, Ceremony, Vacation, Daily Wear, Gathering, Outing",
    price: 33.45,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026102723786/011fd3c632bf7573d7b3454d8c5f08a485443e0ba3baa14e7f177caf744c8775_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afasegabcyk?ismg_ol=EcniTZUAKr7_01_KOC-C",
  },
  {
    id: 222,
    name_ar: "تنورة شبكية من MOTF بنقشة زهور وتزيين بالخرز",
    name_en: "MOTF PREMIUM MESH FLORAL PATTERN BEADED SKIRT",
    price: 34.92,
    image:
      "https://img.ltwebstatic.com/images3_pi/2024/12/02/0d/17331315205fa9d742dc54d3f650abf3c0731add70_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afatbzt0kfm?ismg_ol=JzBEo9WavDM_01_KOC-C",
  },
  {
    id: 223,
    name_ar: "تنورة رمادية مربعة النقوش بخصر مرتفع وحزامين",
    name_en:
      "Anewsta Essential Grey Fine Plaid High-Waist Full Skirt, Vintage Preppy 90's Themed Double Belt Waist, Draped A-Line Mid-Length Commuter Elegant Work Everyday Fall",
    price: 34.89,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611187087/423ddc158b6bbc3a1b62ee8205ae1d11b38639effc83ebb6f104abc3d299c227_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afau5l8zegx?ismg_ol=DWhO5r28Sqn_01_KOC-C",
  },
  {
    id: 224,
    name_ar: "تنورة طويلة بطبقات وكشكش وحافة غير متماثلة",
    name_en:
      "Vuslat Women's Winter Fashion Asymmetrical Hem Layered Ruffle High Waist Flare Long Skirt For Evening, Commute, New Year, Christmas, Party",
    price: 34.82,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/07/27/c5/1785145295e738fa5bce3e637aa457c0e0f13984bd_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afav15r8fm6?ismg_ol=KoeS9F10Y2X_01_KOC-C",
  },
  {
    id: 225,
    name_ar: "تنورة إيه لاين بتطريز أوراق مثقبة وحزام جلدي",
    name_en:
      "Anewsta Women's New Vintage Elegant Leaf Hollow Embroidery Heavy Work Carved A-Line Skirt With Matching Leather Belt Decor, Suitable For Autumn/Winter Commute, Daily Wear, Date, Party, Gathering, Vacation",
    price: 34.75,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026111123276/c67a287d8aca218aca0dae96da72f43eab441d016de9950caa3170145925016f_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afavur7x992?ismg_ol=ADCrGlOjI4Q_01_KOC-C",
  },
  {
    id: 226,
    name_ar: "تنورة طويلة مستقيمة بخصر مرتفع وكسرات غير متماثلة",
    name_en:
      "Anewsta Tall Women's New Urban Chic Professional Commuter Versatile Asymmetrical Pleated High Waist Straight Long Skirt For Tall Women",
    price: 34.24,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2025/09/09/89/1757401415165b25aa6fe54f0338ec8caef6a29634_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afb1084if08?ismg_ol=AK6llP0mLqp_01_KOC-C",
  },
  {
    id: 227,
    name_ar: "تنورة تويد شتوية بنقشة مربعات وحافة بشرّابات من MOTF",
    name_en:
      "MOTF PREMIUM WOMEN'S AUTUMN/WINTER PLAID TWEED SKIRT WITH TASSEL HEM",
    price: 34.21,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026082823511/91aeddaa9e6b287e762314b059af3f63fe5ec24388b0d59494eb66069bf5e741_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afb1vslv52k?ismg_ol=Kagv2xJgWeO_01_KOC-C",
  },
  {
    id: 228,
    name_ar: "تنورة شيفون وتويد بتفاصيل قماشية وحواف مزينة بشرائط من MOTF",
    name_en:
      "MOTF PREMIUM WOMEN'S AUTUMN/WINTER BLEND & CHIFFON PATCHWORK SKIRT WITH RIBBON TRIM",
    price: 34.21,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS2026102914190/d1c17f41ac04575b98aa27a67d5409fffb63a72bdba241755af693f1fd09f51e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afb2tc5ps89?ismg_ol=2vDGNUM2XuA_01_KOC-C",
  },
  {
    id: 229,
    name_ar: "تنورة نسائية بصبغة متدرجة لإطلالة يومية من ZEYLAH",
    name_en:
      "ZEYLAH Women's Casual Versatile Tie-Dye Skirt, Suitable For Dates, Vacations And Outings",
    price: 34.21,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/02/13/a5/177097047154841172ce65a7689628b76b43cb2044_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afb3kyksztn?ismg_ol=GtNYiGH0Jbw_01_KOC-C",
  },
  {
    id: 230,
    name_ar: "تنورة نسائية أنيقة بطبعة زهور وتفاصيل دانتيل من ZEYLAH",
    name_en: "ZEYLAH Women's Floral Print Elegant Lace Skirt",
    price: 34.21,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/02/13/24/1770970363a1423398e7547f9a9b697eb9599d5a37_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afb4cl0vbk3?ismg_ol=H6DSSgOagYT_01_KOC-C",
  },
  {
    id: 231,
    name_ar: "تنورة جينز زرقاء بإبزيم زخرفي من Anewsta",
    name_en:
      "Anewsta Women's Fashion New Gorgeous Decorative Buckle Blue Jeans Skirt",
    price: 33.45,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202610030650/3c1f9358aa6ea446a5021a8ac846449eb5a3ea0ea33619b0c2e00b8722c9afd5_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afba5qat4zx?ismg_ol=8T1hTrKVnrk_01_KOC-C",
  },
  {
    id: 232,
    name_ar: "تنورة شتوية طويلة ضيقة بقصة أنيقة للإطلالات اليومية",
    name_en:
      "Elegant Casual Romantic Commute Daily Date Long Bodycon Skirt Winter, Casual Outfit For Women, Elegant Skirt Women, Going Out",
    price: 32.43,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/05/ff/179380931316e4d35ce6c461d5ffe39bc15b75dae8_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afbccnj3lsj?ismg_ol=EkAYMgeVrdD_01_KOC-C",
  },
  {
    id: 233,
    name_ar: "تنورة سوداء سادة أنيقة للاستخدام اليومي والعمل من ATUI Studio",
    name_en:
      "ATUI Studio Women's Solid Color Casual Elegant Versatile Daily Wear Skirt Brunch Office Party Work Party Tea Party Office Work Black Fall",
    price: 31.45,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202608199254/8a7f48d5266a78c6de2fe38927c6b433a0aba5311f5a0c8d003876ac2d28d07f_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afbidoxpd8a?ismg_ol=ETkfMxAVWc2_01_KOC-C",
  },
  {
    id: 234,
    name_ar: "تنورة صيفية مطرزة بفتحة جانبية من Anewsta",
    name_en:
      "Anewsta Women's New Fashion Summer Heavy Embroidery Slimming Design Split Skirt",
    price: 31.19,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202609272243/a5cd38d4c2f078d62529e24fe6c003a83547992f5f7813e4b34d9463ed768ccc_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afbjywtr8ew?ismg_ol=E9NyUL2i4W5_01_KOC-C",
  },
  {
    id: 235,
    name_ar: "تنورة مستقيمة سادة بفتحة عند الحافة من MOTF",
    name_en:
      "MOTF PREMIUM WOMEN'S SOLID COLOR STRAIGHT SKIRT WITH SLIT HEM, NO BELT",
    price: 30.12,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/09/02/3c/1788329312575c682037c0eda87aa060327a99eccd_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afbqnmlpnjm?ismg_ol=KR7LKrMxhCj_01_KOC-C",
  },
  {
    id: 236,
    name_ar: "تنورة سهرة وردية بطبقات وتطريز خرزي وأكمام مزينة بشراشيب",
    name_en:
      "Glamrae Elegant Sparkly Diamond Beaded Sequin Embroidered Tassel Sleeve Patchwork Elastic Knit Swimsuit Ruched Mermaid Skirt Fall New Year Blush Pink",
    price: 93.91,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202609091758/e0cd2ccc821d90b81eabb51f3d8f9e373654b306efabff0bd9c0f2ae17009190_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af34zpydxfc?ismg_ol=6EfJqzhfkn5_01_KOC-C",
  },
  // ---------- 👠 الأحذية والبوتات (6) ----------
  {
    id: 237,
    name_ar: "منظم أحذية دوار بسبع طبقات وقاعدة ثابتة",
    name_en:
      "7-Tier Rotating Shoe Rack, Revolving Shoe Storage Organizer, Freestanding Spinning Shoe Tower, Space Saving 360° Rotation Shoe Holder For Entryway, Closet, Bedroom, Holds Multiple Pairs Of Shoes, Stable Base, Home Shoe Display Storage Stand",
    price: 163.07,
    image:
      "https://img.ltwebstatic.com/v4/j/pi/2026/08/21/37/1787291454eb057077e1aeb95f6f9dfa7f4796130e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af2c1xnuo1r?ismg_ol=5RjXjqSZNhS_01_KOC-C",
  },
  {
    id: 238,
    name_ar: "حذاء رياضي Nike AIR ZOOM 2K أسود وأبيض بتصميم رجعي",
    name_en:
      "Nike AIR ZOOM 2K Black & White Panda Color Premium Retro Chunky Sneakers, Lightweight Casual Sport Shoes",
    price: 67.89,
    image:
      "https://img.ltwebstatic.com/v4/p/spmp/2026/09/29/35/179066601268c439b0ef6f595f4af8be33dc7f8066_thumbnail_405x552.png",
    url: "https://onelink.shein.com/63/6af3u3e3z234?ismg_ol=KRkf9nTSbl8_01_KOC-C",
  },
  {
    id: 239,
    name_ar: "حذاء رياضي نسائي Nike Vomero 5 كلاسيكي",
    name_en:
      "NIKE New Vomero 5 Women's Classic Durable Athletic Shoes HF6998-600",
    price: 65.33,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/06/13/65/17813211723d793d522eb69080960b24eae8346565_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af40w1ye0kl?ismg_ol=A7ivZ5KGPWP_01_KOC-C",
  },
  {
    id: 240,
    name_ar: "حذاء جري نسائي Adidas بشبك مسامي",
    name_en:
      "Adidas Women's Running Shoes Official Authentic New Breathable Mesh Casual Sports Shoes IH6041",
    price: 62.03,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/08/d4/1791462847962fee7aadee80f6bcab622e5be7dd70_square_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4fku929zn?ismg_ol=2HxN4QXlEIR_01_KOC-C",
  },
  {
    id: 241,
    name_ar: "حذاء Nike Uplift SC نسائي منخفض الساق",
    name_en:
      "Women's W NIKE UPLIFT SC Low-Top Athletic Casual Shoes IB2766-606",
    price: 61.89,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/10/35/1791621460935c55179a3e568411dfc1c14389e0b4_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4gidrrhfo?ismg_ol=2CQZddEUR9a_01_KOC-C",
  },
  {
    id: 242,
    name_ar: "زوج أحذية تزلج رباعية بعجلات مزدوجة ورباط علوي",
    name_en:
      "1 Pair Sports Double-Row Roller Skates, Lace-Up Four-Wheel Roller Skates, Unisex PU High-Top Sports Shoes, Suitable For Indoor And Outdoor",
    price: 51.4,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/06/15/8e/17815195744d1b4f06d7bcf229566828b29ee64b9b_square_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af5vp8m8qwv?ismg_ol=0Ht0r0sIdHz_01_KOC-C",
  },
  // ---------- 👜 الحقائب (2) ----------
  {
    id: 243,
    name_ar: "أقراط فضة إسترلينية من Besthing مرصعة بمويسانايت",
    name_en:
      "Besthing 1 Pair S925 Sterling Silver 2.868CT Moissanite Trapezoid Baguette Inlaid Earrings, Luxury High-End Style For Wedding, Evening Party, Anniversary Wear",
    price: 42.38,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/11/02/26/1793608383b2b766a93cc6ea2ff29291d324c85000_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8gxg7a8h8?ismg_ol=BJHwuEa7Pbl_01_KOC-C",
  },
  {
    id: 244,
    name_ar: "حقيبة كتف كروس بطبعة من Michael Kors بلون الفانيليا",
    name_en:
      "Michael Kors Jet Set Travel Printed Women's Shoulder Crossbody Bag 35F1GTVC6B VANILLA",
    price: 81.28,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/02/13/4f/1770947976019d262b837020f8ea195216f1e45f5f_square_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3d5pkw360?ismg_ol=Be2PPrlt7QO_01_KOC-C",
  },
  // ---------- 💍 المجوهرات (5) ----------
  {
    id: 245,
    name_ar: "طقم مجوهرات من خمس قطع بأحجار زرقاء ووردية ملونة",
    name_en:
      "5pcs/1Set Luxury Blue Turquoise And Pink Red Cubic Zirconia Colorful Gemstone Jewelry Set,Ladies Party/Wedding/Banquet",
    price: 44.26,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/22/42/1790054290ac6af6d8762ac5ee92d4821426138e51_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af7vlx6qq1a?ismg_ol=3hvg0l36F8w_01_KOC-C",
  },
  {
    id: 246,
    name_ar: "Fossil FTW5020 ساعة هجينة نسائية بسوار فضي مقاومة للماء",
    name_en:
      "Fossil FTW5020 Women's Hybrid Smart Watch, Silver Stainless Steel Bracelet, 5ATM Water Resistant Jacqueline Smart Ladies Watch Christmas Gift",
    price: 110.83,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/41/1784087901c873cb4b66cdd0e0c835183caa70be00.png",
    url: "https://onelink.shein.com/63/6afcpam3yma4?ismg_ol=BEyKtbbQD5m_01_KOC-C",
  },
  {
    id: 247,
    name_ar: "سوار نسائي من الفضة الإسترلينية بمويسانيت بتصميم هندسي",
    name_en:
      "1pc Luxury Minimalist High-End S925 Sterling Silver Inlaid 3.7CT/3.9CT Moissanite Trapezoid Bar Spacer Tennis Bracelet For Women, Commuting, Dating, Anniversary, Birthday, Party, Holiday Gift Jewelry",
    price: 100.2,
    image:
      "https://img.ltwebstatic.com/v4/p/spmp/2026/09/04/bf/178850818950bae4ab855914ee67db9699ea098044_thumbnail_405x552.png",
    url: "https://onelink.shein.com/63/6af33me7ajk0?ismg_ol=9RyaP8KWAvS_01_KOC-C",
  },
  {
    id: 248,
    name_ar: "خاتم نسائي من الفضة الإسترلينية بمويسانيت عيار 4.5 قيراط",
    name_en:
      "1 Stunning Women's 925 Sterling Silver 4.5ct Moissanite Ring, Perfect Gift For Wedding, Proposal, Anniversary, Valentine's Day, Birthday & Halloween",
    price: 69.29,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/10/2a/17890412737347b145862d9ffe05fc100f4e472aee_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af3o0dp6ybn?ismg_ol=67BKmWeMv7x_01_KOC-C",
  },
  {
    id: 249,
    name_ar: "زوج أقراط فضية مرصعة بالموسانايت متعددة الأشكال عيار S925",
    name_en:
      "1 Pair Heavy-Duty Luxurious S925 Silver 9.2CT Multi-Shape Moissanite Stud Earrings For Women, Wedding, Bridal, Evening Gala, Engagement Ceremony Matching Earrings",
    price: 49.48,
    image:
      "https://onelink.shein.com/63/6af6b9le8bw7?ismg_ol=LJJwap1o4Be_01_KOC-Chttps://img.ltwebstatic.com/v4/p/spmp/2026/09/28/2a/1790574635e122550d3945ac42313b70acaec42386_thumbnail_405x552.png",
    url: "https://onelink.shein.com/63/6af6b9le8bw7?ismg_ol=LJJwap1o4Be_01_KOC-Chttps://img.ltwebstatic.com/v4/p/spmp/2026/09/28/2a/1790574635e122550d3945ac42313b70acaec42386_thumbnail_405x552.png",
  },
  // ---------- ⌚ الساعات (22) ----------
  {
    id: 250,
    name_ar: "Huawei Band 11 ساعة ذكية بشاشة AMOLED ومراقبة صحية واتصال NFC",
    name_en:
      'Huawei Band 11 NFC Version Smartwatch, Unlocked | New Model Launched In March 2026 | Emotional Health Assistant, Multi-Dimensional Emotion Monitoring | 1.62" AMOLED Large Display | Up To 14 Days Ultra-Long Battery Life | NFC Convenient Payment | 8.99mm Ultra-Thin Smart Fitness Tracker | Heart Rate, Blood Oxygen, Sleep Monitoring | 100+ Sport Modes | Bluetooth Calling',
    price: 95.42,
    image:
      "https://img.ltwebstatic.com/v4/p/spmp/2026/04/13/04/1776050031cb94ba8ff1596b034ca79733ce01f377_squfix_thumbnail_405x552.png",
    url: "https://onelink.shein.com/63/6afcq66lrhwk?ismg_ol=5pKtxpSPg3T_01_KOC-C",
  },
  {
    id: 251,
    name_ar:
      "Lenovo W102 ساعة ذكية بشاشة AMOLED ومكالمات وقياس المؤشرات الصحية",
    name_en:
      "Lenovo Fitness Smartwatch 1.32 Inch AMOLED Touch Display Bluetooth Call 70 Plus Workout Modes Heart Rate SpO2 Sleep Tracking IP68 Waterproof Offline Dual Payment Marble Silver Obsidian Gold, W102",
    price: 94.0,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/14/41/178402532178bcbbf45e702fc3dd58ae7bdedd2e64.png",
    url: "https://onelink.shein.com/63/6afcqxt1sf45?ismg_ol=ADv741Zo0Fk_01_KOC-C",
  },
  {
    id: 252,
    name_ar: "Orient ساعة نسائية كوارتز سوداء بسوار مطاطي للاستخدام اليومي",
    name_en:
      "Orient Women's Watch Black Minimalist Quartz Wristwatch Black Rubber Strap Design Casual Sports Style Versatile Daily Wear Watch Christmas Gift",
    price: 64.77,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/cc/1784088722adc19e9e67a5c9ba61cd7299892c7e82.png",
    url: "https://onelink.shein.com/63/6afcsmyztytm?ismg_ol=B1rNP97hIc2_01_KOC-C",
  },
  {
    id: 253,
    name_ar: "Microwear GTX21 ساعة ذكية مستديرة بشاشة AMOLED ومكالمات لاسلكية",
    name_en:
      'Microwear 1.32" Round AMOLED Smart Watch Aluminium Case Wireless Call 110 Sports Modes Heart Rate Tracking,"AMOLED Round; Aluminium; 110 Sports; Long Battery; Wireless Call (GTX21)',
    price: 58.45,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/02/10/71/1770713513e1ed8330f9cd2453f9ea0693912e7ce4.png",
    url: "https://onelink.shein.com/63/6afctqfn0rzg?ismg_ol=Dx3UEitiEah_01_KOC-C",
  },
  {
    id: 254,
    name_ar: "D8 ساعة ذكية نسائية مستديرة تدعم المكالمات ومراقبة النوم",
    name_en:
      "D8 Smart Watch For Women, (Answer/Make Calls), Smartwatch For Android And IOS Phones 1.27' Display,100+ Sport Modes IP67 Pedometer Sleep Monitor, Calories, Round Watch,Best Gifts",
    price: 57.74,
    image:
      "https://img.ltwebstatic.com/images3_spmp/2024/11/26/0f/173260145099ae9e94378fb63276c4f5e9177c4dd0_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afcuvv9wdc1?ismg_ol=BCtIpAgNuNn_01_KOC-C",
  },
  {
    id: 255,
    name_ar: "HONOR CHOICE Watch 2i ساعة ذكية بشاشة AMOLED ومكالمات بلوتوث",
    name_en:
      'HONOR CHOICE Watch 2i Smart Watch,1.85" AMOLED Display,Bluetooth Calling,IP68 Waterproof,14‑Day Battery,109+ Sports Modes,24H Health Fitness Tracker For Android IOS',
    price: 46.31,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/14/13/1784018359d52ffbf8c5ff12521b4ab86676592d5f.png",
    url: "https://onelink.shein.com/63/6afcwwvem8xa?ismg_ol=JwDsXEG6IgV_01_KOC-C",
  },
  {
    id: 256,
    name_ar:
      "Lenovo ThinkPlus BD1860 ساعة ذكية بشاشة AMOLED كبيرة ومراقبة صحية",
    name_en:
      "Lenovo ThinkPlus Smartwatch | Zinc Alloy Body + 2.13-Inch AMOLED Large Screen, BD1860 Precise Heart Rate & Blood Oxygen, 68 Sports Modes + NFC Access Control & Payment, IP67 Waterproof Long Battery Life",
    price: 45.81,
    image:
      "https://img.ltwebstatic.com/v4/p/spmp/2026/08/28/d8/17879020464b59d148f1b7546ac374f6ea17dd0038_thumbnail_405x552.png",
    url: "https://onelink.shein.com/63/6afcxyd0ozyt?ismg_ol=35BheOlDF0M_01_KOC-C",
  },
  {
    id: 257,
    name_ar: "Emporio Armani AR11537 ساعة نسائية بلونين",
    name_en: "Emporio Armani Women's Two-Tone Watch AR11537",
    price: 265.15,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/51/1784087775dfe27859fb49b13f3193e8eef93ec49a.png",
    url: "https://onelink.shein.com/63/6afcyxvki9dt?ismg_ol=F5ZjUlTMRcl_01_KOC-C",
  },
  {
    id: 258,
    name_ar:
      "ORIENT ساعة نسائية ميكانيكية أوتوماتيكية بسوار فولاذي ومينا بيضاء",
    name_en:
      "ORIENT Women's Automatic Mechanical Watch Classic Two-Tone Steel Band White Dial, Date Function Elegant Commuter Women's Watch Gift",
    price: 259.87,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/cc/1784088722adc19e9e67a5c9ba61cd7299892c7e82.png",
    url: "https://onelink.shein.com/63/6afd0f5erguk?ismg_ol=1EmSJONPQwi_01_KOC-C",
  },
  {
    id: 259,
    name_ar: "Emporio Armani AR11523 ساعة نسائية بثلاثة عقارب",
    name_en: "Emporio Armani Women's Three-Hand Watch AR11523",
    price: 253.97,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/51/1784087775dfe27859fb49b13f3193e8eef93ec49a.png",
    url: "https://onelink.shein.com/63/6afd1coxgoc6?ismg_ol=19g12qiyFXu_01_KOC-C",
  },
  {
    id: 260,
    name_ar:
      "Casio SHEEN SHS-C110CGL-7AUPFH ساعة كوارتز نسائية بإطار ذهبي وردي",
    name_en:
      "Casio SHEEN SHS-C110CGL-7AUPFH Women's Quartz Watch, Round Rose Gold Bezel, Light Floral Dial, 30m Water Resistant Cute Formal Women's Wristwatch",
    price: 217.5,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/51/1784087775dfe27859fb49b13f3193e8eef93ec49a.png",
    url: "https://onelink.shein.com/63/6afd2zvv21q7?ismg_ol=BP2bGIxkwDg_01_KOC-C",
  },
  {
    id: 261,
    name_ar: "ORIENT ساعة نسائية أوتوماتيكية بهيكل ذهبي وردي ومينا سوداء",
    name_en:
      "ORIENT Oriental Double Lion Automatic Mechanical Women's Watch, Rose Gold Case, Black Dial, Skeleton Movement, Roman Numerals, Black Embossed Leather Strap, Business Women's Wristwatch, PU Strap, Niche Luxury Fashion Quartz Watch",
    price: 208.17,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/cc/1784088722adc19e9e67a5c9ba61cd7299892c7e82.png",
    url: "https://onelink.shein.com/63/6afd43chb57l?ismg_ol=Ca4RGmT32ul_01_KOC-C",
  },
  {
    id: 262,
    name_ar:
      "Emporio Armani AR11356 ساعة كوارتز نسائية بإطار ذهبي وردي وسوار جلدي أسود",
    name_en:
      "Emporio Armani Women's ROSA Series Quartz Watch AR11356, Rose Gold Case, Crystal-Studded Bezel, White Mother Of Pearl Dial, Roman Numeral Markers, Black Genuine Leather Strap, Luxury Women's Watch",
    price: 187.52,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/51/1784087775dfe27859fb49b13f3193e8eef93ec49a.png",
    url: "https://onelink.shein.com/63/6afd5ep7iwi5?ismg_ol=12QCIp9DcZV_01_KOC-C",
  },
  {
    id: 263,
    name_ar: "ساعة Armani نسائية بمينا أبيض وحزام جلدي أسود",
    name_en:
      "Armani Women's Quartz Watch Black Leather Strap Rose Gold Case Crystal Bezel White Dial Roman Numeral Slim Elegant Watch Gift For Her Christmas Gift",
    price: 185.48,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/51/1784087775dfe27859fb49b13f3193e8eef93ec49a.png",
    url: "https://onelink.shein.com/63/6afd6m3w9y0m?ismg_ol=DiWLfQMEJuu_01_KOC-C",
  },
  {
    id: 264,
    name_ar: "ساعة Emporio Armani نسائية بمينا لؤلؤي وحزام شبكي ذهبي وردي",
    name_en:
      "Emporio Armani Women's Minimalist Quartz Watch, Rose Gold Steel Mesh Strap, Mother-Of-Pearl Dot Dial, Elegant Commute Wristwatch, Christmas Gift",
    price: 184.31,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/51/1784087775dfe27859fb49b13f3193e8eef93ec49a.png",
    url: "https://onelink.shein.com/63/6afd7zfo3bf8?ismg_ol=AgUkPq3MJcA_01_KOC-C",
  },
  {
    id: 265,
    name_ar: "ساعة Armani بمينا لؤلؤي وألماس وحزام فولاذي متعدد الوصلات",
    name_en:
      "Armani Mother Of Pearl Sparkling Diamond Rose Gold Round Dial, Exquisite Multi-Segment Stainless Steel Strap, Gentle And Elegant Style, Christmas Gift",
    price: 183.11,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/51/1784087775dfe27859fb49b13f3193e8eef93ec49a.png",
    url: "https://onelink.shein.com/63/6afd9sjp0uog?ismg_ol=31UfYEnBdtg_01_KOC-C",
  },
  {
    id: 266,
    name_ar: "ساعة Emporio Armani AR11388 نسائية بمينا صغير وحزام جلدي",
    name_en:
      "EMPORIO ARMANI AR11388 Women's Classic Elegant Small Dial Quartz Dress Watch, Leather Strap Wristwatch, Women's Gift, Christmas Gift",
    price: 181.4,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/51/1784087775dfe27859fb49b13f3193e8eef93ec49a.png",
    url: "https://onelink.shein.com/63/6afdau1986mi?ismg_ol=KE5l8OUGX4Y_01_KOC-C",
  },
  {
    id: 267,
    name_ar: "ساعة GUESS نسائية ذهبية بمينا شمسي وحزام سيليكون أسود",
    name_en:
      "Women's GUESS Slim Round Quartz Watch, Crystal Bezel, Gold Sunray Dial, Soft Black Silicone Strap, Minimalist Casual Dress Ladies Watch Christmas Gift",
    price: 176.4,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/59/17840878021e666f73be546a4d8b4bdfc438d4093e.png",
    url: "https://onelink.shein.com/63/6afdcda4dpwv?ismg_ol=CB5L7xyGp2N_01_KOC-C",
  },
  {
    id: 268,
    name_ar: "ساعة Emporio Armani بمينا أزرق داكن وحزام جلدي كحلي",
    name_en:
      "Women's Emporio Armani Quartz Watch Rose Gold Case Navy Croc Leather Strap Deep Blue Dial Pave Crystal Bezel Elegant Ladies Gift Watch Christmas Gift",
    price: 159.19,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/51/1784087775dfe27859fb49b13f3193e8eef93ec49a.png",
    url: "https://onelink.shein.com/63/6afdeo5f40w9?ismg_ol=61QhXMoksmG_01_KOC-C",
  },
  {
    id: 269,
    name_ar: "ساعة Guess نسائية بمينا مثلثات فضية وحزام جلدي أبيض",
    name_en:
      "Guess Women's W0884L2 Quartz Watch White Leather Strap Silver Glitter Triangle Dial Crystal Bezel Fashion Dress Watch Christmas Gift",
    price: 153.66,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/59/17840878021e666f73be546a4d8b4bdfc438d4093e.png",
    url: "https://onelink.shein.com/63/6afdgn6k3pn3?ismg_ol=71cCY1zpjoq_01_KOC-C",
  },
  {
    id: 270,
    name_ar: "ساعة Guess نسائية متعددة الوظائف بمينا أبيض وحزام جلدي أبيض",
    name_en:
      "Guess Women's Multifunctional Quartz Watch, White Dial, Date Display, White Leather Strap, Luxury Casual Style Personalized Wristwatch",
    price: 129.31,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/59/17840878021e666f73be546a4d8b4bdfc438d4093e.png",
    url: "https://onelink.shein.com/63/6afdiw2ti8ic?ismg_ol=L2ApIU3oHjF_01_KOC-C",
  },
  {
    id: 271,
    name_ar: "ساعة Guess للجنسين بشعار مثلث بارز وحزام سيليكون",
    name_en:
      "Guess Unisex Quartz Watch With Silicone Strap, Solid Color Embossed Triangle Logo Dial, Casual Party Vibrant Fashion Wristwatch, Christmas Gift",
    price: 94.53,
    image:
      "https://img.ltwebstatic.com/v4/p/pics1/2026/07/15/59/17840878021e666f73be546a4d8b4bdfc438d4093e.png",
    url: "https://onelink.shein.com/63/6afdl8x5clcy?ismg_ol=BHFVBKX9OdO_01_KOC-C",
  },
  // ---------- 🌸 العطور (1) ----------
  {
    id: 272,
    name_ar: "تنورة تويد فاخرة بتطريز كثيف من MOTF",
    name_en:
      "MOTF PREMIUM HEAVY EMBROIDERY FRAGRANCE TWEED FASHION ELEGANT LADY EXQUISITE STYLE WOMEN'S SKIRT",
    price: 31.66,
    image:
      "https://img.ltwebstatic.com/v4/j/smartflow/2026/09/22/3e/1790085148eb88f41f126e6f4b504aa3189494f4f0_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afbgmjx5we6?ismg_ol=Dm87pmiOFie_01_KOC-C",
  },
  // ---------- ✨ منتجات أخرى (3) ----------
  {
    id: 273,
    name_ar: "بنطال أسود واسع مبطن حراريًا لفصلي الخريف والشتاء",
    name_en:
      "Anewsta Thickened Thermal Lined Wide Leg Pants, Fall/Winter, Christmas, New Year, Elegant Festive, Luxury, Chic, Casual Party Night Black",
    price: 42.28,
    image:
      "https://img.ltwebstatic.com/v4/j/dps/PS202611031060/24d70435b19dc2ad203a78d4726d9c6c54b3144ad10b68e088895e6a9a65079e_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af8i0wt36gc?ismg_ol=H1CcIwm7r5d_01_KOC-C",
  },
  {
    id: 274,
    name_ar: "Xiaomi سوار ذكي بشاشة AMOLED ومراقبة صحية ونظام GPS مدمج",
    name_en:
      'Xiaomi Smart Fitness Band 1.74" AMOLED Display 21-Day Battery Life Heart Rate Blood Oxygen Sleep HRV Monitoring Built-In GPS 150+ Sports Modes NFC Function Compatible With IOS And Android',
    price: 85.96,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/10/21/96/1792566662e94c830234affae605d9b4d6882cda5c_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6afcrreiysro?ismg_ol=0u7wJfzpmYG_01_KOC-C",
  },
  {
    id: 275,
    name_ar: "رداء منزلي طويل بنقشة الفهد، بياقة واسعة وحزام",
    name_en:
      "Women's Leopard Print Plush Long Bathrobe, Soft Warm Fleece, Fluffy Large Collar, Folded Cuffs, Self-Tie Waist Belt With Pockets, Comfortable Loose Home SPA Robe, Suitable For Autumn/Winter Daily Home Leisure",
    price: 61.1,
    image:
      "https://img.ltwebstatic.com/v4/j/spmp/2026/09/29/97/17906678366219876c616093927b5601eb5ddb245d_thumbnail_405x552.jpg",
    url: "https://onelink.shein.com/63/6af4k6kuivx4?ismg_ol=BZwAaQgR7Ex_01_KOC-C",
  },
  // ---------- فساتين زفاف (19) ----------
  {"id":900000400,"name_ar":"فستان زفاف كتف مفتوح بتطريز وفتحة جانبية","name_en":"Elegant Off-Shoulder Short Sleeve Wedding Dress","price":134.76,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/14/71/17893659638e95ec64b8c0cbf680dea5963c7388eb_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f0d66znwpd?ismg_ol=2WzZuAlu56t_01_KOC-C"},
  {"id":900000401,"name_ar":"فستان زفاف طويل مطرز بالخرز يدوياً","name_en":"Women's Elegant Floor-Length Applique Hand-Beaded Wedding Dress","price":124.42,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/16/ac/17895430669f4baf7cf638a1d69c342084b8288036_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f0g4qnrkor?ismg_ol=8pLJG42WF8z_01_KOC-C"},
  {"id":900000402,"name_ar":"فستان زفاف دانتيل بأكمام طويلة وقصة A","name_en":"Nordiya Elegant A-Line Wedding Dress Long Sleeve Lace Embroidery","price":219.84,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/12/13/f5/1765610363e3ccb00547fb1be57f118131ca437af2.webp","url":"https://onelink.shein.com/62/69f3mem3l9u5?ismg_ol=L0FL7O5jJd9_01_KOC-C"},
  {"id":900000403,"name_ar":"فستان زفاف مطرز بالزهور واللؤلؤ","name_en":"HEARBOBO Vintage Bridal Long Scoop Neck Wedding Dress","price":200.3,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/08/27/b4/17877985175633d7bf253da282c482762b3c3df42d_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f3nvvxngi6?ismg_ol=5npd4tWsWrp_01_KOC-C"},
  {"id":900000404,"name_ar":"فستان زفاف عاجي بترتر وتول","name_en":"Ivory Elegant Long Sleeve Shiny Sequin Tulle Full Skirt Wedding Dress","price":190.24,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/28/73/1790571187c32278fd1a4ca46bf617e8b66a8825d1_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f3p3am3ymf?ismg_ol=H0TiKR5FsYy_01_KOC-C"},
  {"id":900000405,"name_ar":"فستان زفاف دانتيل مطرز بأكمام طويلة","name_en":"Elegant Long Sleeve Round Neck Handmade Beaded Applique Puff Skirt Wedding Dress","price":168.4,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/11/08/10/1794145774a190a5478448db95960f4de93f79ca86.webp","url":"https://onelink.shein.com/62/69f3rvx6urgh?ismg_ol=JuTJr2mW8I2_01_KOC-C"},
  {"id":900000406,"name_ar":"فستان زفاف دانتيل بأكمام طويلة وظهر مفتوح","name_en":"Women's Elegant Long Sleeve Beaded Lace Bridal Gown","price":162.67,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/12/cd/17917956146798abc3accf9bbb47acbc56481ba018_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f3tj4493wo?ismg_ol=5SQjh4uXyvn_01_KOC-C"},
  {"id":49247863,"name_ar":"فستان زفاف","name_en":"Glamorous Off-Shoulder Long Sleeve Women's Vintage White Mermaid Wedding Dress W","price":239.84,"image":"https://img.ltwebstatic.com/images3_spmp/2024/10/18/58/17292295828084800656947ec56da48dc080f0b98e_thumbnail_405x552.jpg","url":"https://www.shein.com/Glamorous-Off-Shoulder-Long-Sleeve-Women-s-Vintage-White-Mermaid-Wedding-Dress-With-Intricate-Lace-Embroidery-Detail-Elegant-Bridal-Gown-p-49247863.html"},
  {"id":900000001,"name_ar":"فستان زفاف دانتيل بحمالات رفيعة","name_en":"Nordiya Elegant Spaghetti Strap Lace Wedding Dress","price":205.25,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/24/54/1790240659d3c3a0b9462ee39fb071828a5ae6aadd.webp","url":"https://onelink.shein.com/60/68efhevdb0he?ismg_ol=AoqVWlWuHKm_01_KOC-C"},
  {"id":900000003,"name_ar":"فستان زفاف دانتيل رومانسي بظهر مفتوح قصة A","name_en":"Romantic Lace Wedding Dress Backless A-Line","price":175.53,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/13/25/177865659095715f7d6b5790694e12be1ccf919349_square.webp","url":"https://onelink.shein.com/60/68efnjutx5s1?ismg_ol=KJiogrG41f4_01_KOC-C"},
  {"id":900000004,"name_ar":"فستان زفاف كروي عاجي مطرز","name_en":"Elegant Ivory Ball Gown Wedding Dress","price":172.1,"image":"https://img.ltwebstatic.com/v4/p/spmp/2026/10/18/cf/1792320300c82c050127d7101b890e0ba3eb959de2_thumbnail_405x552.png","url":"https://onelink.shein.com/60/68efp71rdm62?ismg_ol=FE64XuI7HOk_01_KOC-C"},
  {"id":900000005,"name_ar":"فستان زفاف كتف مفتوح مطرز بالخرز","name_en":"Elegant Open Shoulder Beaded Tulle Wedding Dress","price":159.84,"image":"https://img.ltwebstatic.com/images3_spmp/2024/11/19/e1/1731998719531a92cce32cce170086f8fe3ca55a7c.webp","url":"https://onelink.shein.com/60/68efqiei28bi?ismg_ol=2LJkxloHTTY_01_KOC-C"},
  {"id":900000046,"name_ar":"فستان زفاف دانتيل أبيض","name_en":"White Lace Wedding Dress","price":82.03,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026090317954/31dd77ca101c9c842054b5671001bb28eb10b1926e174f68382d173dba47513c_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eh7mbg83ob?ismg_ol=FodugYGE2qM_01_KOC-C"},
  {"id":900000303,"name_ar":"صندل زفاف أبيض مزين باللؤلؤ","name_en":"Clariva 11cm White Pearl Bridal Sandals","price":38.91,"image":"https://img.ltwebstatic.com/v4/j/ssms/2025/12/20/57/176623120523b66acd5fe1e8d4ac95a7b4ea490340_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693dmzzjtez0?ismg_ol=HWY5BvEzurT_01_KOC-C"},
  {"id":900000002,"name_ar":"فستان زفاف طويل بأكمام طويلة","name_en":"Elegant Long Formal Gown Wedding Dress Long Sleeves","price":198.0,"image":"https://img.ltwebstatic.com/v4/j/ssms/2025/12/17/07/17659525308ed0644d2a06fa7f9679f82cc6c46b62.webp","url":"https://onelink.shein.com/60/68efmah4ephq?ismg_ol=DRcDkKQOuwG_01_KOC-C"},
  {"id":900000112,"name_ar":"طقم نوم عرائسي","name_en":"bridal lingerie set","price":35.39,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202608150525/ebeff6afeb2039883cd4ac339817f34938ccf38fa6ae0749d2bb0138352b61f3_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ek69xlevif?ismg_ol=ArdxTGAlGR9_01_KOC-C"},
  {"id":459411183,"name_ar":"طقم مجوهرات فاخر 4 قطع زركونيا أسلوب دبي","name_en":"4pcs Sparkling Zirconia Bridal Jewelry Set, Middle Eastern Dubai Style Necklace,","price":65.34,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/02/0a/1777692421aee1244ce77e3d2a04020a76bff7f82d_thumbnail_405x552.jpg","url":"https://www.shein.com/4pcs-Sparkling-Zirconia-Bridal-Jewelry-Set-Middle-Eastern-Dubai-Style-Necklace-Earrings-Ring-Bracelet-For-Women-Wedding-p-459411183.html"},
  {"id":500290270,"name_ar":"طقم مجوهرات فاخر 5 قطع مطلي ذهب 18K","name_en":"5pcs 18K Gold Plated Luxury Royal Style Large Geometric Tassel Design Bridal Wed","price":67.43,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/06/09/76/1780968248471f66eb388501a39e881aab6753f12e_thumbnail_405x552.jpg","url":"https://www.shein.com/5pcs-18K-Gold-Plated-Luxury-Royal-Style-Large-Geometric-Tassel-Design-Bridal-Wedding-Set-Handmade-Inlaid-White-Cubic-Zirconia-Includes-Necklace-Bracelet-Earrings-Ring-Suitable-For-Daily-Wear-And-Wedding-Wedding-Anniversary-Gift-High-End-Gift-Box-Packaging-Free-p-500290270.html"},

  // ---------- فساتين سهرة (75) ----------
  {"id":900000225,"name_ar":"فستان مخمل طويل بتصميم فاخر","name_en":"MOTF PREMIUM FRENCH LUXURY ELEGANT FASHION SLIMMING WAIST SEMI-SHEER SEXY VELVET BURNOUT LONG DRESS","price":55.5,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610010781/00df969d65f03619d1f9b77e068249dbbcbc67b5bf33b115f0801c4ad5c6a220_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938mojv8w9p?ismg_ol=IHQlOJawo2l_01_KOC-C"},
  {"id":900000226,"name_ar":"فستان تريكو طويل بأكمام قصيرة","name_en":"MOTF PREMIUM WOMEN'S AUTUMN/WINTER CROCHET WAIST-CINCHING FLARED SHORT SLEEVE LONG KNIT DRESS","price":44.13,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/09/15/ae/178943929845765d8c66e229b807f7fc4399c30e2a_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938pj5h4g7k?ismg_ol=BG7NB1zKAHH_01_KOC-C"},
  {"id":900000240,"name_ar":"فستان حورية البحر أنيق (مقاس كبير)","name_en":"MOTF PREMIUM ELEGANT PLUS WOMEN'S MOCK NECK LONG FLARED SLEEVES MERMAID FORMAL DRESS","price":103.06,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/07/16/a4/17842125235c0c66d99d162d8084ff6abc5bf7feca_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939l5mb43z8?ismg_ol=GwoZxoienmS_01_KOC-C"},
  {"id":900000245,"name_ar":"فستان طويل مزيج بتصميم لامع","name_en":"MOTF PREMIUM AUTUMN/WINTER WOMEN'S 2 IN 1 CINCHED WAIST FLARED TEXTURED MICRO-SHIMMER PATCHWORK LONG DRESS","price":68.18,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610200403/5ca24bb4eac6fbfd5a7888c586b53b43a2dca3aafe6433c5c02e95af18a2200b_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939wtvw33he?ismg_ol=1o6auPMQkTe_01_KOC-C"},
  {"id":900000246,"name_ar":"فستان أنيق بقماش منسدل","name_en":"MOTF PREMIUM FLOWY TEXTURED FABRIC FASHION SLIMMING WAIST ELEGANT ELEGANT WOMEN'S DRESS","price":63.88,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610289544/488633670ab60f49c7ccd06e3def6fd3e01854e734fd3b10ce0a99e04f8154d8_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939z2s5on44?ismg_ol=Kzg7VMi71Qk_01_KOC-C"},
  {"id":900000250,"name_ar":"فستان عربي مطرز بالترتر (مقاس كبير)","name_en":"Al Najma Plus Size Women's Elegant Floral Print Sequin Embroidered Arabic Style Maxi Dress","price":48.5,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/12/04/c5/17648117323430febfa917246eac506dff41d878e2_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693aef8t9etu?ismg_ol=Fk5nvtPP0qJ_01_KOC-C"},
  {"id":900000252,"name_ar":"طقم فستان عربي فاخر (قطعتين)","name_en":"Al Najma 2 Pieces Plus Size Arab Women's Luxury High-End Elegant Lightweight Dress Set","price":45.93,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/04/22/56/1745291558590f8f0394426d7b38a2812b821cca25_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693agu266f6m?ismg_ol=1SmNAvOw323_01_KOC-C"},
  {"id":900000254,"name_ar":"فستان عربي طويل مطرز (مقاس كبير)","name_en":"Al Najma Plus Size Women's Arabic Style Long Dress, Minimalist Embroidered","price":42.9,"image":"https://img.ltwebstatic.com/images3_pi/2025/02/05/b7/17387434748a80112a8ce9978e6796f18cf861bb74_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693ajons19v3?ismg_ol=C2Agd38tHuU_01_KOC-C"},
  {"id":900000255,"name_ar":"فستان عربي بترتر بياقة V","name_en":"Al Najma Plus Size Women V-Neck Sequin Casual Party Arabian Dress","price":42.19,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/09/30/39/179077963453a103a619ef1aafb6103c20f6047554_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693al1zjun8o?ismg_ol=9k28tZEA3ZG_01_KOC-C"},
  {"id":900000256,"name_ar":"فستان مزين بالدانتيل والخرز","name_en":"Al Najma Elegant Lace Trim Beaded Decor Women's Dress","price":41.04,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610109564/7001db0f68f422052e1aaf3c790471917535d96e8c236fbd210b7ef4ca9e58e5_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693am9e8cjzy?ismg_ol=AZJZRUSY2dV_01_KOC-C"},
  {"id":900000258,"name_ar":"فستان عربي طويل بترتر (مقاس كبير)","name_en":"Al Najma Plus Size Women Elegant Sequin Patchwork Long Sleeve Arabic Style Dress","price":38.11,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026101627715/e53e41c8ff740439502f686a2dd136e4029c130869ee4828a4ff4d585c2f9731_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693aq5hevle4?ismg_ol=Jcz8aqw0txl_01_KOC-C"},
  {"id":900000260,"name_ar":"قفطان ساتان أنيق بحزام لؤلؤي","name_en":"Al Najma Al-Adha Elegant Satin Solid Color Ribbon Decor Faux Pearl Embroidery Waist Belt Kaftan Dress","price":36.24,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610104399/6224b4639dc2537356f1700b5a5c252ea10e0b6074884c5cc2b2feaa144aff63_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693atnrejyo2?ismg_ol=BfSnzeQGneH_01_KOC-C"},
  {"id":900000264,"name_ar":"فستان عربي مخمل مطرق بياقة","name_en":"Al Najma Women's Velvet Embroidered Collar Arabic Style Dress","price":31.18,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202611119568/91822e782feeabdb672227132ad3faad8c4b07be02473fea698679fdb23281ac_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693b7550a5tz?ismg_ol=8UYSWEeQpA8_01_KOC-C"},
  {"id":900000266,"name_ar":"فستان عربي بأزرار بسيطة","name_en":"Al Najma Women's Minimalist Button Arabian Dress","price":28.25,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026111920850/21014a70b0432037ee0c5d9a1ff4b53b1619d2926f5e53eb55a24e21ceff97dd_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693binhhwa55?ismg_ol=6zMgcdO6G3q_01_KOC-C"},
  {"id":900000269,"name_ar":"فستان زهور ثلاثية الأبعاد (مقاس كبير)","name_en":"Modelyn Plus Size Women Floral 3D Decor Elegant Romantic Cinched Waist A-Line Dress","price":45.04,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/03/12/6a/17733006886aebb5df3f2ce9aa36be6008ebc0ad2e_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693bomjv69gy?ismg_ol=5GAcOASiyjs_01_KOC-C"},
  {"id":900000271,"name_ar":"طقم فستان وعباية مطرز بالخرز","name_en":"Modelyn Beige 2-Piece Set Sequin Beaded 3D Floral Mesh Dress Chiffon Batwing Abaya","price":42.11,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/03/31/36/1774949784c960a29f14d93f3800d36c1dfbe32641_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693brj4i6knf?ismg_ol=003RKY0D3Zq_01_KOC-C"},
  {"id":900000272,"name_ar":"طقم فستان وكارديجان محبوك (مقاس كبير)","name_en":"Modelyn Plus Size Women Solid Color Dress And Long Sleeve Cardigan Casual Knit Set","price":39.17,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/10/14/ba/17919676798aa25dadca80ddfdae926de4eb23e1d1_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693bssi7r4uj?ismg_ol=LM4P8Uba0tW_01_KOC-C"},
  {"id":900000273,"name_ar":"فستان فرنسي طويل محبوك","name_en":"Modelyn Women's Knitted Slim Fit Elegant French Long Dress","price":37.04,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202609042410/147295609054b047f96b591b99c19e8d8dd751a40f2d7d3f864c7a2cd900ecf4_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693bunl9kapq?ismg_ol=DvGEziVpla7_01_KOC-C"},
  {"id":900000275,"name_ar":"فستان ميدي بنقشة زهور (مقاس كبير)","name_en":"Modelyn Plus Size Women Floral Pattern Lantern Sleeve Elegant Cinched Waist Midi Dress","price":36.08,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/07/02/0a/178299731148495097f4b3165d370809728c20efac_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693bx8bpuvji?ismg_ol=B941fmq1gqF_01_KOC-C"},
  {"id":900000278,"name_ar":"فستان دانتيل أنيق بياقة V (مقاس كبير)","name_en":"Modelyn Plus Size Solid Color Lace Patchwork V-Neck Elegant Long Sleeve Dress","price":34.66,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/11/28/0f/1764299512636efe4aab10e755c3f7f17b07a6c269_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693c1k75b21g?ismg_ol=78GL5eEgNhq_01_KOC-C"},
  {"id":900000280,"name_ar":"فستان أخضر زيتي بياقة V","name_en":"Modelyn Lace Trim Army Green Blouse Long Sleeve Cuffed V Neck Pleated Dress","price":34.38,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/10/16/3f/1792140480182bf686b72d848b1ff6b7cc8f21f18d_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693c42ykyfqt?ismg_ol=GElehhiLltK_01_KOC-C"},
  {"id":900000285,"name_ar":"فستان سهرة أحمر عنابي بكشكشة","name_en":"Modelyn Burgundy Red Women's Solid Color Ruffle Ruffle Party Dress","price":31.98,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026102321821/351820e82d127c2e88cc8379e53bd7c420482f79e4ed910e0f613f2e1843961a_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693ccwmk2kgu?ismg_ol=5KuwZpTJiUn_01_KOC-C"},
  {"id":900000288,"name_ar":"فستان حورية البحر بياقة مربعة","name_en":"Modelyn Elegant Square Neck Lace Cinched Waist Mermaid Hem Party Dress","price":28.87,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026101539015/933b277d1bb5b5f4b2ce95c6bcb9e7f57b1c698a2c129f4fa6085bf1d678ae98_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693cjdg7dqv3?ismg_ol=L2ovBvPApm3_01_KOC-C"},
  {"id":900000297,"name_ar":"فستان أنيق بياقة مفتوحة","name_en":"Modelyn Women's Elegant Keyhole Neck Split Sleeve Cinched Waist Dress","price":26.65,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026110619996/2e2a0157ba8b0296c20117008cbbdd19e32499b9121eb9c066f07960f10ad6b8_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693cx6nzqvcw?ismg_ol=LPEt3bJUmQW_01_KOC-C"},
  {"id":167154656,"name_ar":"فستان سهرة أسود قصير مطرز بالخرز","name_en":"Elisanya Gorgeous Design Sense Women Formal Dress Luxury Evening Gown","price":52.64,"image":"https://img.ltwebstatic.com/images3_pi/2024/08/07/11/1722960116ffefa2178e7c7152957b0200a263f5f2_thumbnail_405x552.jpg","url":"https://www.shein.com/Elisanya-Gorgeous-Design-Sense-Women-Formal-Dress-Luxury-Evening-Gown-p-167154656.html"},
  {"id":107085361,"name_ar":"فستان دانتيل فاخر بخصر مفرغ وجلد صناعي","name_en":"MOTF PREMIUM ELEGANT DATE NIGHT FAUX LEATHER PATCHWORK HOLLOW-OUT LACE WAIST MAX","price":53.99,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/06/25/75/1750853143dabf5cb55a208767c3ec8f96f39eea96_thumbnail_405x552.jpg","url":"https://www.shein.com/MOTF-PREMIUM-ELEGANT-DATE-NIGHT-FAUX-LEATHER-PATCHWORK-HOLLOW-OUT-LACE-WAIST-MAXI-DRESS-p-107085361.html"},
  {"id":159187468,"name_ar":"فستان دانتيل (مقاس كبير)","name_en":"Plus Size Women's Breathable Lace Floral Puff Sleeve Dress With Spaghetti Strap,","price":54.37,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/17/6c/178964000622907b8e526d40731371c57861be849e_thumbnail_405x552.jpg","url":"https://www.shein.com/Plus-Size-Women-s-Breathable-Lace-Floral-Puff-Sleeve-Dress-With-Spaghetti-Strap-Elegant-Beaded-Spaghetti-Strap-Tie-Waist-Two-Pieces-Set-Spring-p-159187468.html"},
  {"id":28445789,"name_ar":"فستان كوكتيل ترتر بياقة واقفة وأكمام طويلة","name_en":"LOVE&LEMONADE 1pc Women Stand Collar Long Sleeve Sequin Split Cocktail Dress Ele","price":55.24,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/04/27/ab/17772915762efb0efcb579b65350f96c4bbe5585fc_thumbnail_405x552.jpg","url":"https://www.shein.com/LOVE-LEMONADE-1pc-Women-Stand-Collar-Long-Sleeve-Sequin-Split-Cocktail-Dress-Elegant-Formal-Evening-Prom-Wedding-Guest-Gown-For-Graduation-Dinner-p-28445789.html"},
  {"id":496509515,"name_ar":"فستان ماكسي بظهر مفتوح وربطة عنق","name_en":"New Thin Strap Tie-Up Halter Neck Fitted Ruched Backless Sexy Maxi Dress, Women'","price":55.35,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/06/09/79/178096981893d1573746a860bd3270792ca51e2817_thumbnail_405x552.jpg","url":"https://www.shein.com/New-Thin-Strap-Tie-Up-Halter-Neck-Fitted-Ruched-Backless-Sexy-Maxi-Dress-Women-s-Holiday-Party-Formal-Evening-Gown-p-496509515.html"},
  {"id":224977687,"name_ar":"فستان سهرة ترتر مطرز بياقة V وزهور","name_en":"EVERPRETTY Elegant Sequin Embroidered V-Neck Floral Sequin Gown, Suitable For Fo","price":55.89,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/10/14/e7/1760430480def286ec1c774a4b7e1bde69c1735a02_thumbnail_405x552.jpg","url":"https://www.shein.com/EVERPRETTY-Elegant-Sequin-Embroidered-V-Neck-Floral-Sequin-Gown-Suitable-For-Formal-Occasions-Such-As-Galas-Parties-Wedding-Guests-Formal-And-Semi-Formal-Events-p-224977687.html"},
  {"id":428483039,"name_ar":"فستان مقاس كبير بياقة V مطبوع زهور","name_en":"Anewsta Plus Size Women V-Neck Floral Print Twist Front Summer Vacation Dress","price":57.01,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/03/23/23/177426022484f7638c6068161a6c4fcfef9ad71602_thumbnail_405x552.jpg","url":"https://www.shein.com/Anewsta-Plus-Size-Women-V-Neck-Floral-Print-Twist-Front-Summer-Vacation-Dress-p-428483039.html"},
  {"id":442843049,"name_ar":"فستان سهرة ترتر مقاس كبير مرصع بكثافة","name_en":"Modelyn Plus Size Formal Evening Gown (Heavily Embellished) Evening Gown, Sequin","price":57.19,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/04/24/34/17769956548c3b65725c0fec0ed3257d9cb861dfa1_thumbnail_405x552.jpg","url":"https://www.shein.com/Modelyn-Plus-Size-Formal-Evening-Gown-Heavily-Embellished-Evening-Gown-Sequin-And-Pearl-Cuff-Design-Elegant-Party-Dress-For-Ladies-Dinner-Vacation-p-442843049.html"},
  {"id":480019499,"name_ar":"فستان كورسيه","name_en":"Coquette Corset White Mini Dress, Deep V Neck Puff Long Sleeve, Layered Ruffle C","price":57.19,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/21/b1/1779367459105b6e4942c6c38b099e1d88007b7953_thumbnail_405x552.jpg","url":"https://www.shein.com/Coquette-Corset-White-Mini-Dress-Deep-V-Neck-Puff-Long-Sleeve-Layered-Ruffle-Chiffon-A-Line-Party-Dress-For-Night-Out-Bridal-p-480019499.html"},
  {"id":30116063,"name_ar":"فستان ترتر أمومة كتف واحد بأكمام طويلة","name_en":"Faeriesty Dressalisa Maternity One Shoulder Extra-Long Sleeve Sequin Formal Part","price":58.49,"image":"https://img.ltwebstatic.com/images3_pi/2024/05/14/45/17156913096cde021f8f3d27a18b9b538a4af69360_thumbnail_405x552.jpg","url":"https://www.shein.com/Faeriesty-Dressalisa-Maternity-One-Shoulder-Extra-Long-Sleeve-Sequin-Formal-Party-Dress-p-30116063.html"},
  {"id":566873398,"name_ar":"فستان ميرميد ساتان بدون أكمام بتصميم كورسيه","name_en":"Elegant Sexy Sleeveless Satin Mermaid Long Dress, Corset Design, Embellished Wit","price":58.5,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/16/9a/1789526933b91384f95de21b72434a211b569cedb8_thumbnail_405x552.jpg","url":"https://www.shein.com/Elegant-Sexy-Sleeveless-Satin-Mermaid-Long-Dress-Corset-Design-Embellished-With-Exquisite-Sequin-Applique-Suitable-For-Evening-Party-Date-p-566873398.html"},
  {"id":309647264,"name_ar":"فستان مقاس كبير بني محمر قصة ضيقة ميرميد","name_en":"Anewsta Plus Size Women's Autumn/Winter New Red-Brown Round Neck Fitted Bodycon ","price":59.79,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/11/29/24/176439468926fca51918cf78a98e8f8c7f5a2dce4e_thumbnail_405x552.jpg","url":"https://www.shein.com/Anewsta-Plus-Size-Women-s-Autumn-Winter-New-Red-Brown-Round-Neck-Fitted-Bodycon-Maxi-Fish-Tail-Dress-Suitable-For-Christmas-And-New-Year-p-309647264.html"},
  {"id":25654808,"name_ar":"فستان ترتر أسود بياقة عالية وأكمام فانوس","name_en":"YISIKADO Mock Neck Lantern Sleeve Sequin Formal Dress Black Elegant Long Sleeve ","price":60.44,"image":"https://img.ltwebstatic.com/images3_pi/2023/10/31/b1/1698681951892f043d9bd3eba66e926bd47d8b5fe3_thumbnail_405x552.jpg","url":"https://www.shein.com/YISIKADO-Mock-Neck-Lantern-Sleeve-Sequin-Formal-Dress-Black-Elegant-Long-Sleeve-Prom-Evening-Wedding-Guest-Gown-For-Graduation-Dinner-Party-Dress-Spring-Fall-p-25654808.html"},
  {"id":40206401,"name_ar":"فستان ميرميد مقاس كبير بياقة غير متماثلة","name_en":"Faeriesty Plus Asymmetrical Neck Mermaid Hem Formal Evening Dress, Elegant Prom ","price":60.44,"image":"https://img.ltwebstatic.com/images3_spmp/2024/10/05/c7/17281219071878da9de2e00f392c20bf390c7c3170_thumbnail_405x552.jpg","url":"https://www.shein.com/Faeriesty-Plus-Asymmetrical-Neck-Mermaid-Hem-Formal-Evening-Dress-Elegant-Prom-Dress-For-Wedding-Guest-Graduation-Dinner-p-40206401.html"},
  {"id":350723897,"name_ar":"فستان ترتر مقاس كبير بدون حمالات بفتحة عالية","name_en":"[Random Print] SUPGIR Plus Women's Strapless Sleeveless Sequin Patchwork Sexy Ba","price":63.04,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/12/31/80/176716821494d04bfece5a0333eb5eebec6e013b3e_thumbnail_405x552.jpg","url":"https://www.shein.com/-Random-Print-SUPGIR-Plus-Women-s-Strapless-Sleeveless-Sequin-Patchwork-Sexy-Backless-Bandage-Design-Adjustable-High-Slit-Elegant-Long-Evening-Dress-p-350723897.html"},
  {"id":160621805,"name_ar":"فستان ترتر مقاس كبير بياقة واقفة وأكمام فانوس","name_en":"UNITHORSE Plus Women's Stand Collar Lantern Sleeve Sequin Patchwork Faux Leather","price":64.18,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/12/26/6d/1766739366ad0debe949e8e6acfba608eb570cef8b_thumbnail_405x552.jpg","url":"https://www.shein.com/UNITHORSE-Plus-Women-s-Stand-Collar-Lantern-Sleeve-Sequin-Patchwork-Faux-Leather-Long-Evening-Dress-p-160621805.html"},
  {"id":60077341,"name_ar":"فستان ترتر قصير بدون أكمام مرصع باللؤلؤ","name_en":"Women's Dance Skirt, High-Quality Fashion Halter Neck Sleeveless Sheer Heavy Emb","price":64.92,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/03/30/e4/17432992405aa9e09acf43e948bbcaa6370ca8026e_thumbnail_405x552.jpg","url":"https://www.shein.com/Women-s-Dance-Skirt-High-Quality-Fashion-Halter-Neck-Sleeveless-Sheer-Heavy-Embellished-Pearl-Sequin-Sexy-Bodycon-Mini-Dress-p-60077341.html"},
  {"id":52274808,"name_ar":"فستان طويل بظهر مفتوح وكتف واحد","name_en":"MOEVIO Women's One Shoulder Asymmetrical Crossover Neckline Tulle Backless A-Lin","price":66.29,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/06/04/4e/174900562889a100cf4d8bc853de7002a493557976_thumbnail_405x552.jpg","url":"https://www.shein.com/MOEVIO-Women-s-One-Shoulder-Asymmetrical-Crossover-Neckline-Tulle-Backless-A-Line-Formal-Long-Bridesmaid-Wedding-Guest-Event-Dress-Gown-Elegant-Fall-p-52274808.html"},
  {"id":49047945,"name_ar":"فستان مقاس كبير بياقة مربعة وأكمام فانوس","name_en":"SUPGIR Plus Size Square Neck Lantern Sleeve Fold Pleated Bust Cinched Waist A-Li","price":66.29,"image":"https://img.ltwebstatic.com/images3_spmp/2025/01/15/da/173691214858bae9174084c3e9a7186ebdccca6287_thumbnail_405x552.jpg","url":"https://www.shein.com/SUPGIR-Plus-Size-Square-Neck-Lantern-Sleeve-Fold-Pleated-Bust-Cinched-Waist-A-Line-Floral-Dress-Evening-Gown-Party-Dress-Wedding-Guest-Dress-Formal-Dress-p-49047945.html"},
  {"id":340704765,"name_ar":"فستان سهرة أخضر ساتان مرصع بالكريستال مع كيب","name_en":"Elitara Elegant Queen Rhinestone Embellished Bandeau Patchwork Elastic Satin Ruc","price":66.94,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/12/27/70/1766818839ed1a84897550c6b9eebabaabff7aa915_thumbnail_405x552.jpg","url":"https://www.shein.com/Elitara-Elegant-Queen-Rhinestone-Embellished-Bandeau-Patchwork-Elastic-Satin-Ruched-Dress-Halter-Weddings-Formal-Party-Ball-Grey-Winter-Wedding-p-340704765.html"},
  {"id":49763194,"name_ar":"فستان ميرميد مقاس كبير بأكمام فراشة وترتر","name_en":"Plus Size Elegant Butterfly Sleeve Chiffon Floral Sequin Lace Contrast Mesh Merm","price":68.89,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/08/05/58/17543621891f6faa604ef6a0c0b615919184a96549_thumbnail_405x552.jpg","url":"https://www.shein.com/Plus-Size-Elegant-Butterfly-Sleeve-Chiffon-Floral-Sequin-Lace-Contrast-Mesh-Mermaid-Hem-Evening-Gown-Elegant-Formal-Ball-Wedding-Guest-Autumn-Style-p-49763194.html"},
  {"id":452456066,"name_ar":"فستان سهرة أزرق فاتح دانتيل بطبقات كشكشة","name_en":"Anewsta Women's Elegant Hollow Embroidered Waist Flared Ruffle Hem Short Sleeve ","price":69.88,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/05/21/5f/1779353098720a0595c972a7efcf906fd503c74f71_thumbnail_405x552.jpg","url":"https://www.shein.com/Anewsta-Women-s-Elegant-Hollow-Embroidered-Waist-Flared-Ruffle-Hem-Short-Sleeve-Dress-Suitable-For-Formal-Party-Chic-Work-Graduation-Wedding-Red-Carpet-p-452456066.html"},
  {"id":464447259,"name_ar":"فستان ترتر طويل بدون حمالات بنقشة زهور","name_en":"Faeriesty Elegant Strapless Long Sparkling Sequin Floral Party Dress - Color Blo","price":70.45,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/04/28/59/1777366888ba5137f966bec8049d868926a0657d1e_thumbnail_405x552.jpg","url":"https://www.shein.com/Faeriesty-Elegant-Strapless-Long-Sparkling-Sequin-Floral-Party-Dress-Color-Block-Random-Pattern-Elastic-Fabric-White-Wedding-Vacation-Fall-p-464447259.html"},
  {"id":58314158,"name_ar":"فستان بدون حمالات بفتحة وزهور ثلاثية الأبعاد","name_en":"Anewsta Women's Summer Sexy Slit Strapless Dress With 3D Floral Design, Fashiona","price":70.84,"image":"https://img.ltwebstatic.com/images3_pi/2025/02/25/3d/1740416283c3766404019473a00b5aa29dbcbf409c_thumbnail_405x552.jpg","url":"https://www.shein.com/Anewsta-Women-s-Summer-Sexy-Slit-Strapless-Dress-With-3D-Floral-Design-Fashionable-Party-Dating-Club-Outfits-Party-Dresses-For-Women-Formal-p-58314158.html"},
  {"id":434230793,"name_ar":"فستان ترتر أصفر فاتح بظهر مفتوح وطبقات كشكشة","name_en":"SHEIN BAE Light Yellow Summer Mama Mia Holiday Party Vacation Elegant Backless L","price":71.49,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/04/02/e7/1775100148062dfecce11e588b92c9bde3adb197ec_thumbnail_405x552.jpg","url":"https://www.shein.com/SHEIN-BAE-Light-Yellow-Summer-Mama-Mia-Holiday-Party-Vacation-Elegant-Backless-Layered-Ruffle-Hem-Sequin-Floral-Chiffon-Camisole-Dress-Wedding-Guest-p-434230793.html"},
  {"id":118839353,"name_ar":"فستان كروي بظهر مفتوح وربطة وكتف عاري","name_en":"ADYCE Elegant Summer Strapless V-Neck High Waist Slit Backless Tie-Up Ball Gown,","price":71.51,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/02/05/97/17702561572063f0f8da58ecda8704fc224f9b15dc_thumbnail_405x552.jpg","url":"https://www.shein.com/ADYCE-Elegant-Summer-Strapless-V-Neck-High-Waist-Slit-Backless-Tie-Up-Ball-Gown-Suitable-For-Ball-Birthday-Party-Evening-Date-Wedding-p-118839353.html"},
  {"id":514713081,"name_ar":"فستان ترتر أخضر مقاس كبير كتف واحد وأكمام طويلة","name_en":"Glamrae Plus Size Elegant Luxurious Green One Shoulder Long Sleeve Sheer Sequin ","price":72.79,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/08/07/dd/17860796808051d1c999270c814f8884f2c0b31d25_thumbnail_405x552.jpg","url":"https://www.shein.com/Glamrae-Plus-Size-Elegant-Luxurious-Green-One-Shoulder-Long-Sleeve-Sheer-Sequin-Embroidered-Burnout-Craft-Exquisite-Puff-Tulle-Oversized-A-Line-Evening-Gown-p-514713081.html"},
  {"id":222823562,"name_ar":"فستان سهرة أحمر ساتان بطبقات كشكشة وظهر متقاطع","name_en":"Elegant Satin Spaghetti Strap Party Dress, Criss-Cross Back Design, Layered Ruff","price":74.04,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/02/f9/17883484337e93046103818269897deda5637e5ca3_thumbnail_405x552.jpg","url":"https://www.shein.com/Elegant-Satin-Spaghetti-Strap-Party-Dress-Criss-Cross-Back-Design-Layered-Ruffle-Hem-Suitable-For-Weddings-Evening-Parties-Events-And-Dinners-p-222823562.html"},
  {"id":552180421,"name_ar":"فستان بدون حمالات أبيض بتنورة واسعة مطوية","name_en":"Aureia Elegant White Strapless Bustier Dress Extra-Large A-Line Pleated Skirt De","price":74.09,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/08/10/7f/1786357695d40f4bdda127c0694391bc4a25f6c845_thumbnail_405x552.jpg","url":"https://www.shein.com/Aureia-Elegant-White-Strapless-Bustier-Dress-Extra-Large-A-Line-Pleated-Skirt-Detachable-Rhinestone-Bolero-Gala-Dinner-Women-s-Evening-Gown-Fall-p-552180421.html"},
  {"id":42975667,"name_ar":"فستان دانتيل قصير بأكمام قصيرة وخصر محدد","name_en":"Anewsta Women's Elegant Fitted Water-Soluble Lace Short Sleeve Waist Cinched Min","price":75.56,"image":"https://img.ltwebstatic.com/images3_pi/2024/09/23/bb/1727064927834f34e9b2b108adf6f1766f69ea679a_thumbnail_405x552.jpg","url":"https://www.shein.com/Anewsta-Women-s-Elegant-Fitted-Water-Soluble-Lace-Short-Sleeve-Waist-Cinched-Mini-Dress-Maxi-Women-Outfit-p-42975667.html"},
  {"id":215755481,"name_ar":"فستان سهرة أخضر زيتوني لامع كتف مفتوح","name_en":"Sexy & Elegant Stretchy Mesh Olive Green Embellished Off-Shoulder Dress","price":77.21,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/11/01/00/1761987815954d8626dc924ff51a2161d86bd30345_thumbnail_405x552.jpg","url":"https://www.shein.com/Sexy-Elegant-Stretchy-Mesh-Olive-Green-Embellished-Off-Shoulder-Dress-Wedding-Spring-Party-Fall-p-215755481.html"},
  {"id":266729376,"name_ar":"فستان مقاس كبير كتف واحد شبه شفاف","name_en":"BluePlum Sexy One-Shoulder Bodycon Gown, Semi-Sheer Special Occasion Hollow Out ","price":79.65,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/11/04/4b/1762249584181edbc70dec51a7df5ea8edcbdf51db_thumbnail_405x552.jpg","url":"https://www.shein.com/BluePlum-Sexy-One-Shoulder-Bodycon-Gown-Semi-Sheer-Special-Occasion-Hollow-Out-Spring-Wedding-Party-Brown-Fall-p-266729376.html"},
  {"id":91192277,"name_ar":"فستان ترتر مقاس كبير بياقة V وأكمام أسقفية","name_en":"SUPGIR Plus Size Women V-Neck Sequin Decor Bishop Sleeve Ruffle Slit Maxi Dress,","price":80.59,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/06/24/f6/1750744829fc971b41699abbdcd3a22a5957586349_thumbnail_405x552.jpg","url":"https://www.shein.com/SUPGIR-Plus-Size-Women-V-Neck-Sequin-Decor-Bishop-Sleeve-Ruffle-Slit-Maxi-Dress-Elegant-Evening-Gown-Party-Dress-Formal-Occasion-Wedding-Guest-Autumn-Black-Spring-p-91192277.html"},
  {"id":544535049,"name_ar":"فستان ميرميد دانتيل مطرز بالخرز وأكمام شفافة","name_en":"Serin Elegant Classy Embroidered Lace Beaded Rhinestone Sheer Sleeve Mermaid Dre","price":87.09,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026082418019/1cf71e191c42639deea313f7b2307381a4d9297b28fd6391a1acd6a413dd0601_thumbnail_405x552.jpg","url":"https://www.shein.com/Serin-Elegant-Classy-Embroidered-Lace-Beaded-Rhinestone-Sheer-Sleeve-Mermaid-Dress-Wedding-Formal-Guest-Dinner-Evening-Dusty-Blue-Fall-p-544535049.html"},
  {"id":444685873,"name_ar":"فستان سهرة كريمي بأكمام منفوخة وزهرة ثلاثية الأبعاد","name_en":"Anewsta Elegant Modest Ruched Sleeve Handmade 3D Floral Decor Short Sleeve Summe","price":95.54,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/04/17/29/1776409570eb15fbf3f3f81e59c7bb132504202c35_thumbnail_405x552.jpg","url":"https://www.shein.com/Anewsta-Elegant-Modest-Ruched-Sleeve-Handmade-3D-Floral-Decor-Short-Sleeve-Summer-New-Dress-For-Women-Party-Cream-White-p-444685873.html"},
  {"id":562870372,"name_ar":"فستان ميرميد أزرق بزهور ثلاثية الأبعاد وخرز","name_en":"Elovaire Elegant Queen Blue 3D Floral Beaded Elastic Knit Mermaid Skirt, Straple","price":98.14,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026091115650/c17b47f9f8c5d508a6e07ceda318fdd1922ebbcd2178ebb639df9c7aef03cafa_thumbnail_405x552.jpg","url":"https://www.shein.com/Elovaire-Elegant-Queen-Blue-3D-Floral-Beaded-Elastic-Knit-Mermaid-Skirt-Strapless-Formal-Wedding-Guest-Parties-Wedding-Galas-Evening-Dresses-Winter-p-562870372.html"},
  {"id":389401639,"name_ar":"فستان ميرميد طويل بدون أكمام بحمالة لؤلؤ","name_en":"LUVISTRUE Elegant Woven Fabric Women's Sleeveless Long Formal Evening Dress, Wit","price":98.79,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/25/4d/17796964772ec03472e5e66add48fb702da7ddaff9_thumbnail_405x552.jpg","url":"https://www.shein.com/LUVISTRUE-Elegant-Woven-Fabric-Women-s-Sleeveless-Long-Formal-Evening-Dress-With-Faux-Pearl-Strap-And-Fishtail-Hem-Wedding-Party-Fall-p-389401639.html"},
  {"id":564358965,"name_ar":"فستان ميرميد ترتر بأكمام طويلة وياقة دائرية","name_en":"Elegant Women's Sequin Mermaid Formal Gown, Round Neck Long Sleeve Beaded Evenin","price":145.42,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/12/73/17891987154259000b20c62bcc1f4a0b53360fd783_thumbnail_405x552.jpg","url":"https://www.shein.com/Elegant-Women-s-Sequin-Mermaid-Formal-Gown-Round-Neck-Long-Sleeve-Beaded-Evening-Dress-Suitable-For-Special-Occasions-p-564358965.html"},
  {"id":900000006,"name_ar":"فستان ميرميد بكم كيب طويل","name_en":"Mermaid Evening Gown With Long Cape Sleeves","price":156.88,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/22/4e/17794150863854d396f63935c5002b39138ccc7053_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68efrvq9vlne?ismg_ol=3pIbmwH9U4h_01_KOC-C"},
  {"id":900000007,"name_ar":"فستان سهرة شبكي أخضر طويل","name_en":"Elegant Green Mesh Long Ball Gown","price":153.2,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/20/a8/1792483350196b4074bb13dbdc295a983e7bf0bf3c_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eftb12qx4f?ismg_ol=HDHHBphJ8dV_01_KOC-C"},
  {"id":900000008,"name_ar":"فستان سهرة مطرز بياقة V","name_en":"Elegant V-Neck Embroidered Evening Gown","price":154.79,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/29/98/179067247769f71ee3f9d3bd522673d017c385dfd0_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68efuggq66fd?ismg_ol=26rodCINcg5_01_KOC-C"},
  {"id":900000009,"name_ar":"فستان ميرميد ترتر بدون حمالات","name_en":"Strapless Sequin Mermaid Evening Gown","price":151.55,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/18/1b/1789695965ad288458941f000256e75c92c1cd99f9_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68efvhyb944g?ismg_ol=G4lSdSGdig9_01_KOC-C"},
  {"id":900000010,"name_ar":"فستان ميرميد ترتر أزرق فاتح","name_en":"Light Blue Sequin Cape Sleeve Mermaid Gown","price":146.56,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/16/fc/1789538489a236958470d21a9a3ed56e1dbaacf5dd_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68efx558pkio?ismg_ol=92QHZo1aV7C_01_KOC-C"},
  {"id":900000011,"name_ar":"فستان سهرة ترتر من LUVISTRUE","name_en":"LUVISTRUE Sequin Embroidered Formal Gown","price":137.93,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/01/20/6a/1768901377acb9ddf070295ab61d557f2a263dc00f_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68efycjx4o7l?ismg_ol=64Sc1abZNyl_01_KOC-C"},
  {"id":900000012,"name_ar":"فستان بروم ترتر مطرز من MOTF","name_en":"MOTF Soiréza Sequin Beaded Mermaid Prom Dress","price":127.04,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610010303/be04014da438efdbef68c5cfbf87bb177631d0736ec2878564a20172cdbbad74_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68efzpvoxc7q?ismg_ol=LrsD9rCfM44_01_KOC-C"},
  {"id":900000014,"name_ar":"فستان ميرميد مطرز بالزهور ثلاثية الأبعاد","name_en":"Glamrae Diamond Beaded 3D Floral Mermaid Dress","price":121.22,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/07/21/61/1784633950cf4611c9cd02a854ceff09226ff933b4_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eg1suv7fel?ismg_ol=5MzhTtlqDAT_01_KOC-C"},
  {"id":900000023,"name_ar":"فستان سهرة وردي كتف واحد","name_en":"Pink One-Shoulder Evening Dress","price":78.11,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/08/13/f7/1786626129ba951fd602f4837ab48c0e89047595b6_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ege2tsiixm?ismg_ol=LuJobURoH4o_01_KOC-C"},
  {"id":900000027,"name_ar":"فستان تويد أنيق بطيات","name_en":"Elegant Tweed Pleated Dress","price":72.7,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/08/22/bd/1787380441dab4c4797f09fad8e89acdcc4b932251_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egiwgid8z2?ismg_ol=4WuhgHOXzUh_01_KOC-C"},
  {"id":900000040,"name_ar":"فستان دانتيل طبقات أنيق","name_en":"Elegant Tiered Lace Dress","price":58.7,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/09/15/4c/178947717883772bfbf9470872a90d089f5c51ae5d_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eh0407prx5?ismg_ol=BOHX1OghITp_01_KOC-C"},
  {"id":900000047,"name_ar":"فستان سهرة ترتر عنابي","name_en":"Burgundy Sequin Evening Dress","price":59.31,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/07/14/f9/1783996814c1a68298f1ac0c67e361d197882d8338_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eh91m95iz2?ismg_ol=2KPrPSSfrcC_01_KOC-C"},
  {"id":43882432,"name_ar":"عباية سهرة","name_en":"Luxurious Burgundy Satin Kaftan Dress With Beaded Chest Detailing, Abaya Dress, ","price":65.64,"image":"https://img.ltwebstatic.com/images3_spmp/2024/12/30/13/173554456207b88e8ab994ab097820628c6e54cc7b_thumbnail_405x552.jpg","url":"https://www.shein.com/Luxurious-Burgundy-Satin-Kaftan-Dress-With-Beaded-Chest-Detailing-Abaya-Dress-Party-Abaya-Formal-Evening-Gown-Dresses-p-43882432.html"},

  // ---------- عطور (9) ----------
  {"id":900000407,"name_ar":"عطر ميس ديور بلومينغ بوكيه 100 مل","name_en":"Miss Dior Blooming Bouquet Eau De Toilette 100 Ml","price":145.14,"image":"https://img.ltwebstatic.com/v4/p/spmp/2026/07/21/d7/1784604643d3ad561de471e55756d0f6c39886c01a_thumbnail_405x552.png","url":"https://onelink.shein.com/62/69f41yyvlk6k?ismg_ol=CT70oABpjpL_01_KOC-C"},
  {"id":900000408,"name_ar":"عطر ماي واي إنتنس 100 مل","name_en":"My Way Intense Eau De Parfum Spray For Women","price":108.11,"image":"https://img.ltwebstatic.com/v4/p/spmp/2026/01/15/80/1768467827c5540ad4ac38d61c4519d61b05029642_thumbnail_405x552.png","url":"https://onelink.shein.com/62/69f48lpm8wf6?ismg_ol=CcUAxm4DzL6_01_KOC-C"},
  {"id":900000409,"name_ar":"عطر لايف فويس 100 مل","name_en":"Live Voice Eau De Parfum 100 Ml","price":101.99,"image":"https://img.ltwebstatic.com/v4/p/pi/2025/12/25/bc/1766658421b3f7bb1d53f57c9c0a0ef1bfc94a69ad_thumbnail_405x552.png","url":"https://onelink.shein.com/62/69f4a10eorqw?ismg_ol=C9ZXutG6EEN_01_KOC-C"},
  {"id":900000410,"name_ar":"عطر أكوا دي جيو رجالي","name_en":"Acqua Di Gio Parfum Spray For Men","price":99.78,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/12/25/ad/1766658287e5ac214c7a4443a716252475b3c67d1a_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f4b4h0xv7s?ismg_ol=4KUWccNYLr4_01_KOC-C"},
  {"id":900000411,"name_ar":"عطر غيرلان مون للنساء","name_en":"Guerlain Mon Eau De Parfum Spray For Women","price":98.31,"image":"https://img.ltwebstatic.com/v4/p/spmp/2026/07/21/2a/178460464878cde6b363df26e8d58046b95878248b_thumbnail_405x552.png","url":"https://onelink.shein.com/62/69f4chst7e3k?ismg_ol=LLicYzPbxEb_01_KOC-C"},
  {"id":900000412,"name_ar":"طقم هدية عطر ماي واي 50 مل","name_en":"My Way Eau De Parfum Gift Set 50 Ml","price":86.79,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/12/29/e4/1767018801f65a0da7080f1df635025ec814425a72_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f4f4ia5vgv?ismg_ol=5cw5PJpzoFG_01_KOC-C"},
  {"id":900000413,"name_ar":"عطر بلوم للنساء","name_en":"Bloom Eau De Parfum Spray For Women","price":82.38,"image":"https://img.ltwebstatic.com/v4/p/spmp/2026/06/26/5b/178243953919347194d830c718281603d7bdd468ea_thumbnail_405x552.png","url":"https://onelink.shein.com/62/69f4gnr5syrt?ismg_ol=IeRAuWSXxZb_01_KOC-C"},
  {"id":900000414,"name_ar":"عطر بيور إكس إس للنساء 80 مل","name_en":"Pure XS For Her Eau De Parfum 80 Ml","price":77.34,"image":"https://img.ltwebstatic.com/v4/p/spmp/2026/06/26/4c/1782439701ea10ead23c49fbc794a9bc64b53ca47a_thumbnail_405x552.png","url":"https://onelink.shein.com/62/69f4iuoeb5wf?ismg_ol=9E7jGVPxB8D_01_KOC-C"},
  {"id":900000415,"name_ar":"عطر أول أوف مي للنساء","name_en":"All Of Me Eau De Parfum Spray For Women","price":58.62,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/08/25/a2/17561100508663c0b14ca71d7eade1e7808fec7448_squfix_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f4s82oj50x?ismg_ol=2OclfDUxaMQ_01_KOC-C"},

  // ---------- أحذية (49) ----------
  {"id":900000416,"name_ar":"حذاء رياضي أديداس نسائي","name_en":"Adidas Women's Running Shoes Breathable Mesh Casual Sports Shoes","price":71.14,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/08/d4/1791462847962fee7aadee80f6bcab622e5be7dd70_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f2iw0tf47r?ismg_ol=4OdG638NgAb_01_KOC-C"},
  {"id":900000417,"name_ar":"حذاء رياضي نسائي خفيف للمشي","name_en":"Women's Running Shoes Low-Top Casual Sports Shoes","price":23.33,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/23/5c/179274769242d9643125f49cfd754424f7fc401f57_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f30p9uzjqx?ismg_ol=7T64hFqr7fG_01_KOC-C"},
  {"id":900000419,"name_ar":"صندل كعب سميك مزين باللؤلؤ","name_en":"10cm Block Heel Thick Heel Sandals White Pearl Wedding Sandals","price":38.81,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/23/06/1790144331a261524185c54506d00431911f6dc3ba_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f50rvi53rj?ismg_ol=IOGUl6ec1yE_01_KOC-C"},
  {"id":900000421,"name_ar":"بوت كاحل أسود بكعب سميك","name_en":"SHIGUNIANG New Versatile Women's Elegant Black Ankle Boots","price":32.51,"image":"https://img.ltwebstatic.com/images3_spmp/2024/10/08/7b/1728401692170768a42c121f70ae26e6e6efad84d4_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f57ikayg5q?ismg_ol=IoNFH86dUeB_01_KOC-C"},
  {"id":900000422,"name_ar":"حذاء رقص لاتيني بكعب عالي","name_en":"Rhinestone & Faux Pearl Embellished Silky Latin Dance Shoes","price":31.98,"image":"https://img.ltwebstatic.com/images3_spmp/2023/10/28/6b/1698482855d7d99232bac1af06f6968098bbbca02f_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f591t65e1t?ismg_ol=2D4KbiisZs0_01_KOC-C"},
  {"id":900000423,"name_ar":"صندل زفاف دانتيل أبيض بكعب منخفض","name_en":"Women 5cm White Lace Low Heel Wedding Sandals","price":31.09,"image":"https://img.ltwebstatic.com/images3_spmp/2024/11/23/d6/173234256425d25d020ed1faf8f28e8f8cd63a20d6_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f5bqho6is2?ismg_ol=G3N8UjfKfsm_01_KOC-C"},
  {"id":900000424,"name_ar":"بوت ثلج شتوي مبطن بالفرو","name_en":"New Winter Women's Plush Thick Snow Boots","price":30.11,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/11/02/bc/1793588017a09fd36f498ddc1c379437082fd69023_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f5er0ddjf2?ismg_ol=CQhjPcq8SI1_01_KOC-C"},
  {"id":900000425,"name_ar":"صندل نسائي بكعب عالي وسميك","name_en":"Super High Heel Women's Sandals Thick Heel Fashion High Heels","price":28.78,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/03/05/5e/1772690895ff34f4bfb048fe29aad4a199b12fb793_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f5j6tvzjgs?ismg_ol=1VmpQ2jxHTW_01_KOC-C"},
  {"id":900000426,"name_ar":"بوت كاحل بكعب عالي وسحاب داخلي","name_en":"Women's Ankle Boots Fashion Elegant High Heels Mid-Calf Boots","price":28.17,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/08/15/07/1786805663a10dd5e4254bee1ccd76a09631856911_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f5nat7e91k?ismg_ol=8s1MkMKpr2n_01_KOC-C"},
  {"id":900000427,"name_ar":"بوت كاحل أسود بكعب عالي Timesize","name_en":"Timesize Fall/Winter Black Ankle Boots For Women","price":27.45,"image":"https://img.ltwebstatic.com/images3_pi/2023/10/16/31/16974655585b271f0a9d3247864cdc42f327b9dc82_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f5qv27r81j?ismg_ol=Iry3G2Pz4sB_01_KOC-C"},
  {"id":900000428,"name_ar":"بوت كاحل شامواه بكعب سميك","name_en":"Versatile Suede Ankle Boots For Women Chunky Heel High Heels","price":26.65,"image":"https://img.ltwebstatic.com/images3_spmp/2024/09/12/e9/17261469460cc6fad2d6df857da20fef23c9ffc94b_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f5xxl78w87?ismg_ol=4hPwKHPFBnw_01_KOC-C"},
  {"id":900000220,"name_ar":"بوت طويل بكعب عالي قصة ضيقة","name_en":"MOTF PREMIUM WOMEN'S FASHION COMMUTER VERSATILE SLIM HIGH HEEL KNEE-HIGH BOOTS","price":30.8,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/08/14/7b/178667746159c89d0cb3c3a52eb944b079c299e1cf_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938aamvrsiy?ismg_ol=7dl0FHcS7Na_01_KOC-C"},
  {"id":900000231,"name_ar":"بوت طويل بكعب عالي بتصميم أنيق","name_en":"MOTF PREMIUM WOMEN'S FASHION COMMUTER VERSATILE SLIM HIGH HEEL KNEE-HIGH BOOTS","price":31.26,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/10/27/2f/179310019594b06cb399e0f3224b1d6fbbb9f09406_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938yonmg21m?ismg_ol=GcRm7g3DV4q_01_KOC-C"},
  {"id":900000236,"name_ar":"بوت كاحل بكعب عالي بسحاب جانبي","name_en":"MOTF PREMIUM WOMEN'S FASHION SIMPLE SOLID SIDE ZIP HIGH HEEL ANKLE BOOTS","price":26.5,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/08/10/c4/1786331848596f9756723aa16a0d8a89d2b2c37534_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939dbgviph6?ismg_ol=IsBv74piZGD_01_KOC-C"},
  {"id":900000241,"name_ar":"بوت كاحل من الجلد المدبوغ بكعب عالي","name_en":"MOTF PREMIUM AUTUMN/WINTER NEW BURGUNDY SUEDE POINTED TOE STILETTO HIGH HEEL ANKLE BOOTS","price":28.08,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/10/13/20/179187074465e9eb75b36a8eb8117ba3a550259552_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939olx97khh?ismg_ol=4cKBjIHlgi5_01_KOC-C"},
  {"id":900000298,"name_ar":"بوت طويل مرصع بالكريستال","name_en":"CUCCOO SZL Women's Rhinestone Pointed Toe Stiletto Heel Ruched Over-The-Knee Boots","price":50.1,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/08/11/44/17549010923f04bb3842329203811f688942d8ef33_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693d8syjn7g8?ismg_ol=6ip5rbdGpGG_01_KOC-C"},
  {"id":900000299,"name_ar":"بوت طويل بكعب عالي مرصع بالكريستال","name_en":"MOTF PREMIUM WOMEN'S FASHION RHINESTONE HIGH HEEL POINTED KNEE-HIGH BOOTS","price":47.17,"image":"https://img.ltwebstatic.com/images3_pi/2024/10/15/67/1728985161b5c44a87f3fa426896c25a6a73255b08_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693db9qxqdjf?ismg_ol=JTbRXq0p1QN_01_KOC-C"},
  {"id":900000300,"name_ar":"بوت أسود وعنابي بكعب عالي","name_en":"SHIGUNIANG 2026 Spring/Autumn New Minimalist Elegant Women's Black & Burgundy European Style Boots","price":46.9,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/02/cd/17883582631ff982b6f6a59b6e6d3f2dfd97e42f72_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693dc7agnb4w?ismg_ol=6YYLXi7Z4z1_01_KOC-C"},
  {"id":900000301,"name_ar":"بوت طويل بكعب عالي بواجهة فرو بيج","name_en":"CUCCOO SZL Women Shoes Pointed High Heel Beige Hairy Face Strap High Boots","price":44.24,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/09/07/43/1788779334d9514f14b348766d8370fcdd56af03cf_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693dfzflf3h2?ismg_ol=EILuEyeI9xe_01_KOC-C"},
  {"id":900000302,"name_ar":"بوت أسود من الجلد المدبوغ بشراشيب","name_en":"CUCCOO SZL Women Shoes Pointed Toe Stiletto Black Suede Tassel Straight Boots","price":41.31,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/09/13/25/1789232218a165471620e9bf85cbe1635ae41b2fe3_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693dj1xbpgs9?ismg_ol=CJHLqTay3Yp_01_KOC-C"},
  {"id":900000304,"name_ar":"بوت طويل بكعب عالي عنابي (ستايل مايلارد)","name_en":"MOTF PREMIUM MAILLARD STYLE BURGUNDY POINTED TOE STILETTO HIGH HEEL KNEE-HIGH BOOTS","price":37.31,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/09/15/b5/178946987286607f40d44b05c4510c40e2c5776868_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693drbuzpr27?ismg_ol=JXlGQna14Om_01_KOC-C"},
  {"id":900000305,"name_ar":"بوت كاحل عنابي بكعب عالي","name_en":"Burgundy Pointed Toe Stiletto Heel Ankle Boots For Women","price":35.0,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/25/3c/17928985568ebf819bfd8e0c85fc6eae05209b5d83_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693e1iuqnyfv?ismg_ol=BwvApdmoZFr_01_KOC-C"},
  {"id":900000107,"name_ar":"بوت نسائي بكعب","name_en":"Women's Heeled Boots","price":24.74,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/09/22/7d/17584785156a8115527efa507e124a167b24773611_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejr1f07u3y?ismg_ol=8j69yxRZwZQ_01_KOC-C"},
  {"id":900000108,"name_ar":"بوت نسائي بني","name_en":"Brown Women's Boots","price":23.71,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/11/11/36/17943650820f7a364da47821b51668b3449b270119_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejtxzn85ci?ismg_ol=FawqpLKNHyj_01_KOC-C"},
  {"id":900000081,"name_ar":"بوت كاحل أسود بكعب منخفض ورباط","name_en":"shoes","price":35.17,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/10/22/a6/1792660903ac5829cf1bcf9b035c563ae3f15d900d_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eit42vbjtf?ismg_ol=6YKcw8S11yv_01_KOC-C"},
  {"id":900000082,"name_ar":"بوت بني لامع","name_en":"brown shoes","price":33.82,"image":"https://img.ltwebstatic.com/images3_pi/2024/05/28/fc/1716901278554aba50f84333a549055893a233e176_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eiuparn8zk?ismg_ol=5m0FtkduCuQ_01_KOC-C"},
  {"id":900000083,"name_ar":"بوت كاحل ابيض","name_en":"white shoes","price":33.3,"image":"https://img.ltwebstatic.com/images3_pi/2022/07/14/1657792084a60bbc1bddeacfefcfda4c9faf45c550_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eivotbo8l4?ismg_ol=HMv2BAiD0pu_01_KOC-C"},
  {"id":900000084,"name_ar":"بوت كاحل أسود كلاسيكي","name_en":"black shoes","price":32.77,"image":"https://img.ltwebstatic.com/images3_pi/2022/08/04/1659611943eef8dea4e677ca6b86588c8e1a80bd91_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eix062bg4f?ismg_ol=4aEKvqdiRcz_01_KOC-C"},
  {"id":900000086,"name_ar":"بوت أسود طويل بكعب عالي","name_en":"black shoes","price":31.77,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/09/07/3e/17887793256f1126882a6f4077bdd12b7b69cc03a5_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eiz167hh53?ismg_ol=02krAjhajoV_01_KOC-C"},
  {"id":900000087,"name_ar":"بوت بني ذهبي","name_en":"brown shoes","price":31.38,"image":"https://img.ltwebstatic.com/images3_spmp/2024/11/24/ab/173243853404b747e3c8262cccf675f4995a093808_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ej08kvxzbo?ismg_ol=3zl471zV5Qu_01_KOC-C"},
  {"id":900000088,"name_ar":"بوت أزرق أنيق","name_en":"blue shoes","price":31.35,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/10/fb/1791565919acb6f4f78a09e98d7aa5823153d2aab0_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ej1lwnrctr?ismg_ol=AqHUtSeb1Yh_01_KOC-C"},
  {"id":900000089,"name_ar":"بوت طويل بيج شمواه بكعب منخفض","name_en":"shoes","price":31.16,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/10/07/34/1759846711cf06c016450ae9c4cfd288d0e3165b07_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ej2vadeq1u?ismg_ol=9WqtuTtqZr0_01_KOC-C"},
  {"id":900000090,"name_ar":"بوت كاحل أسود بكعب سميك وأبازيم","name_en":"shoes","price":30.9,"image":"https://img.ltwebstatic.com/images3_pi/2022/01/06/16414341891572da549e252cf1761185de73cafcfe_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ej3wryicyn?ismg_ol=HXFiH8M16i8_01_KOC-C"},
  {"id":900000091,"name_ar":"بوت شتوي أسود مبطن بالفرو الأبيض","name_en":"shoes","price":30.53,"image":"https://img.ltwebstatic.com/images3_pi/2023/10/24/24/169815406347ddec5d7ddcd9a84b0d000cc60ae187_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ej5jyvw081?ismg_ol=K08AuHWdg0l_01_KOC-C"},
  {"id":900000092,"name_ar":"صندل","name_en":"shoes","price":30.77,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/23/dd/1790143585f9afe0f06bfbea12d2d257cd6c80ab53_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ej6rdkemb0?ismg_ol=9mY0UU07n7G_01_KOC-C"},
  {"id":900000093,"name_ar":"بوت بني أنيق","name_en":"brown shoes","price":30.32,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/27/e1/179052418617814f80c49c77a77044ed6dd7b05561_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ej7ys8wj00?ismg_ol=5AOPwlf1380_01_KOC-C"},
  {"id":900000094,"name_ar":"بوت بني فاتح","name_en":"brown shoes","price":29.89,"image":"https://img.ltwebstatic.com/images3_spmp/2024/10/24/29/1729748343819f70de5dabeb9afa1e835633812fb6_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ej985yfoke?ismg_ol=0XtNj9yYYW7_01_KOC-C"},
  {"id":900000095,"name_ar":"بوت أزرق بتصميم كلاسيكي","name_en":"blue shoes","price":29.84,"image":"https://img.ltwebstatic.com/images3_pi/2023/06/05/1685957187c8cf685dcb3919198a30550960417230_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejabmkos68?ismg_ol=GpD09oGaTUS_01_KOC-C"},
  {"id":900000096,"name_ar":"بوت أسود طويل بقصة مستقيمة","name_en":"black shoes","price":29.63,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/10/15/13/1792031868c22e747a62fae37fde6ec6da6cb921b0_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejbl0ac5gy?ismg_ol=CnLe5AUWvd7_01_KOC-C"},
  {"id":900000097,"name_ar":"بوت بني بتصميم عصري","name_en":"brown shoes","price":29.08,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/11/12/74/17944873394fbd511ecd774d3cfa6ef824ede6b461_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejcwd10rhc?ismg_ol=D9ueVjXHfCD_01_KOC-C"},
  {"id":900000098,"name_ar":"بوت كاحل اسود بشرائط","name_en":"black shoes","price":29.04,"image":"https://img.ltwebstatic.com/images3_pi/2021/05/11/162071540923f00bec96393db0201cdcb04fe7fcfb_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejdpyhqair?ismg_ol=JXvmuhCBS9X_01_KOC-C"},
  {"id":900000099,"name_ar":"بوت كاحل بكعب","name_en":"shoes","price":27.17,"image":"https://img.ltwebstatic.com/images3_pi/2023/11/22/d6/1700657548b372e3412e26a7f3b0fff1c7d0d9b94e_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejezc7aumt?ismg_ol=CjM586jpIQn_01_KOC-C"},
  {"id":900000100,"name_ar":"بوت أسود واسع الساق","name_en":"shoes","price":28.32,"image":"https://img.ltwebstatic.com/images3_spmp/2024/08/03/ec/1722657133fd246dd2a8464231ad5de5cce2ed6b0d_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejfwvq6dm3?ismg_ol=2PsDEYRCf9i_01_KOC-C"},
  {"id":900000101,"name_ar":"بوت اسود بنعل سميك","name_en":"black shoes","price":27.71,"image":"https://img.ltwebstatic.com/v4/j/ssms/2026/10/13/5b/179187309890f3f69628989a9e230f3a6152740451_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejhg4ldbhm?ismg_ol=AduIekZ4gYg_01_KOC-C"},
  {"id":900000102,"name_ar":"بوت بنقشة الفهد","name_en":"shoes","price":27.66,"image":"https://img.ltwebstatic.com/images3_spmp/2024/08/24/12/1724464127b680f58ed8a9522b736347708fdf0a29_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejifn5f0bd?ismg_ol=HFJ5XpM5iEx_01_KOC-C"},
  {"id":900000103,"name_ar":"بوت ابيض لامع","name_en":"white shoes","price":27.47,"image":"https://img.ltwebstatic.com/images3_pi/2024/06/13/06/17182873658742bcecfa73cede8c47da6530198a97_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejjn1tu3zg?ismg_ol=DIKUN4pPsg1_01_KOC-C"},
  {"id":900000104,"name_ar":"بوت أسود واسع بتصميم مريح","name_en":"shoes","price":26.64,"image":"https://img.ltwebstatic.com/v4/p/spmp/2026/06/11/1f/1781108705156841fd31af039a242d8f3c1c920daa_thumbnail_405x552.png","url":"https://onelink.shein.com/60/68ejm7sa6skw?ismg_ol=CK4K7zx3d87_01_KOC-C"},
  {"id":900000105,"name_ar":"بوت كاحل أسود بتصميم بسيط","name_en":"shoes","price":26.22,"image":"https://img.ltwebstatic.com/images3_spmp/2024/09/19/b1/17266930191ae9c6168ef50228dbfa061560c1c733_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejnj50u08i?ismg_ol=FFoOTKX2I2J_01_KOC-C"},
  {"id":900000106,"name_ar":"بوت طويل","name_en":"shoes","price":25.58,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/13/8e/1791901458cf467bbd92bbdd8d2fc1d854a96279cf_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejp6by7nh1?ismg_ol=DOci7O5H6fY_01_KOC-C"},

  // ---------- جاكيتات ومعاطف (84) ----------
  {"id":900000429,"name_ar":"جاكيت هايكنج مضاد للماء CAMEL CROWN","name_en":"CAMEL CROWN Women's Hardshell Waterproof Outdoor Hiking Jacket","price":73.74,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/07/28/03/1753679525346287c4fe364d9458c03fac6046797b_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f2gyyqghtq?ismg_ol=H9Rn6mruIfv_01_KOC-C"},
  {"id":900000430,"name_ar":"جاكيت تزلج شتوي دافئ CAMEL CROWN","name_en":"CAMEL CROWN Women's Waterproof Warm Fleece Lined Hooded Ski Jacket","price":53.65,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/10/65/179160419498bb84890d07f1c17efff2d84a687379_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f2k7dk4fnv?ismg_ol=0XeXNAhIbJw_01_KOC-C"},
  {"id":900000431,"name_ar":"جاكيت مبطن GLOWMODE بغطاء رأس","name_en":"GLOWMODE Cozy Summit Fleece Puffer Jacket With Detachable Hood","price":53.24,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026110320247/cb05a8d81bfef6801260581437224a45b415d0ba4720d1b7a226e157c21e6bee_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f2lmod1v2p?ismg_ol=12C1TCzaTzU_01_KOC-C"},
  {"id":900000432,"name_ar":"جاكيت مبطن GLOWMODE بياقة تريكو","name_en":"GLOWMODE Water Repellent Relaxed Fit Puffer Jacket With Knit Collar","price":50.29,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026110320311/6c9982d4697b63bfdcc7efe868836d7a883225ae585bf7a0bcb0fad8f2f8efae_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f2mw22n4ef?ismg_ol=8tlX3rWSW4r_01_KOC-C"},
  {"id":900000433,"name_ar":"جاكيت شتوي خفيف CAMEL CROWN","name_en":"CAMEL CROWN Women's Hooded Jacket Lightweight & Warm Winter Coat","price":40.98,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/12/03/58/176474341051f05c5389fcf2659237c39dae71b93b_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f2o7etcfx8?ismg_ol=GNl0eypS74w_01_KOC-C"},
  {"id":900000434,"name_ar":"هودي خفيف GLOWMODE","name_en":"GLOWMODE SoftCalm Modal Relaxed Fit Zip-Up Hoodie Jacket","price":33.29,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/03/27/97/1774607495f556d643804f35ef18f80ca90353cf34_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f2teur1nkb?ismg_ol=9fjbKTlZwBK_01_KOC-C"},
  {"id":900000435,"name_ar":"جاكيت فرو شتوي GLOWMODE","name_en":"GLOWMODE Everyday Fleece Warmth Full-Zip Jacket","price":29.31,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026112417539/bb983e8ce0077caf6647b6c436c2758e632533b92e7c53633bdf90c6acf4f736_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f2vpq1r97a?ismg_ol=FctrxVkyOTY_01_KOC-C"},
  {"id":900000437,"name_ar":"جاكيت هودي وردي DAZY","name_en":"DAZY Women's Pink Hooded Fleece Jacket With Cinched Waist","price":19.99,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026101918738/aa64ba7c83ea66fa90f6a427dd70acd19072601745e30abdaf80305df7e6e232_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f33znpqu6i?ismg_ol=5hGjr3O8fZZ_01_KOC-C"},
  {"id":900000216,"name_ar":"معطف صوف بياقة","name_en":"MOTF PREMIUM WOOL LAPEL COLLAR OVERCOAT","price":71.55,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/06/12/b1/178125836197ddf9f167b4d2c0d1f4f881d8a7f6c3_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938154pymmo?ismg_ol=6XLxaWvVhTt_01_KOC-C"},
  {"id":900000217,"name_ar":"معطف صوف بياقة كلاسيكي","name_en":"MOTF PREMIUM WOOL SOLID LAPEL COLLAR PEA OVERCOAT","price":81.02,"image":"https://img.ltwebstatic.com/images3_pi/2024/09/10/ec/172597270141a1466e0365ea314de7574e87332ea3_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/69383zqbu6mk?ismg_ol=0kdtFJKJvAi_01_KOC-C"},
  {"id":900000218,"name_ar":"معطف صوف قصير للنساء","name_en":"MOTF PREMIUM WOMEN'S AUTUMN/WINTER SHORT WOOL COAT","price":42.59,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026092017009/b34fcc244f689ef9d4ca1677ac7a8e7d583b6b8dee7b60191b99a42158076a3f_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/69386ejobqqk?ismg_ol=5mWyZQFHIIW_01_KOC-C"},
  {"id":900000219,"name_ar":"جاكيت تويد بربطة عنق","name_en":"MOTF PREMIUM TWEED CONTRAST BOW FRONT JACKET","price":43.04,"image":"https://img.ltwebstatic.com/images3_pi/2024/10/17/26/1729143567766570923e681a0c4991443a8405cae2_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693889mqlrf6?ismg_ol=53ROOJa3TT0_01_KOC-C"},
  {"id":900000221,"name_ar":"معطف يومي كاجوال","name_en":"MOTF PREMIUM WOMEN'S COLORBLOCK CASUAL VERSATILE DAILY WEAR OVERCOAT","price":64.17,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026102913940/19bae098a5b8afcff0f09744892219413f7b37f8008864d99ea721d0e262107a_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938c3qwhlt3?ismg_ol=DvX6aH8mlU0_01_KOC-C"},
  {"id":900000222,"name_ar":"معطف تويد سميك بياقة كبيرة","name_en":"MOTF PREMIUM ELEGANT COMMUTER THICK TWEED CINCHED WAIST OVERSIZED COLLAR MID-LENGTH COAT","price":55.5,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/08/19/9c/175560516143270af4f653083917d84e398d384f91_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938gfmcdxqj?ismg_ol=KVcTTlRaRuU_01_KOC-C"},
  {"id":900000223,"name_ar":"جاكيت فرو صناعي بتصميم كلاسيكي","name_en":"MOTF PREMIUM WOMEN'S FASHION FAUX FUR PATCHWORK CUFF VINTAGE BUTTON JACKET","price":63.88,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610220475/1786e1c561cd11f987ef4c649e493f3162ef50cb8b2821d43a65647570e9f880_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938ikkjbx9g?ismg_ol=6RWWC1usHy1_01_KOC-C"},
  {"id":900000224,"name_ar":"جاكيت فرو صناعي قصير","name_en":"MOTF PREMIUM AUTUMN/WINTER FAUX FUR SHORT JACKET FOR WOMEN","price":42.59,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610061033/7f8bc51361d59375fd364d54f68912910d84d0de106e81f327f9e88c26b8aa9b_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938krhsa9s7?ismg_ol=KcYFj2qlJtX_01_KOC-C"},
  {"id":900000227,"name_ar":"معطف فرو صناعي بياقة عالية","name_en":"MOTF PREMIUM BUCKLE DETAIL STAND COLLAR DOUBLE-BREASTED FAUX FUR COAT","price":51.17,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/12/01/32/1764561646dbc2cc6e9ae26e6e2f5e146b9276cdfd_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938r2ec8ky2?ismg_ol=FgtIHVTojxN_01_KOC-C"},
  {"id":900000228,"name_ar":"جاكيت مرصع بالكريستال واللؤلؤ","name_en":"MOTF PREMIUM RHINESTONE FAUX PEARL BEADED BOXY JACKET","price":81.09,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/11/03/a1/17621583130e007e03d9fc3789265ffe2968825642_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938srkaqziv?ismg_ol=CHsKYGZP8MA_01_KOC-C"},
  {"id":900000229,"name_ar":"بليزر كاجوال بياقة","name_en":"MOTF PREMIUM WOMEN'S NOTCH LAPEL CASUAL VERSATILE COMMUTER BLAZER","price":42.59,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/09/29/46/1790685857c4b4d4d034b154b0326a1e26ef44b812_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938uqlesym8?ismg_ol=Kiz8acBKuof_01_KOC-C"},
  {"id":900000230,"name_ar":"معطف صوف بصفين أزرار","name_en":"MOTF PREMIUM WOOL DOUBLE BREASTED OVERCOAT","price":91.22,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/04/23/da/1776931423e2bc2880648ecfd564ca6b01fb7370da_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6938whqeff31?ismg_ol=IIXc9MK4MXs_01_KOC-C"},
  {"id":900000232,"name_ar":"معطف صوف أنيق بأكمام طويلة","name_en":"MOTF PREMIUM WOMEN'S AUTUMN/WINTER SOLID COLOR LONG SLEEVE ELEGANT DOUBLE-FACED WOOL COAT","price":110.77,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202609096281/8ff730647eabb58efab040ecbd8ea76744c45cec95c2ffea1e8df506ed90d059_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/69390noqzl9q?ismg_ol=C9oBMUiWd5O_01_KOC-C"},
  {"id":900000233,"name_ar":"معطف فرو صناعي قصير بياقة دائرية","name_en":"MOTF PREMIUM ROUND NECK DROP SHOULDER SHORT FAUX FUR COAT","price":51.2,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/08/26/3c/17877170007d46ad08ef9b20a0e1937eeca2932e14_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/69393y2lqvrj?ismg_ol=BsNaZfj7dt4_01_KOC-C"},
  {"id":900000234,"name_ar":"معطف وردي بياقة واقفة","name_en":"MOTF PREMIUM WOMEN'S PINK STAND COLLAR OVERCOAT","price":51.2,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026082518824/11d5916af9d3a3fc4a464594783f1a9d347fbeedb8ba230037a00c6bcc766070_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939802w2xvx?ismg_ol=AtWfCdTaAiP_01_KOC-C"},
  {"id":900000235,"name_ar":"معطف شتوي بياقة فرو وحزام","name_en":"MOTF PREMIUM WOMEN'S ELEGANT PU & FAUX FUR SPLICED OVERSIZED AUTUMN/WINTER COAT WITH BELT","price":69.09,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202609015747/c51e8bb8cbaac9cda00e1af24c7177cf61e84f3198d8004e2f8813d35099b9d2_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939aqqfoa5m?ismg_ol=0dqOtHAxsCU_01_KOC-C"},
  {"id":900000238,"name_ar":"بليزر مطرز أنيق","name_en":"MOTF PREMIUM FASHION DESIGN EXQUISITE WAIST-CINCHED ELEGANT LONG SLEEVE TEXTURED EMBROIDERY WOMEN'S BLAZER","price":42.59,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/07/05/61/1783260145ffb34747bc9ed544d9beafde80c454bf_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939h1mznzuy?ismg_ol=IlZWKu0xyot_01_KOC-C"},
  {"id":900000239,"name_ar":"بليزر أحمر أنيق","name_en":"MOTF PREMIUM WOMEN'S RED BLAZER JACKET","price":47.6,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026101514566/c48013b03071ded4724ed674ced02b054bba1b45034417540f809280ecde0cb5_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939jciacw88?ismg_ol=AaIMIuBEsiQ_01_KOC-C"},
  {"id":900000242,"name_ar":"معطف بصفين أزرار بياقة","name_en":"MOTF WOMEN'S NOTCHED LAPEL DOUBLE-BREASTED OVERCOAT","price":92.31,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026090213764/bc20052c4b592e458aa3d05a41f11f89a9909b1f0f1aa1387627c25406765099_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939qizc4sc1?ismg_ol=9qV167dwQzZ_01_KOC-C"},
  {"id":900000243,"name_ar":"جاكيت قصير بجيوب","name_en":"MOTF PREMIUM WOMEN'S AUTUMN/WINTER SOLID COLOR UTILITY POCKET SINGLE-BREASTED SHORT JACKET","price":43.04,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610087484/4966e3f48edecba2d325bbe0dc9845f59706dfaf5f9457375747a32586966475_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939szrpqed2?ismg_ol=KD4850TZ794_01_KOC-C"},
  {"id":900000244,"name_ar":"بليزر فيسكوز بحزام","name_en":"MOTF PREMIUM VISCOSE BELTED BLAZER","price":51.2,"image":"https://img.ltwebstatic.com/images3_pi/2022/12/01/166990427741ad9567429cbf794176b5b2c58adecc_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939umynkwey?ismg_ol=IHdxDGirVh6_01_KOC-C"},
  {"id":900000247,"name_ar":"معطف واسع بياقة كبيرة","name_en":"MOTF PREMIUM Large Lapel H-Line Overcoat","price":68.18,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/09/17/81/17896483980aa83b13219d8ac8099dbeb1df83cf50_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693a2f51koz2?ismg_ol=IjcMdxm4j0q_01_KOC-C"},
  {"id":900000248,"name_ar":"معطف مخمل طويل","name_en":"MOTF PREMIUM WOMEN'S AUTUMN/WINTER VELVET LONG COAT","price":85.17,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610010285/31872d8946ccf297200bfc95b09341c1f1c91a36467fb673e5b013f41ac7b666_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693a51uizbq8?ismg_ol=JldzuQu9o6a_01_KOC-C"},
  {"id":900000249,"name_ar":"معطف صوف بياقة واقفة","name_en":"MOTF PREMIUM WOMEN'S FASHION MINIMALIST STAND COLLAR DOUBLE-FACED WOOL COAT","price":84.21,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026091626545/76d4921385d694478734aed3aa7b5e7d8d3fc7d0ab1f0674bdae0382ad6ea1a9_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693a6szil2yk?ismg_ol=H58OhtqmApF_01_KOC-C"},
  {"id":900000251,"name_ar":"طقم معطف وفستان (لون عنابي)","name_en":"Al Najma Burgundy Red Women's Embroidered Cape Sleeve Coat And Sleeveless Dress Two Pieces Set","price":47.17,"image":"https://img.ltwebstatic.com/images3_pi/2024/03/04/8d/1709542241c374649d897baf4154e7d482a7407ab0_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693afwina6ut?ismg_ol=964VDuT95GD_01_KOC-C"},
  {"id":900000262,"name_ar":"فستان مع معطف دانتيل مائي","name_en":"Al Najma Women's Water Soluble Lace Patchwork Dress With Outerwear","price":32.98,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610224283/ca8cd7ec878486634e7a7a9e6803feb11d767262fdbeeb5adecd095db9c94b09_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693b2x7mkj9m?ismg_ol=GaS32qeuFWF_01_KOC-C"},
  {"id":900000267,"name_ar":"معطف أسود بياقة بصفين أزرار","name_en":"Modelyn Borg Collar Double Breasted Black Overcoat","price":49.86,"image":"https://img.ltwebstatic.com/images3_pi/2022/10/28/16669223050f52e7e0b40914388cf71c45ed614b4a_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693blo073aq2?ismg_ol=EUbKLWyN1Pi_01_KOC-C"},
  {"id":900000284,"name_ar":"طقم جاكيت وبطلون كاجوال","name_en":"Modelyn Women's 2pcs Set Slimming Zip-Up Hooded Casual Long Sleeve Fashion Jacket And Casual Pants","price":32.78,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202611214556/be0c5bf5750419ae165a17c1adf0ca98bcd8490d1004f0a15f1b20830f8304ad_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693ca20y7pqk?ismg_ol=B815D9tDsch_01_KOC-C"},
  {"id":900000286,"name_ar":"جاكيت بأزرار معدنية (مقاس كبير)","name_en":"Modelyn Plus Size Metal Snail Decor Long Sleeve Jacket","price":31.45,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/10/22/fd/17926522076281630045c7457dd9947af56139c079_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693cehufw080?ismg_ol=LlhHWQhsjVX_01_KOC-C"},
  {"id":900000290,"name_ar":"طقم بليزر بزهور ثلاثية الأبعاد","name_en":"Modelyn Women 3D Flower Embellished Wrap Blazer Two Piece Set","price":28.67,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202609124302/4b1495a7f9817d0bc7e504fb79eec881bd7841c94de3be8d5d8f1fb79a1b34e0_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693clu8kzcx2?ismg_ol=54dkOURlrqF_01_KOC-C"},
  {"id":900000296,"name_ar":"طقم فستان بطبعة زهور ومعطف","name_en":"Modelyn Floral Print Cami Bodycon Dress & Open Front Coat Two Pieces Set","price":26.84,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026102123812/ca8846f0e424fbd00e77385ad0816e481e5a531b15ff6763ab6676ab1d50f9a4_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693cvfj05tfy?ismg_ol=Hxy0dhajCUC_01_KOC-C"},
  {"id":539779298,"name_ar":"معطف فرو صناعي وردي","name_en":"Perirose Women's Pink Faux Fur Coat, Soft Plush Fuzzy Winter Jacket With Oversiz","price":53.29,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/01/06/34/17676902230e14c73cc46044e50c11f23d806b994a_thumbnail_405x552.jpg","url":"https://www.shein.com/Perirose-Women-s-Pink-Faux-Fur-Coat-Soft-Plush-Fuzzy-Winter-Jacket-With-Oversized-Collar-Elegant-Warm-Fall-Winter-Streetwear-Casual-Chic-Outerwear-p-539779298.html"},
  {"id":571186028,"name_ar":"معطف فرو صناعي رمادي بأكمام قابلة للفصل","name_en":"Glamine Women's Grey Faux Fur Patchwork Knit Detachable Sleeve Elegant Commute C","price":54.59,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/09/30/42/17907553599deabbc370d04a81e15fe94fa8451973_thumbnail_405x552.jpg","url":"https://www.shein.com/Glamine-Women-s-Grey-Faux-Fur-Patchwork-Knit-Detachable-Sleeve-Elegant-Commute-Cotton-Padded-Long-Sleeve-Jacket-Autumn-Winter-p-571186028.html"},
  {"id":164794870,"name_ar":"معطف شتوي طويل بسحاب وجيوب","name_en":"SHEIN Cottnline Women, Winter Coat, Long Length, Pocket, Zipper, Casual","price":56.54,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/11/21/ae/1763731537c558ebfc086bcf885c27ae07832a7932_thumbnail_405x552.jpg","url":"https://www.shein.com/SHEIN-Cottnline-Women-Winter-Coat-Long-Length-Pocket-Zipper-Casual-p-164794870.html"},
  {"id":173393876,"name_ar":"معطف شتوي مبطن بغطاء رأس","name_en":"Women's Autumn/Winter Overcoat, 2025 New Fashion Hooded Padded Padded Coat, Thic","price":58.75,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/09/21/92/1758445190e2efeebb40c3171ce96f3ceb596fb2c2_thumbnail_405x552.jpg","url":"https://www.shein.com/Women-s-Autumn-Winter-Overcoat-2025-New-Fashion-Hooded-Padded-Padded-Coat-Thickened-Versatile-Slimming-p-173393876.html"},
  {"id":147526398,"name_ar":"معطف فرو صناعي بغطاء رأس وحزام","name_en":"CLARA VERO Women's Solid Faux Fur Hooded Belted Elegant Midi Winter Coat","price":63.69,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/08/08/05/175466772969cfa514ac04a76b1a5a57fd344e7b04_thumbnail_405x552.jpg","url":"https://www.shein.com/CLARA-VERO-Women-s-Solid-Faux-Fur-Hooded-Belted-Elegant-Midi-Winter-Coat-p-147526398.html"},
  {"id":154333050,"name_ar":"معطف شتوي أسود لامع بتفاصيل أمامية","name_en":"SHEIN Cottnline SHINY FABRIC Women Winter Coats Belly Detail Travel Black Casual","price":72.14,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/08/15/22/175519872083db04c0a8b4d8ad0bfaf554a06d61bc_thumbnail_405x552.jpg","url":"https://www.shein.com/SHEIN-Cottnline-SHINY-FABRIC-Women-Winter-Coats-Belly-Detail-Travel-Black-Casual-p-154333050.html"},
  {"id":46824261,"name_ar":"معطف شتوي أنيق قصة ضيقة متوسط الطول","name_en":"Women's Winter Stylish Slim-Fit Mid-Length Thick Warm Jacket","price":78.64,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/08/27/33/1787824272c01cef83e0b81b10d8d9b5e807696203_thumbnail_405x552.jpg","url":"https://www.shein.com/Women-s-Winter-Stylish-Slim-Fit-Mid-Length-Thick-Warm-Jacket-p-46824261.html"},
  {"id":170616691,"name_ar":"معطف شتوي مبطن بألوان متباينة وأكمام فانوس","name_en":"Livesso Women's Cotton-Padded Coat With Contrast Color Patchwork And Lantern Sle","price":88.39,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/08/08/73/17546200987f87e968d585b37d911371d637b2190f_thumbnail_405x552.jpg","url":"https://www.shein.com/Livesso-Women-s-Cotton-Padded-Coat-With-Contrast-Color-Patchwork-And-Lantern-Sleeves-Thick-And-Warm-For-Autumn-Winter-Leather-Jacket-p-170616691.html"},
  {"id":390230491,"name_ar":"معطف فرو صناعي دافئ بأكمام طويلة","name_en":"ORNATELLA Women's Warm Faux Fur Long Sleeve Jacket","price":108.54,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/02/09/ac/1770606859c07fe2546c1400ae8028058d6207b137_thumbnail_405x552.jpg","url":"https://www.shein.com/ORNATELLA-Women-s-Warm-Faux-Fur-Long-Sleeve-Jacket-p-390230491.html"},
  {"id":900000016,"name_ar":"معطف فرو فاخر","name_en":"Luxury Faux Fur Coat","price":112.32,"image":"https://img.ltwebstatic.com/images3_pi/2024/09/02/a1/172524839593f160ba2756f6a693eee14c94f8a19a_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eg43q5yfmz?ismg_ol=9IenaBxN72V_01_KOC-C"},
  {"id":900000017,"name_ar":"معطف ترانش أنيق","name_en":"Elegant Trench Coat","price":125.28,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026090216069/6b388ba7c99eedc1d5b2b30b7e09aec39c6f8f5858eb5d55663670baa9e07738_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eg5yt7tpcc?ismg_ol=94J7hyNAnjL_01_KOC-C"},
  {"id":900000018,"name_ar":"معطف صوف أنيق بحزام","name_en":"Elegant Belted Wool Coat","price":93.71,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026111717681/0c75b0fb3190bbacdf4143301e927128287ca4ac6bdc6a7e2666880c6f0a2238_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eg70asxc7s?ismg_ol=1lxUXjfdNNw_01_KOC-C"},
  {"id":900000019,"name_ar":"معطف فرو فاخر طويل","name_en":"Luxury Long Fur Coat","price":88.72,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/08/20/a7/1755658105824c3ee07e89839a6222739ba036d63d_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eg8fllu2c8?ismg_ol=GFeg0BgjZB2_01_KOC-C"},
  {"id":900000020,"name_ar":"معطف فرو مخطط فاخر","name_en":"Luxury Striped Fur Coat","price":84.21,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/09/08/f0/17573212265b3d84696c72239acd316bf4e3dcc81a_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egacnousm6?ismg_ol=GTDsRdt7MXx_01_KOC-C"},
  {"id":900000021,"name_ar":"معطف صوف أنيق","name_en":"Elegant Wool Coat","price":86.32,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202609260687/0b78e355e37fdd01991a6d2ac0b9699066da71566726603da0e4ba8efcc76317_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egbi3c5u6d?ismg_ol=1mENJ7yuG9A_01_KOC-C"},
  {"id":900000025,"name_ar":"معطف شتوي مبطن بفرو","name_en":"Puffer Coat with Fur Hood","price":79.13,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/11/07/78/1762518294a56ea24e7aaf5f40a44d572cbbc088b7_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egg5sysm0x?ismg_ol=EXTPxMU1SHP_01_KOC-C"},
  {"id":900000026,"name_ar":"معطف صوف مطرز بالكريستال","name_en":"Crystal Embellished Wool Coat","price":76.73,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026091520185/57b8419e3f6835eeac2eb1c661cb0e1560d459b8d472776d01660493745476dc_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eghj4qj66l?ismg_ol=5Byc3xT36Ys_01_KOC-C"},
  {"id":900000028,"name_ar":"معطف فرو أزرق فاتح","name_en":"Light Blue Fur Collar Coat","price":68.67,"image":"https://img.ltwebstatic.com/images3_pi/2024/09/27/c6/1727419506e39c4a8d15279bc312532d4b360ac8ea_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egknlhyaub?ismg_ol=L8psCTbOPxc_01_KOC-C"},
  {"id":900000029,"name_ar":"معطف ترانش بورغندي","name_en":"Burgundy Trench Coat","price":73.73,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/07/17/fc/17527506047c0d28f19eb1dc8712fb45cec6de37c6_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eglwz7mddq?ismg_ol=8EPEHBsOlvo_01_KOC-C"},
  {"id":900000030,"name_ar":"معطف جلد طويل أسود","name_en":"Black Long Leather Coat","price":70.57,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/10/15/f0/1760506649cc687f3d618cef2119e4c369878802c2_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egng82rwp9?ismg_ol=LUpSjsP2mZn_01_KOC-C"},
  {"id":900000031,"name_ar":"معطف فرو بيج فاخر","name_en":"Luxury Beige Fur Coat","price":69.14,"image":"https://img.ltwebstatic.com/images3_pi/2024/07/26/b8/1721957328145e52f1b63ec6bf335b67755c069078_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egorktef00?ismg_ol=74GqeYVzMVD_01_KOC-C"},
  {"id":900000032,"name_ar":"معطف صوف بيج أنيق","name_en":"Elegant Beige Wool Coat","price":67.71,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026092428800/a329d300a10c3c141017185575d17aef1677caef5f5e7f063ffe7b657d42fe92_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egq0yj2hig?ismg_ol=2SGHlLSgRo6_01_KOC-C"},
  {"id":900000035,"name_ar":"معطف جينز ترانش طويل","name_en":"Long Denim Trench Coat","price":65.74,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202611059359/67fc6cc3aa4e0986bf91ff13827ae4caf762fc0b889614409c4079ffcc1626bd_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egtx1q09z0?ismg_ol=HulVSw1ezEM_01_KOC-C"},
  {"id":900000037,"name_ar":"معطف شتوي طويل أسود","name_en":"Long Black Puffer Coat","price":65.24,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026092018609/5967462461add877dd6a6f919b8443c92257cc84fa4c0c2a16f69deb18437238_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egwpoat6hf?ismg_ol=AWP67YO9PjU_01_KOC-C"},
  {"id":900000038,"name_ar":"معطف ترانش مطبوع أنيق","name_en":"Printed Elegant Trench Coat","price":63.86,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026091114645/8584084823558e24f181122093aa92957e9c825b8df1cb0b0c46e560ec0334cf_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egxx2zadz2?ismg_ol=4zILUCXscHd_01_KOC-C"},
  {"id":900000041,"name_ar":"معطف صوف بني أنيق","name_en":"Elegant Brown Wool Coat","price":60.04,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610130421/d5288e88534300379d889326f74deec5524f939a2d8415ccc0abed45c1ccea90_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eh13irsvco?ismg_ol=5HaJUSNb4bq_01_KOC-C"},
  {"id":900000048,"name_ar":"معطف ترانش بنقشة الفهد","name_en":"Leopard Print Trench Coat","price":62.16,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610130752/12d0c7fee997360b6c44f8a568790f6dc2f05abd7124e2fa1a2e97cae4584319_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eha52vemh1?ismg_ol=4FtkHQR6DXa_01_KOC-C"},
  {"id":900000049,"name_ar":"معطف فرو بنفسجي فاخر","name_en":"Luxury Purple Fur Coat","price":58.88,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/08/28/4e/17878853915f213121feeea388e5a59d4fd4898ece_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehc43zgllz?ismg_ol=KNDLbOFdCjT_01_KOC-C"},
  {"id":900000050,"name_ar":"معطف ترانش أزرق مطرز","name_en":"Blue Embroidered Trench Coat","price":60.94,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026092324590/53aaa1be526eaaf2c2c5750be2390d9f389dca696f62a6f1520b325231f48aca_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehdrawrfsu?ismg_ol=7z0tsNsUIPc_01_KOC-C"},
  {"id":207615825,"name_ar":"طقم بليزر وبنطلون جينز بخصر محدد","name_en":"Livesso Women's Cinched Waist Waist Blazer Jacket And Straight Leg Casual Jeans ","price":55.24,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/10/14/95/17604266159e5fe07993ed4c6b25f86892fd7e0f8a_thumbnail_405x552.jpg","url":"https://www.shein.com/Livesso-Women-s-Cinched-Waist-Waist-Blazer-Jacket-And-Straight-Leg-Casual-Jeans-Pants-2-Pieces-Set-p-207615825.html"},
  {"id":42335512,"name_ar":"جاكيت جلد صناعي بياقة مع بطانة تيدي","name_en":"MOTF STUDIO PU LEATHER LAPEL COLLAR ZIP PLACKET TEDDY LINE VEST JACKET","price":64.88,"image":"https://img.ltwebstatic.com/images3_pi/2024/09/09/ce/1725863041e8c352e6a217f5347fe022364aaa58a1_thumbnail_405x552.jpg","url":"https://www.shein.com/MOTF-STUDIO-PU-LEATHER-LAPEL-COLLAR-ZIP-PLACKET-TEDDY-LINE-VEST-JACKET-p-42335512.html"},
  {"id":46754511,"name_ar":"جاكيت مبطن خفيف بغطاء رأس قابل للتعديل","name_en":"GLOWMODE Lightweight Warm Relax Fit Waist Length Adjustable Hooded Puffer Jacket","price":70.19,"image":"https://img.ltwebstatic.com/images3_pi/2024/11/20/ac/1732085646c94310e442f4f2fb519fa127151267d3_thumbnail_405x552.jpg","url":"https://www.shein.com/GLOWMODE-Lightweight-Warm-Relax-Fit-Waist-Length-Adjustable-Hooded-Puffer-Jacket-Daily-Casual-Winter-p-46754511.html"},
  {"id":574295370,"name_ar":"جاكيت جلد صناعي بأكمام راجلان وتفاصيل معدنية","name_en":"LYSMO Women's PU Leather Raglan Long Sleeve Eyelet Buckle Design Casual Jacket","price":77.34,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/10/12/d8/179178317178859c3212bc7d8618ccada2fd50a67f_thumbnail_405x552.jpg","url":"https://www.shein.com/LYSMO-Women-s-PU-Leather-Raglan-Long-Sleeve-Eyelet-Buckle-Design-Casual-Jacket-p-574295370.html"},
  {"id":556095786,"name_ar":"جاكيت تزلج 3 في 1 مقاوم للرياح من CAMEL CROWN","name_en":"CAMEL CROWN Down Jacket Windproof Jacket Unisex 3-In-1 Winter Fleece Lining Thic","price":152.33,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/08/12/2a/1786504880639206b70d69d0c79f6c01404c347d73_thumbnail_405x552.jpg","url":"https://www.shein.com/CAMEL-CROWN-Down-Jacket-Windproof-Jacket-Unisex-3-In-1-Winter-Fleece-Lining-Thickened-Outerwear-Hiking-Jacket-p-556095786.html"},
  {"id":212497485,"name_ar":"بليزر أبيض فاخر مطرز بخصر محدد","name_en":"Cioccolato Fashionable Minimalist Luxurious Modern White Women's High-End Embell","price":76.69,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/11/03/72/17621368547cfe0b874aea235fcd871ab356c823f4_thumbnail_405x552.jpg","url":"https://www.shein.com/Cioccolato-Fashionable-Minimalist-Luxurious-Modern-White-Women-s-High-End-Embellished-Waist-Cinching-Blazer-Suitable-For-Evening-Dress-And-Festive-Occasions-p-212497485.html"},
  {"id":900000015,"name_ar":"جاكيت نسائي أنيق قصير","name_en":"xinmonlee Elegant Premium Jacket For Women","price":112.37,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/17/58/179223026217b356867e380f6fb8705e1882aa9a9c_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eg366n3lxd?ismg_ol=G07t6xTAjE5_01_KOC-C"},
  {"id":900000024,"name_ar":"جاكيت دانتيل مخملي أنيق","name_en":"Elegant Velvet Lace Blazer","price":82.47,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202609261266/fab48ae2d9150bf5e322f7d9c3696b6c785b41dc4acea98537e24098ca9b5266_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egf4bdmv76?ismg_ol=E5uQmqAtbxv_01_KOC-C"},
  {"id":900000033,"name_ar":"جاكيت مبطن بياقة فرو","name_en":"Puffer Jacket with Fur Collar","price":70.34,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/07/29/65/1753789847969b10dd4c3b6538ec5d195cc7072476_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egr2g44q06?ismg_ol=F4UmbT19mfj_01_KOC-C"},
  {"id":900000034,"name_ar":"جاكيت مبطن بفرو بيج","name_en":"Beige Puffer Jacket with Fur","price":67.14,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610030634/218f5ccfce98f669c614c78f6b9e4f7105ab9f9c868b10a2c7dfe8d4362e8459_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egrzzn4gp5?ismg_ol=1kKfYYnCtn9_01_KOC-C"},
  {"id":900000042,"name_ar":"جاكيت جينز مطرز بالترتر","name_en":"Sequin Embellished Denim Jacket","price":62.05,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/08/07/fa/17860896816288eb8e4e2fce136166023d1b9c5fba_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eh2unrfbqb?ismg_ol=6HVwdNilayk_01_KOC-C"},
  {"id":900000043,"name_ar":"جاكيت مبطن أسود بفرو","name_en":"Black Puffer Jacket with Fur","price":61.54,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026082521874/30daba77fad15b8acda8e7c75c2b120070decfb9c9f50133aa0629dab4f21fc1_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eh3u6bfm4d?ismg_ol=EJhTL3QLVQa_01_KOC-C"},
  {"id":900000044,"name_ar":"جاكيت جلد تمساح أنيق","name_en":"Crocodile Leather Jacket","price":61.12,"image":"https://img.ltwebstatic.com/v4/j/sxfs/2026/09/01/5c/17882320456285647b2fbea9f5a06d492514cad18e_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eh51kzxir2?ismg_ol=1J19VGNDtMU_01_KOC-C"},
  {"id":28616287,"name_ar":"طقم بليزر وبنطلون بقصة ضيقة","name_en":"SHEIN Cottnline Slim Fit Peak Lapel Blazer And Pants Suit","price":71.49,"image":"https://img.ltwebstatic.com/images3_pi/2024/05/04/62/17147531769c12ff9d345f7cc4a646e2c693a4141d_thumbnail_405x552.jpg","url":"https://www.shein.com/SHEIN-Cottnline-Slim-Fit-Peak-Lapel-Blazer-And-Pants-Suit-p-28616287.html"},
  {"id":900000039,"name_ar":"طقم جاكيت وتنورة أبيض","name_en":"White Jacket and Skirt Set","price":63.86,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/11/17/10/176336866296b56833bfcd926985d443d60d83cb00_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egz0jljhga?ismg_ol=FHITrXRo7WP_01_KOC-C"},
  {"id":316631977,"name_ar":"كارديجان أنيق","name_en":"FLORETTA ALENA Elegant Christmas V-Neck Loose Long Sweater Coat With Rhinestone","price":64.99,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/12/05/46/1764901449ca2faadca248ef9908d1e26b96510f42_thumbnail_405x552.jpg","url":"https://www.shein.com/FLORETTA-LENA-Elegant-Christmas-V-Neck-Loose-Long-Sweater-Coat-With-Rhinestones-Beads-Suitable-For-Autumn-Winter-p-316631977.html"},

  // ---------- حقائب (19) ----------
  {"id":900000438,"name_ar":"حقيبة كلاتش كريستال فاخرة","name_en":"Luxuris Mini Round Design Multi-Color Floral Crystal Clutch Bag","price":58.69,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/11/03/6f/176214464009eb0834952a7fd2d24553531538da0f_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f1x8nlw1gj?ismg_ol=BzBk5GDZ251_01_KOC-C"},
  {"id":900000439,"name_ar":"حقيبة يد تطريز فاخرة","name_en":"2026 New Niche Design Luxury Handbag Premium Embroidered Tote Bag","price":44.81,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/24/ae/1779605444ea8528ed4227c2de0adb83d2c03f9b90_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f1yzslhsp3?ismg_ol=GAq8CbWNAbU_01_KOC-C"},
  {"id":900000440,"name_ar":"حقيبة كتف واسعة خفيفة","name_en":"New Lightweight Luxury Minimalist Women's Handbag Versatile Tote Bag","price":27.45,"image":"https://img.ltwebstatic.com/images3_spmp/2024/05/26/75/1716687651253cff51416ffb760f137286009549e5_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f20uvnd2k8?ismg_ol=1HsqLPRmEAW_01_KOC-C"},
  {"id":900000441,"name_ar":"حقيبة كتف شامواه متعددة الجيوب","name_en":"Autumn/Winter New Niche Design Faux Suede Multi-Compartment Shoulder Tote Bag","price":23.98,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/21/4c/17899841882a5e12498def3a8ee47610783d943c5b_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f23lj6i90o?ismg_ol=B7JcAr7zJPc_01_KOC-C"},
  {"id":900000442,"name_ar":"حقيبة كتف جلد PU فاخرة","name_en":"2026 Women's High-End PU Leather Shoulder Bag Luxury Designer Handbag","price":31.65,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/03/10/22/177310725798ab95d33244b3c3e6c93c6121817468_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f28j3yn6wz?ismg_ol=GJGHoUWIzkz_01_KOC-C"},
  {"id":443152758,"name_ar":"حقيبة سهرة سوداء وحمراء من Valentino","name_en":"Valentino Bags Women's Bag Black/RedÂ Secure Zip ClosureÂ Versatile Design","price":62.59,"image":"https://img.ltwebstatic.com/v4/p/liteapp/2026/06/17/41/1781685260101fb0d86eec9c790e00847e66c3d19f_thumbnail_405x552.png","url":"https://www.shein.com/Valentino-Bags-Women-s-Bag-Black-Red-Secure-Zip-Closure-Versatile-Design-VBS8GA37-ALPHEUS-BLK-City-Walk-Shopping-Weekend-Outing-New-Season-Essential-Polyester-Leather-Polyurethane-p-443152758.html"},
  {"id":546749454,"name_ar":"حقيبة سهرة كريستال فضية كروية صغيرة","name_en":"Ultra-Mini Silver Crystal Ball Evening Bag With Chain, Full Metal Rhinestone Clu","price":64.96,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/09/11/5c/175755267096e1ace5724315dbc2c9ac3a84519e04_thumbnail_405x552.jpg","url":"https://www.shein.com/Ultra-Mini-Silver-Crystal-Ball-Evening-Bag-With-Chain-Full-Metal-Rhinestone-Clutch-Jewelry-Designer-Handbag-For-Wedding-Bride-Prom-Party-Christmas-And-Other-Occasions-Women-s-Gift-p-546749454.html"},
  {"id":900000059,"name_ar":"حقيبة كتف أنيقة","name_en":"Elegant Shoulder Bag","price":96.87,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/02/25/85/17719981683b3cef0ca7487c8926c917a914c88af2_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehqsw9mlpv?ismg_ol=2wSN6RJaJDI_01_KOC-C"},
  {"id":900000060,"name_ar":"حقيبة يد سوداء أنيقة","name_en":"Elegant Black Handbag","price":49.92,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/29/ea/1793255381461526e51b344342a78d0a9aa752d96d_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehrybwzr6w?ismg_ol=1iHNC2OoPPh_01_KOC-C"},
  {"id":900000061,"name_ar":"حقيبة يد بنية فاخرة","name_en":"Luxury Brown Handbag","price":46.61,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/08/11/7c/175489831031b2655a8f25c7606a7cc9409dc586bd_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehsxugzc4d?ismg_ol=5hrGGDNArfV_01_KOC-C"},
  {"id":900000062,"name_ar":"حقيبة يد رمادية أنيقة بتصميم كلاسيكي","name_en":"Elegant Bag","price":42.11,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/09/14/01/1757844905d91f2405badea0ad61248cb9abdf0ea3_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehu595fufo?ismg_ol=14BWl9VkSOs_01_KOC-C"},
  {"id":900000063,"name_ar":"حقيبة يد أنيقة بتصميم بسيط","name_en":"Elegant Bag","price":38.87,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/07/31/33/1753941777d50fb2ae981e4f90b4635a3a44998449_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehv6qqkvx7?ismg_ol=8TV2ucy2Pbc_01_KOC-C"},
  {"id":900000064,"name_ar":"حقيبة كتف أنيقة بتصميم عملي","name_en":"Elegant Bag","price":37.67,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/04/05/4f/17438333212aef57d12072074f418c763c8e307530_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehw69anz98?ismg_ol=BYbooZuU0rE_01_KOC-C"},
  {"id":900000065,"name_ar":"حقيبة يد أنيقة متعددة الاستخدام","name_en":"Elegant Bag","price":36.54,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/04/23/2d/1745416627b03c8dbc9e9b7d4146dbf2ace13880c3_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehx3stjibe?ismg_ol=EB0eiRKHrEa_01_KOC-C"},
  {"id":900000079,"name_ar":"حقيبة لابتوب أنيقة","name_en":"Elegant Laptop Backpack","price":19.25,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/09/12/39/175764890920249f4d68c23725819cea0d029fb8b1_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eio8h4ao1w?ismg_ol=LFywJBU6znF_01_KOC-C"},
  {"id":900000066,"name_ar":"حقيبة داكنة","name_en":"Elegant Jewelry or Accessory","price":31.64,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/03/10/22/177310725798ab95d33244b3c3e6c93c6121817468_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehy1ccijsf?ismg_ol=6JFn5ayDmnN_01_KOC-C"},
  {"id":900000067,"name_ar":"حقيبة برتقالية","name_en":"Elegant Jewelry or Accessory","price":29.68,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/22/dc/17794482320df247b5a513569a51acdf46f3b6fe39_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehzaq233u5?ismg_ol=AIbrgkR7J9R_01_KOC-C"},
  {"id":900000068,"name_ar":"حقيبة يد سوداء أنيقة بتصميم عصري","name_en":"Elegant Jewelry or Accessory","price":27.96,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/08/09/31/17862705827436a151b7de79ab80ca23c5cf0b2460_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ei06ajvzgz?ismg_ol=BSnZ6740y4d_01_KOC-C"},
  {"id":900000069,"name_ar":"حقيبة يد سوداء كلاسيكية","name_en":"Bags Elegant Accessory","price":24.78,"image":"https://img.ltwebstatic.com/images3_spmp/2023/12/18/5f/1702870762317d138b2bbeb22fedd14d79279f4315_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ei1jmbn8zm?ismg_ol=2OnnMyf1VgP_01_KOC-C"},

  // ---------- مجوهرات (22) ----------
  {"id":900000443,"name_ar":"إسوارة مويسانيت فضة إسترليني 925","name_en":"Luxury Minimalist High-End S925 Sterling Silver Moissanite Tennis Bracelet","price":105.88,"image":"https://img.ltwebstatic.com/v4/p/spmp/2026/09/04/bf/178850818950bae4ab855914ee67db9699ea098044_thumbnail_405x552.png","url":"https://onelink.shein.com/62/69f1f3kdlvn4?ismg_ol=99gOIbl3P0w_01_KOC-C"},
  {"id":900000444,"name_ar":"طقم خواتم زفاف مويسانيت فضة 925","name_en":"1 Set Minimalist Luxury S925 Sterling Silver Moissanite Couple Wedding Rings","price":69.46,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/23/41/17901645342a3305cf03fe3a3086f660d891501e1e_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f1h4kibr5o?ismg_ol=7kSdWA6MfNR_01_KOC-C"},
  {"id":900000445,"name_ar":"طقم مجوهرات 4 قطع زركون","name_en":"Middle East Trade Jewelry Necklace Earrings Ring Bracelet 4-Piece Set","price":61.85,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/04/ac/1791080890eaa62548de0f35b84a12759da7efbbf9_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f1jv82enfi?ismg_ol=4GK2LvRe3TP_01_KOC-C"},
  {"id":900000446,"name_ar":"طقم عقد وأقراط مويسانيت فضة 925","name_en":"BLOVEMEE 3pcs Elegant Luxury 925 Sterling Silver Moissanite Heart-Shaped Set","price":35.24,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/23/46/17795195246fef0f941c32052c0015282425b013bf_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f1psbela3v?ismg_ol=3Lcjs5lokFl_01_KOC-C"},
  {"id":900000447,"name_ar":"عقد مويسانيت فضة إسترليني 925","name_en":"KAHOOT A 925 Sterling Silver 2.5-Carat Moissanite Necklace For Women","price":29.3,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/10/27/ad/179308863761a4d0e4e49bc06ed3dd314ad093b520_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f1rbk9qtdd?ismg_ol=DvugTAjJMnb_01_KOC-C"},
  {"id":900000448,"name_ar":"عقد مويسانيت فضة 925 فاخر","name_en":"12ct Luxury Moissanite Necklace In 925 Silver 3.0mm x 120pcs","price":241.32,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/04/28/e7/177735995387623a0639f54c8ad92fcf9b2feabc70_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f3k9nw7u53?ismg_ol=6yxP7VJCy2Z_01_KOC-C"},
  {"id":900000282,"name_ar":"طقم تريكو كاجوال مع أقراط","name_en":"Modelyn Women's Contrast Color V-Neck Casual Daily Summer Knit Long Sleeve Top & Earrings & Skirt Set","price":33.58,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/10/21/2c/17925536153dbbfaf03ee7a115d8bf64979612c3dd_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693c6tm4kh75?ismg_ol=3L7ezSoKWDw_01_KOC-C"},
  {"id":412813265,"name_ar":"فستان دانتيل رومانسي بأكمام متوهجة","name_en":"ZEYLAH Elegant Romantic Lace Patchwork Flare Sleeve Fitted A-Line Dress, Spring/","price":55.89,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/04/02/30/1775108112800ec5c278ea46500146f37f4f6ea59c_thumbnail_405x552.jpg","url":"https://www.shein.com/ZEYLAH-Elegant-Romantic-Lace-Patchwork-Flare-Sleeve-Fitted-A-Line-Dress-Spring-Summer-p-412813265.html"},
  {"id":435377594,"name_ar":"فستان سهرة كتان مطبوع زهور برتقالي ووردي","name_en":"MOTF PREMIUM WOMEN'S LINEN PRINTED DRESS, SPRING/SUMMER VACATION ORANGE FLORAL B","price":62.39,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/04/03/82/17751867270118c98e24c01d5d503828b9f0fcddd0_thumbnail_405x552.jpg","url":"https://www.shein.com/MOTF-PREMIUM-WOMEN-S-LINEN-PRINTED-DRESS-SPRING-SUMMER-VACATION-ORANGE-FLORAL-BOHO-p-435377594.html"},
  {"id":900000013,"name_ar":"فستان سهرة ترتر بشراشيب من MOTF","name_en":"MOTF Soiréza Beaded Sequin Fringe Gown","price":127.04,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/07/01/f4/1782884303f2e9f85d62918b15a65cf94a5c0934cd_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eg0nf7x30u?ismg_ol=0ghSMyY6Bql_01_KOC-C"},
  {"id":900000045,"name_ar":"طقم بلوزة وتنورة بشراشيب","name_en":"Blouse and Fringe Skirt Set","price":60.31,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/09/14/0e/1789355656a7210757c6bb6a332e72ff166fc373ea_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eh6cxqmu5m?ismg_ol=9zefXIqDX8W_01_KOC-C"},
  {"id":436546636,"name_ar":"خاتم فضة 925 مويسانيت 2.1 قيراط","name_en":"KAHOOT A Simple 925 Sterling Silver Ring With A 2.1-Carat Moissanite, Suitable F","price":53.4,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/07/09/da/17835678877e823ea4ec9ff0d416898bc73a8d760e_thumbnail_405x552.jpg","url":"https://www.shein.com/KAHOOT-A-Simple-925-Sterling-Silver-Ring-With-A-2-1-Carat-Moissanite-Suitable-For-Both-Men-And-Women-Perfect-For-Everyday-Wear-Banquets-And-Dates--p-436546636.html"},
  {"id":494421091,"name_ar":"خاتم فضة 925 مويسانيت شكل كمثرى وأخضر","name_en":"BLOVEMEE 1pc Minimalist Fashion 925 Sterling Silver Pear Shape 5x8mmX1pc Emerald","price":62.5,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/23/16/1779523703a8707743d9646010692d096f3db41370_thumbnail_405x552.jpg","url":"https://www.shein.com/BLOVEMEE-1pc-Minimalist-Fashion-925-Sterling-Silver-Pear-Shape-5x8mmX1pc-Emerald-Cut-5x7mmX1pc-Total-2-Carat-Moissanite-Ring-Suitable-For-Women-s-Daily-Wear-Party-Vacation-Valentine-s-Day-Mother-s-Day-Wedding-Anniversary-Jewelry-Gift-p-494421091.html"},
  {"id":554995872,"name_ar":"قلادة فضة إسترليني 925 فاخرة","name_en":"Besthing 1pc S925 Sterling Silver 0.48/2.4/10CT Moissanite Fashion Korean Style ","price":64.06,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/11/65/17891178200db9b285b4f2bcf463a4286e75bab060_thumbnail_405x552.jpg","url":"https://www.shein.com/Besthing-1pc-S925-Sterling-Silver-0-48-2-4-10CT-Moissanite-Fashion-Korean-Style-Hollow-Heart-Full-Rhinestone-Necklace-Women-s-Wedding-Daily-Accessory-Valentine-s-Day-Confession-Gift-p-554995872.html"},
  {"id":419492892,"name_ar":"طقم مجوهرات مويسانيت 3 قطع على شكل ندفة ثلج","name_en":"3pcs Elegant Luxury 925 Sterling Silver 2ct Moissanite Snowflake Earrings & Neck","price":69.65,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/12/fd/1778565625ff59e58a5bfba115d494aacbee4f05af_thumbnail_405x552.jpg","url":"https://www.shein.com/3pcs-Elegant-Luxury-925-Sterling-Silver-2ct-Moissanite-Snowflake-Earrings-Necklace-Set-Suitable-For-Women-s-Daily-Party-Wear-Mother-s-Day-Wedding-Anniversary-Jewelry-Gift-p-419492892.html"},
  {"id":900000051,"name_ar":"عقد مويسانيت أنيق","name_en":"Elegant Moissanite Necklace","price":73.79,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/06/27/a4/17825301159a7a747f183f999b94d6ab9f04367ec4_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehglwip3n7?ismg_ol=CYmrC2OkJm1_01_KOC-C"},
  {"id":900000053,"name_ar":"طقم عقد وأقراط فيروز","name_en":"Turquoise Necklace & Earrings Set","price":46.23,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/07/07/d0/1783417416f6a49bed4710d23c596131f5965ea178_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehistr4hih?ismg_ol=1osPn1EqG5f_01_KOC-C"},
  {"id":900000054,"name_ar":"أقراط دائرية مرصعة","name_en":"Diamond Hoop Earrings","price":43.43,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/04/16/0e/1776331803cc7d59df1585524ee796e2cbf5e43394_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehjscb5gyh?ismg_ol=GjghlwNROrd_01_KOC-C"},
  {"id":900000056,"name_ar":"خاتم مويسانيت أخضر","name_en":"Green Moissanite Ring","price":35.43,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/08/21/3e/1787304245a0e894fe3b772ca3dd245badbce62de8_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehm18ksf9l?ismg_ol=2rTxlnqplIA_01_KOC-C"},
  {"id":900000057,"name_ar":"عقد مويسانيت ذهبي","name_en":"Gold Moissanite Necklace","price":33.45,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/04/16/bd/17763297150320cc59fbb92e3363f3a51862259217_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehn6o87onq?ismg_ol=La1wIg4Bprg_01_KOC-C"},
  {"id":900000058,"name_ar":"أقراط مرصعة أنيقة","name_en":"Elegant Studded Hoop Earrings","price":26.64,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/05/25/bc/17796926774772eb6c12eadbfeeb73d081788144ee_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehp3qb5lqv?ismg_ol=2KLxzb3Jhjb_01_KOC-C"},
  {"id":900000076,"name_ar":"خاتم ذكي أنيق","name_en":"Smart Fashion Ring","price":20.86,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/07/06/05/178332296422358e90a1a385f6ed5478824088a6e0_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eihtmi6cqr?ismg_ol=6ebvwORXwr3_01_KOC-C"},

  // ---------- ساعات (12) ----------
  {"id":900000449,"name_ar":"ساعة ميكانيكية رجالية ONOLA","name_en":"ONOLA Brand Mechanical Luxury Men's Automatic Wristwatch","price":42.2,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/07/18/34/17843461148689c49a20e542f5a3abaf33275a4ef6_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f1mxpsqfbk?ismg_ol=4PdYzzqR16N_01_KOC-C"},
  {"id":900000450,"name_ar":"ساعة أوتوماتيك رجالية ONOLA","name_en":"ONOLA Brand Men's Automatic Mechanical Watch Business Casual Waterproof","price":40.24,"image":"https://img.ltwebstatic.com/v4/p/spmp/2026/07/11/67/1783751747da0c19824953fe8839ddc960d727e16d_square_thumbnail_405x552.png","url":"https://onelink.shein.com/62/69f1ogynwnxe?ismg_ol=FE8aJ8B2ldk_01_KOC-C"},
  {"id":900000451,"name_ar":"ساعة ذكية بكاميرا SENBONO","name_en":"SENBONO Smart Watch With Camera Dynamic Watch Faces Wireless Call","price":29.26,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/06/02/50/1748848607a89204371eadba861ea8ccb3f991e368_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f2bpjrmixd?ismg_ol=GcGRK4rKRJz_01_KOC-C"},
  {"id":900000070,"name_ar":"ساعة أنيقة كلاسيكية","name_en":"watch","price":41.26,"image":"https://img.ltwebstatic.com/images3_spmp/2025/02/26/c0/1740556805599c7adcf87aa59b011097ce14f2ea57_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eiah8d0wb9?ismg_ol=0DePBtupCZq_01_KOC-C"},
  {"id":900000071,"name_ar":"ساعة ذكية متعددة الوظائف","name_en":"smart watch","price":29.87,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/09/23/ea/1758594657db74a659f886374a49311b9dbee82eea_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eibqm2m5qc?ismg_ol=LPIStubtl0v_01_KOC-C"},
  {"id":900000072,"name_ar":"ساعة أنيقة بتصميم بسيط","name_en":"watch","price":28.09,"image":"https://img.ltwebstatic.com/v4/p/spmp/2025/03/25/e1/1742868362fc4f84350de9b11c487eace1f69be077_square_thumbnail_405x552.png","url":"https://onelink.shein.com/60/68eicq4mmg18?ismg_ol=2qV1U1Tc5tz_01_KOC-C"},
  {"id":900000073,"name_ar":"ساعة ذكية بتصميم عصري","name_en":"smart watch","price":27.44,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/04/16/be/1776324119ee41de96fcd18a33d61705a7f244ac8c_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eidzic9t76?ismg_ol=8i3kY4xnExw_01_KOC-C"},
  {"id":900000055,"name_ar":"ساعة ميكانيكية أنيقة","name_en":"Elegant Mechanical Watch","price":38.63,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/06/09/41/17809955185b123cefea4b7aab0adfb2c72af715c6_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ehkxrylfn0?ismg_ol=BDq8VKQKah5_01_KOC-C"},
  {"id":900000075,"name_ar":"ساعة نسائية أنيقة","name_en":"Elegant Women's Watch","price":22.0,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/05/07/a0/1746582206335a7f7aadce2d9a18e53ee1cbde06a1_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eigo6uqe6p?ismg_ol=4asiZ52EGa8_01_KOC-C"},
  {"id":900000077,"name_ar":"ساعة ذكية نسائية","name_en":"Women's Smart Watch","price":20.12,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/11/16/60/179479591288a01fded6b23c2ab2d891410f3ec7de_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eij4z8tkdf?ismg_ol=LsNZVMFibXJ_01_KOC-C"},
  {"id":900000078,"name_ar":"ساعة ذكية ذهبية","name_en":"Gold Smart Watch","price":18.81,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/07/04/1f/1751609912905562e5eb9414be0fe199bcb066aa58_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eikecyetr0?ismg_ol=9LMASyy91lI_01_KOC-C"},
  {"id":900000074,"name_ar":"ساعة أنيقة بإكسسوار مميز","name_en":"Watch Elegant Accessory","price":23.93,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/04/25/bf/1777082281a24d89708a280b1f929ff187b3343662_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68eif8w1v2r8?ismg_ol=7SVkXqRIX9C_01_KOC-C"},

  // ---------- أطقم نوم وبيجامات (7) ----------
  {"id":900000452,"name_ar":"طقم روب ساتان وبنطلون واسع","name_en":"KIZN Satin Kimono Robe And Wide Leg Pants Co-Ord Set","price":45.38,"image":"https://img.ltwebstatic.com/v4/j/sxfs/2026/10/08/30/1791446024407832c2ebf313dda116f1bab06d133b_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f0rd7zviwz?ismg_ol=K6e1qn5IReo_01_KOC-C"},
  {"id":900000453,"name_ar":"طقم بيجامة كاروهات (مقاس كبير)","name_en":"Dazy Plus 2pcs Plaid Minimalist Mid-Length Robe & Straight Pants Pajama Set","price":34.11,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/10/09/6a/17915308485c3225e6df0d62fe95c33e4ffd0d0b28_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f0t2dybthi?ismg_ol=Ll5KoxdsTsE_01_KOC-C"},
  {"id":900000454,"name_ar":"طقم بيجامة شتوي صوف دافئ","name_en":"LUVLETTE Autumn And Winter Fuzzy Fleece Button-Up & Pants Loungewear Pajama Set","price":31.71,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026102627847/a64ce1ef4e7da53abd767134bc71ac216b5272cd880f8418518c1d858c8d8fca_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f0vr2gvwyy?ismg_ol=Fg601B0t6ls_01_KOC-C"},
  {"id":900000455,"name_ar":"روب شتوي بغطاء رأس","name_en":"SHEIN Contrast Color Pom Pom Hooded Jacquard Fleece Cozy Robe","price":25.05,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/10/21/e1/176101011177cbebab53d5e410a419c2d7c97eef8c_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f0zbbgpx9b?ismg_ol=AK5lb12ZiiO_01_KOC-C"},
  {"id":900000456,"name_ar":"طقم بيجامة فيونكة فرو","name_en":"SweetSlumber Women's Cute Bow Plush Pajama Set","price":22.65,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/10/16/de/179211853828ff04482a1b7308e8a30bf752488f39_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f129v59qmk?ismg_ol=La91iyqG7cj_01_KOC-C"},
  {"id":900000237,"name_ar":"روب طويل مرصع بالكريستال","name_en":"MOTF PREMIUM WOMEN'S RHINESTONE DESIGN LONG SLEEVE WAIST KNOT ELEGANT ROBE","price":35.18,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/10/23/ef/1792759237a05de4c2baa5682ed46dac027f7d3ea5_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/6939eqrowaca?ismg_ol=7vzqpt55I48_01_KOC-C"},
  {"id":900000253,"name_ar":"روب طويل يومي مطرز","name_en":"Al Najma Women's Beaded Mesh Fabric Casual Loose Daily Long Robe","price":43.72,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026101224689/6fade5c9f7fa7b3a9569f0f9be5f06acd6e7e3c5f26ca57b8b4816e7cef693f9_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693ai5ewx55k?ismg_ol=GMMyIvvZdUJ_01_KOC-C"},

  // ---------- أطقم وبدلات (19) ----------
  {"id":900000457,"name_ar":"طقم زي بابا نويل فاخر","name_en":"1 Set Adult Luxury Christmas Costume Outfit Burgundy Santa Claus Costume","price":33.57,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/11/18/27/17949672367a758a99382c5c19aa5e9fa0328ed257_square_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f39b1p807w?ismg_ol=2hZEwh1azeL_01_KOC-C"},
  {"id":900000265,"name_ar":"طقم عباية عربية بياقة واقفة","name_en":"Al Najma Women's 2pcs Arabic Abaya Set With Stand Collar And Frog Buttons","price":30.52,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610313113/eb611dac87c3305e368900a0eea1c2e2c546e4a79714979bade9f3833a17ddb6_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693bbsumu4i2?ismg_ol=11Psd13UUOu_01_KOC-C"},
  {"id":900000268,"name_ar":"طقم بلوزة وتنورة مزين باللؤلؤ","name_en":"Modelyn Women's Faux Pearl Decor Long Sleeve Top And Skirt Casual 2 Pieces Set","price":46.37,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/10/26/0e/17929929563558e0b9473e41810983f9a1a9887fa5_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693bn3b00q4p?ismg_ol=AawTAvjIuAo_01_KOC-C"},
  {"id":900000270,"name_ar":"طقم تريكو بلوزة وتنورة","name_en":"Modelyn Women's Solid Color Long Sleeve Top And Skirt Casual Elegant Knit 2 Pieces Set","price":42.64,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026110919070/2e966367eaa39f389ab83edf2e5b7d314120aa2d489aea56a8d47d732247a38b_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693bpxwlvksh?ismg_ol=KWk1FC59YIM_01_KOC-C"},
  {"id":900000274,"name_ar":"طقم بلوزة وتنورة بليسيه فرنسي","name_en":"Modelyn Women's Single-Breasted Long Sleeve Top And Pleated Skirt Casual French Romantic Elegant 2 Pieces Set","price":36.14,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610196466/4080fff8851aa047a39de0db0d40fa8ecab0dd51809faa76ad4a1675785c4d50_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693bw0x1f2og?ismg_ol=1M3GJSuUAln_01_KOC-C"},
  {"id":900000276,"name_ar":"طقم سويتر بأكمام واسعة","name_en":"Modelyn Women's Autumn/Winter Flared Sleeve High Waist Slimming Sweater 2 Pieces Set","price":35.34,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610211973/65af54c1fba50dc0cfd563a9c8975ba382499fec41c4628d3951e819158757ac_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693bz1fqm3a0?ismg_ol=JlgVUyKnayf_01_KOC-C"},
  {"id":900000277,"name_ar":"طقم سويتر مفتوح من الأمام","name_en":"Modelyn Women's Fall Fashion Office Daily Versatile Open Front Sweater Set","price":35.13,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026092424786/758f920d102b84c4fa0680d739524cff51501eb68d0b9a5354b149e38e01cf72_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693c00yamdjg?ismg_ol=6b3umiSna4F_01_KOC-C"},
  {"id":900000279,"name_ar":"طقم سويتر وبنطلون تريكو","name_en":"Modelyn Women's Solid Color Stand Collar Bell Sleeve Sweater And Knitted Pants Elegant Set","price":34.64,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/09/08/5f/17888464351858fcdb0724dbefc7907d32bb31a24e_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693c2loqg3o9?ismg_ol=5b5nHCNU2zI_01_KOC-C"},
  {"id":900000281,"name_ar":"طقم قميص وتنورة بليسيه (مقاس كبير)","name_en":"Modelyn Plus Size Women Faux Pearl Decor Asymmetric Hem Long Shirt And Pleated Skirt","price":34.38,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026101326292/b90d6b542efd89a4238d4c49e5593dc157e0fff3bc223cd3e24fa8199763889b_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693c5ccaizx8?ismg_ol=0VsLx6uR2qo_01_KOC-C"},
  {"id":900000283,"name_ar":"طقم سويتر بياقة بولو مطرز","name_en":"Modelyn Women's Beaded Polo Collar Sweater 2 Pieces Set","price":32.93,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026092228303/0850156c25efbf4e027d158246b82fa7cc21ed3c389378e8f67f23a19ea15bb6_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693c8sn8mgbt?ismg_ol=CCoOkxPuR2d_01_KOC-C"},
  {"id":900000287,"name_ar":"طقم سويتر طويل بياقة V","name_en":"Modelyn Women's Premium V-Neck Cable Knit Long Bodycon Sweater 2 Pieces Set","price":30.57,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026091728245/4025c3a2d36a040b9726fd0c59ebf45b9d954db5579f136ca6c4ee76e71a7106_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693cgewjas6s?ismg_ol=0DvwSu6kfw7_01_KOC-C"},
  {"id":900000291,"name_ar":"طقم سويتر أنيق","name_en":"Modelyn Women's Solid Color Elegant Sweater 2-Piece Set","price":27.71,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026102322034/47ad454122e4f6854361e5353e0565044da96daefc273d302e86e6f3d3f22436_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693co72xb9yc?ismg_ol=AlO1hF9KbtX_01_KOC-C"},
  {"id":900000292,"name_ar":"طقم بلوزة بياقة قميص وبنطلون واسع","name_en":"Modelyn Women's Fall Elegant Shirt Collar 3D Applique Decor Blouse & Wide Leg Pants 2pcs Set","price":27.45,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026082519373/d69ffa23b792294df2a021d3c09d1f632d39a35bb114c65010b1aeedb5a93384_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693cpkep4nbr?ismg_ol=J0G7sEalb0Q_01_KOC-C"},
  {"id":900000293,"name_ar":"طقم جينز أزرق بأزرار معدنية","name_en":"Modelyn Fashionable Women's Set, Elegant Metal Button Decor Long Sleeve Blue Denim Top And Wide Leg Pants","price":27.07,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/09/30/e6/17592372666ac7fde0e73c0e18c65f5f97fd0e99ca_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693crpcwisde?ismg_ol=0A4OOslIbTm_01_KOC-C"},
  {"id":900000294,"name_ar":"طقم قميص وبنطلون أنيق (مقاس كبير)","name_en":"Modelyn Plus Size Elegant Business Metal Buckle Decor Shirt And Elegant Trousers 2pcs Set","price":26.92,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/06/02/9c/1780368656b9aa1900a0d7214175bba9d058793428_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693ct4noynmp?ismg_ol=B2UQvZf6jps_01_KOC-C"},
  {"id":900000295,"name_ar":"طقم تريكو بلوزة وتنورة بلونين","name_en":"Modelyn Women's Contrast Color Long Sleeve Top And Skirt Knit Two Pieces Set","price":26.84,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026102813697/cc0f6e32e5b9978cd9c06f9426c379ec38b73864c8d7a38df8277833ada38861_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693cu84bolzx?ismg_ol=0OIH1SPqbse_01_KOC-C"},
  {"id":566822224,"name_ar":"طقم تويد من قطعتين بأزرار معدنية","name_en":"Arave French Elegant Two-Tone Coarse Wool Tweed Suit With Metal Zipper Decor, Br","price":58.49,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610136476/e22e859722cb751d9fe5b0c38f56cfc8dc3610c43e0c08bce29f1e37af5dd5f0_thumbnail_405x552.jpg","url":"https://www.shein.com/Arave-French-Elegant-Two-Tone-Coarse-Wool-Tweed-Suit-With-Metal-Zipper-Decor-Broad-Shoulder-Top-And-Mini-Skirt-2-Pieces-Set-Blue-And-White-Fall-p-566822224.html"},
  {"id":73549174,"name_ar":"طقم من قطعتين مطبوع زهور بياقة V","name_en":"Anewsta Elaire 2pcs Women Holiday Elegant V-Neck Long Sleeve Floral Print Top An","price":89.96,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/05/27/2c/17483098039176245f8a563743a94ad91684dfb363_thumbnail_405x552.jpg","url":"https://www.shein.com/Anewsta-Elaire-2pcs-Women-Holiday-Elegant-V-Neck-Long-Sleeve-Floral-Print-Top-And-Wide-Leg-Pants-Set-For-Spring-Summer-Festival-Graduation-p-73549174.html"},
  {"id":449984627,"name_ar":"جمبسوت سهرة","name_en":"Dancing Leopard Baby Blue Sequin Halterneck Wide Leg Jumpsuit, Evening Party Out","price":59.28,"image":"https://img.ltwebstatic.com/v4/j/sxfs/2026/04/23/ac/1776940525efb6b1031b7bc92eb1ffa9a1d4a6dde2_thumbnail_405x552.jpg","url":"https://www.shein.com/Dancing-Leopard-Baby-Blue-Sequin-Halterneck-Wide-Leg-Jumpsuit-Evening-Party-Outfit-p-449984627.html"},

  // ---------- تنانير (2) ----------
  {"id":564403605,"name_ar":"تنورة شمواه غير متماثلة قصة A","name_en":"Korean Style Asymmetrical A-Line High Waist Suede Skirt, Versatile Elegant Autum","price":56.24,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/09/05/a5/17886004150797e47a4e53e2374d7714781e8d53fc_thumbnail_405x552.jpg","url":"https://www.shein.com/Korean-Style-Asymmetrical-A-Line-High-Waist-Suede-Skirt-Versatile-Elegant-Autumn-Travel-Casual-Vacation-p-564403605.html"},
  {"id":74766976,"name_ar":"تنورة أنيقة بكشكشة وتفاصيل كريستال","name_en":"MOTF PREMIUM RUFFLE HEM RHINESTONE DETAIL SKIRT","price":62.39,"image":"https://img.ltwebstatic.com/v4/j/pi/2025/06/09/54/1749441060446b48212fb81153a8f78746f340acd4_thumbnail_405x552.jpg","url":"https://www.shein.com/MOTF-PREMIUM-RUFFLE-HEM-RHINESTONE-DETAIL-SKIRT-p-74766976.html"},

  // ---------- بلوزات وتوبات (3) ----------
  {"id":900000289,"name_ar":"بلوزة بأكمام قصيرة وزهور ثلاثية الأبعاد","name_en":"Modelyn New Asymmetrical Cap Sleeve Top With Handmade 3D Floral Decor","price":28.78,"image":"https://img.ltwebstatic.com/v4/j/pi/2026/07/29/af/17853119817b83e25266cdb3c9b946964a992ae583_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693ckkuve3jk?ismg_ol=EJJctX4t4ui_01_KOC-C"},
  {"id":565426835,"name_ar":"سويت شيرت أنيق","name_en":"BABYPHAT Leopard Print Full-Zip Oversized Sweatshirt With Long Sleeves And Scrip","price":52.53,"image":"https://img.ltwebstatic.com/v4/j/sxfs/2026/09/09/e3/178895772861a9309eaebb80fca40e2e3a4439916d_thumbnail_405x552.jpg","url":"https://www.shein.com/BABYPHAT-Leopard-Print-Full-Zip-Oversized-Sweatshirt-With-Long-Sleeves-And-Script-Logo-Detail-For-Fall-Winter-p-565426835.html"},
  {"id":900000036,"name_ar":"بلوزة كشمير أنيقة","name_en":"Elegant Cashmere Sweater","price":65.67,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202608255208/77f032e04a86301caac42bb202b024b989f8158ba4ad75b8b39735bde300176c_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egvcciwzyf?ismg_ol=0DpY1gUMzHV_01_KOC-C"},

  // ---------- أخرى (9) ----------
  {"id":900000436,"name_ar":"بنطلون رياضي شتوي GLOWMODE","name_en":"GLOWMODE Heavyweight Fleece Wide Leg Joggers With Side Pockets","price":26.65,"image":"https://img.ltwebstatic.com/v4/j/dps/PS2026111320719/277d70b4ba64b35f2eaef4a863b435dd0acda7cb430316eea40019beabfa04c7_thumbnail_405x552.jpg","url":"https://onelink.shein.com/62/69f2xsp80mxq?ismg_ol=320gZ1Q90m6_01_KOC-C"},
  {"id":900000257,"name_ar":"عباية فاخرة مزينة باللؤلؤ","name_en":"Al Najma Plus Size Women's Faux Pearl Decorated Fashion Party Formal Abaya","price":40.51,"image":"https://img.ltwebstatic.com/v4/j/smartflow/2026/09/07/33/1788774017c2a3843a8f3aae226911f27a86e341f5_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693ao2i92d78?ismg_ol=L3hvovRyFFG_01_KOC-C"},
  {"id":900000259,"name_ar":"قفطان طويل مطرز باللؤلؤ","name_en":"Al Najma Al-Adha Women Elegant Pearl Embroidery Patchwork Front Pleated Long Sleeve Kaftan","price":37.36,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610104403/cc2c82be7b36f4a8618f7e89708c7e1128e893a8dc1c447f34d3b2d57b1b3327_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693argu61rmg?ismg_ol=EdwP6qXqFeN_01_KOC-C"},
  {"id":900000261,"name_ar":"عباية طويلة فتحة أمامية بلون كاكي","name_en":"Al Najma Plus Size Women's Khaki Ruffle Collar Long Open Abaya","price":35.18,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610173452/91725c6f71fdbaaa393cf032aa7258a0a3fd2cc8c552e9e1659e5a71b5efe5e0_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693avkthhvsb?ismg_ol=AzHH6sushIl_01_KOC-C"},
  {"id":900000263,"name_ar":"عباية دانتيل أنيقة بياقة (مقاس كبير)","name_en":"Al Najma Women's Lapel Collar Ruffle Long Sleeve Lace Patchwork Loose Elegant Plus Size Abaya","price":32.25,"image":"https://img.ltwebstatic.com/v4/j/dps/PS202610236134/30c8cfff2a2c61ae22799840d429f19e52ad9a9e9f8c052fa151b539b4648069_thumbnail_405x552.jpg","url":"https://onelink.shein.com/61/693b582xbjh1?ismg_ol=INk8CUxQiQf_01_KOC-C"},
  {"id":900000022,"name_ar":"عباية سهرة مطرزة فاخرة","name_en":"Luxury Embroidered Evening Abaya","price":81.2,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/11/14/26/1794636430a0ac707d52fcbb64f05c484e33629a35_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68egctg2ugc1?ismg_ol=H3QIkBRekCU_01_KOC-C"},
  {"id":900000109,"name_ar":"عباية زرقاء أنيقة","name_en":"Elegant Blue Abaya","price":18.12,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/07/10/33/1783668961cc57518f86189d09bccd78956c1028fc_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejx6egvdvz?ismg_ol=8Voubg9p7BF_01_KOC-C"},
  {"id":900000110,"name_ar":"عباية بنية أنيقة","name_en":"Elegant Brown Abaya","price":17.12,"image":"https://img.ltwebstatic.com/v4/j/spmp/2025/09/26/07/17588800552857d5932c23b592bf74eb5c6b88481a_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejxzzxk7kd?ismg_ol=7vOYRdIViEA_01_KOC-C"},
  {"id":900000111,"name_ar":"عباية زرقاء واسعة","name_en":"Flowy Blue Abaya","price":16.26,"image":"https://img.ltwebstatic.com/v4/j/spmp/2026/06/13/59/1781322173e190002dcdcee9d393f0c6c1daa1c88c_thumbnail_405x552.jpg","url":"https://onelink.shein.com/60/68ejytle7mla?ismg_ol=KJRCTxfbKD4_01_KOC-C"},
];
