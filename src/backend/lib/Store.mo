import Types "../types";
import List "mo:core/List";

module {
  public func seedCategories(cats : List.List<Types.Category>) {
    cats.add({ id = "fashion"; name = "Fashion"; icon = "👗"; subcategories = ["Men's Clothing", "Women's Clothing", "Kids Fashion", "Bags & Wallets"] });
    cats.add({ id = "beauty"; name = "Beauty & Personal Care"; icon = "💄"; subcategories = ["Bath & Shower", "Fragrances", "Hair Accessories", "Manicure & Pedicure", "Health & Personal Care"] });
    cats.add({ id = "electronics"; name = "Electronics & Gadgets"; icon = "📱"; subcategories = ["Mobiles", "Phone Covers", "Computer Accessories", "Small Electronics", "Watches"] });
    cats.add({ id = "home-kitchen"; name = "Home & Kitchen"; icon = "🏠"; subcategories = ["Home Essentials", "Kitchen Essentials", "Home Decor", "Kitchen Decor"] });
    cats.add({ id = "jewelry"; name = "Jewelry"; icon = "💍"; subcategories = ["Men's Jewellery", "Women's Jewellery", "Bracelets", "Rings", "Necklaces"] });
    cats.add({ id = "kids-baby"; name = "Kids & Baby"; icon = "🧸"; subcategories = ["Baby Products", "Toys", "Kids Fashion"] });
    cats.add({ id = "gifts"; name = "Gifts & Occasions"; icon = "🎁"; subcategories = ["Men's Gifts", "Women's Gifts", "Children Gifts", "Birthday Gifts", "Kitchen Gifts", "Gift Boxes & Bags"] });
    cats.add({ id = "automotive"; name = "Automotive"; icon = "🚗"; subcategories = ["Car Accessories", "Bike Accessories", "Cleaning & Tools"] });
  };

  public func seedProducts(prods : List.List<Types.Product>) {
    // FASHION (8 products)
    prods.add({
      id = 1; name = "Men's Slim Fit T-Shirt"; category = "fashion"; subcategory = "Men's Clothing";
      price = 499; originalPrice = ?699;
      description = "Trendy slim fit cotton t-shirt for men. Perfect for casual everyday wear with a modern look.";
      features = ["100% Pure Cotton", "Slim Fit Cut", "Machine Washable", "Available in Multiple Colors", "Breathable Fabric"];
      images = ["https://picsum.photos/seed/mensslimfit/400/400", "https://picsum.photos/seed/mensslimfit2/400/400", "https://picsum.photos/seed/mensslimfit3/400/400"];
      rating = 4.5; reviewCount = 128; stock = 50; isNew = false; isTrending = true; isFeatured = true;
    });
    prods.add({
      id = 2; name = "Men's Formal Shirt"; category = "fashion"; subcategory = "Men's Clothing";
      price = 899; originalPrice = ?1199;
      description = "Classic formal shirt for men. Ideal for office, meetings, and formal events.";
      features = ["Premium Cotton Blend", "Regular Fit", "Full Sleeves", "Wrinkle Resistant", "Easy Iron"];
      images = ["https://picsum.photos/seed/mensformalshirt/400/400", "https://picsum.photos/seed/mensformalshirt2/400/400", "https://picsum.photos/seed/mensformalshirt3/400/400"];
      rating = 4.3; reviewCount = 95; stock = 40; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 3; name = "Women's Kurti Set"; category = "fashion"; subcategory = "Women's Clothing";
      price = 1199; originalPrice = ?1599;
      description = "Beautiful ethnic kurti set for women. Perfect for festive occasions and daily wear.";
      features = ["Rayon Fabric", "Floral Print", "Includes Dupatta", "Easy Wash", "Comfortable Fit"];
      images = ["https://picsum.photos/seed/womenskurtiset/400/400", "https://picsum.photos/seed/womenskurtiset2/400/400", "https://picsum.photos/seed/womenskurtiset3/400/400"];
      rating = 4.7; reviewCount = 210; stock = 35; isNew = true; isTrending = true; isFeatured = true;
    });
    prods.add({
      id = 4; name = "Women's Saree"; category = "fashion"; subcategory = "Women's Clothing";
      price = 2499; originalPrice = ?3499;
      description = "Elegant silk-blend saree for women. Perfect for weddings, parties, and special occasions.";
      features = ["Silk Blend Fabric", "Zari Border", "Includes Blouse Piece", "Rich Texture", "Traditional Design"];
      images = ["https://picsum.photos/seed/womenssaree/400/400", "https://picsum.photos/seed/womenssaree2/400/400", "https://picsum.photos/seed/womenssaree3/400/400"];
      rating = 4.6; reviewCount = 178; stock = 20; isNew = false; isTrending = false; isFeatured = true;
    });
    prods.add({
      id = 5; name = "Kids' Cotton Frock"; category = "fashion"; subcategory = "Kids Fashion";
      price = 699; originalPrice = null;
      description = "Adorable cotton frock for little girls. Comfortable, colorful and easy to wear.";
      features = ["Soft Cotton", "Vibrant Colors", "Easy Closure", "Machine Washable", "Ages 2-10 Years"];
      images = ["https://picsum.photos/seed/kidscottonfrock/400/400", "https://picsum.photos/seed/kidscottonfrock2/400/400", "https://picsum.photos/seed/kidscottonfrock3/400/400"];
      rating = 4.4; reviewCount = 67; stock = 45; isNew = true; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 6; name = "Kids' Denim Jeans"; category = "fashion"; subcategory = "Kids Fashion";
      price = 799; originalPrice = ?999;
      description = "Stylish denim jeans for kids. Durable and comfortable for everyday play and school.";
      features = ["Denim Fabric", "Adjustable Waist", "5-Pocket Design", "Durable Stitching", "Ages 3-12 Years"];
      images = ["https://picsum.photos/seed/kidsdenimjeans/400/400", "https://picsum.photos/seed/kidsdenimjeans2/400/400", "https://picsum.photos/seed/kidsdenimjeans3/400/400"];
      rating = 4.2; reviewCount = 53; stock = 30; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 7; name = "Leather Wallet"; category = "fashion"; subcategory = "Bags & Wallets";
      price = 399; originalPrice = ?599;
      description = "Premium leather wallet for men. Slim design with multiple card slots and cash compartment.";
      features = ["Genuine Leather", "Multiple Card Slots", "RFID Blocking", "Slim Profile", "Durable Zipper"];
      images = ["https://picsum.photos/seed/leatherwallet/400/400", "https://picsum.photos/seed/leatherwallet2/400/400", "https://picsum.photos/seed/leatherwallet3/400/400"];
      rating = 4.5; reviewCount = 312; stock = 80; isNew = false; isTrending = true; isFeatured = false;
    });
    prods.add({
      id = 8; name = "Stylish Backpack"; category = "fashion"; subcategory = "Bags & Wallets";
      price = 1499; originalPrice = ?1999;
      description = "Trendy and spacious backpack for college and travel. Water-resistant with laptop compartment.";
      features = ["Water Resistant", "Laptop Compartment", "USB Charging Port", "Multiple Pockets", "Adjustable Straps"];
      images = ["https://picsum.photos/seed/stylishbackpack/400/400", "https://picsum.photos/seed/stylishbackpack2/400/400", "https://picsum.photos/seed/stylishbackpack3/400/400"];
      rating = 4.6; reviewCount = 189; stock = 25; isNew = true; isTrending = true; isFeatured = true;
    });

    // BEAUTY (6 products)
    prods.add({
      id = 9; name = "Rose Face Wash"; category = "beauty"; subcategory = "Bath & Shower";
      price = 249; originalPrice = ?349;
      description = "Gentle rose-infused face wash for glowing skin. Removes dirt and impurities while keeping skin moisturized.";
      features = ["Rose Extract", "Paraben Free", "Sulphate Free", "Suitable for All Skin Types", "200ml Pack"];
      images = ["https://picsum.photos/seed/rosefacewash/400/400", "https://picsum.photos/seed/rosefacewash2/400/400", "https://picsum.photos/seed/rosefacewash3/400/400"];
      rating = 4.3; reviewCount = 445; stock = 100; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 10; name = "Luxury Perfume EDP"; category = "beauty"; subcategory = "Fragrances";
      price = 1999; originalPrice = ?2799;
      description = "Premium Eau de Parfum with long-lasting floral and woody notes. Ideal for all occasions.";
      features = ["Long Lasting 8+ Hours", "Floral & Woody Notes", "100ml Bottle", "Imported Fragrance", "Elegant Packaging"];
      images = ["https://picsum.photos/seed/luxuryperfume/400/400", "https://picsum.photos/seed/luxuryperfume2/400/400", "https://picsum.photos/seed/luxuryperfume3/400/400"];
      rating = 4.7; reviewCount = 287; stock = 60; isNew = false; isTrending = true; isFeatured = true;
    });
    prods.add({
      id = 11; name = "Hair Straightener"; category = "beauty"; subcategory = "Hair Accessories";
      price = 1299; originalPrice = ?1799;
      description = "Professional ceramic hair straightener with temperature control. Gives salon-smooth hair at home.";
      features = ["Ceramic Plates", "Adjustable Temperature", "Fast Heat Up 30s", "Auto Shutoff", "Anti-Scald Design"];
      images = ["https://picsum.photos/seed/hairstraightener/400/400", "https://picsum.photos/seed/hairstraightener2/400/400", "https://picsum.photos/seed/hairstraightener3/400/400"];
      rating = 4.4; reviewCount = 156; stock = 30; isNew = true; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 12; name = "Manicure Kit Set"; category = "beauty"; subcategory = "Manicure & Pedicure";
      price = 449; originalPrice = null;
      description = "Complete 11-piece manicure and pedicure kit. Stainless steel tools in a stylish carrying case.";
      features = ["11 Piece Set", "Stainless Steel Tools", "Carry Case Included", "Nail Clipper & Filer", "Easy to Clean"];
      images = ["https://picsum.photos/seed/manicurekit/400/400", "https://picsum.photos/seed/manicurekit2/400/400", "https://picsum.photos/seed/manicurekit3/400/400"];
      rating = 4.2; reviewCount = 98; stock = 70; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 13; name = "Vitamin C Serum"; category = "beauty"; subcategory = "Health & Personal Care";
      price = 599; originalPrice = ?799;
      description = "Brightening Vitamin C serum for glowing, even-toned skin. Reduces dark spots and fine lines.";
      features = ["20% Vitamin C", "Hyaluronic Acid", "Anti-Aging Formula", "Dermatologist Tested", "30ml Bottle"];
      images = ["https://picsum.photos/seed/vitamincserum/400/400", "https://picsum.photos/seed/vitamincserum2/400/400", "https://picsum.photos/seed/vitamincserum3/400/400"];
      rating = 4.6; reviewCount = 523; stock = 90; isNew = true; isTrending = true; isFeatured = true;
    });
    prods.add({
      id = 14; name = "Hair Growth Oil"; category = "beauty"; subcategory = "Health & Personal Care";
      price = 349; originalPrice = ?449;
      description = "Ayurvedic hair growth oil enriched with bhringraj, amla and coconut oil for strong healthy hair.";
      features = ["Bhringraj Extract", "Amla & Coconut Oil", "Reduces Hair Fall", "Promotes Growth", "200ml Pack"];
      images = ["https://picsum.photos/seed/hairgrowthoil/400/400", "https://picsum.photos/seed/hairgrowthoil2/400/400", "https://picsum.photos/seed/hairgrowthoil3/400/400"];
      rating = 4.3; reviewCount = 367; stock = 120; isNew = false; isTrending = false; isFeatured = false;
    });

    // ELECTRONICS (7 products)
    prods.add({
      id = 15; name = "Wireless Earbuds"; category = "electronics"; subcategory = "Small Electronics";
      price = 1299; originalPrice = ?1999;
      description = "True wireless earbuds with active noise cancellation and 30-hour battery life. Crystal clear sound quality.";
      features = ["Active Noise Cancellation", "30Hr Battery", "IPX5 Waterproof", "Fast Charging", "Bluetooth 5.3"];
      images = ["https://picsum.photos/seed/wirelessearbuds/400/400", "https://picsum.photos/seed/wirelessearbuds2/400/400", "https://picsum.photos/seed/wirelessearbuds3/400/400"];
      rating = 4.6; reviewCount = 892; stock = 55; isNew = true; isTrending = true; isFeatured = true;
    });
    prods.add({
      id = 16; name = "Phone Cover iPhone 14"; category = "electronics"; subcategory = "Phone Covers";
      price = 299; originalPrice = ?499;
      description = "Shockproof transparent phone cover for iPhone 14. Slim, durable with military-grade drop protection.";
      features = ["Military Grade Protection", "Crystal Clear", "Slim Profile", "Anti-Yellow Coating", "Precise Cutouts"];
      images = ["https://picsum.photos/seed/phonecoveriphone14/400/400", "https://picsum.photos/seed/phonecoveriphone142/400/400", "https://picsum.photos/seed/phonecoveriphone143/400/400"];
      rating = 4.4; reviewCount = 234; stock = 200; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 17; name = "Phone Cover Samsung S23"; category = "electronics"; subcategory = "Phone Covers";
      price = 249; originalPrice = ?399;
      description = "Premium matte finish phone cover for Samsung Galaxy S23. Anti-fingerprint with perfect grip.";
      features = ["Matte Finish", "Anti-Fingerprint", "Shock Absorbing Corners", "Raised Camera Lip", "Easy Installation"];
      images = ["https://picsum.photos/seed/phonecoversamsung/400/400", "https://picsum.photos/seed/phonecoversamsung2/400/400", "https://picsum.photos/seed/phonecoversamsung3/400/400"];
      rating = 4.3; reviewCount = 187; stock = 150; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 18; name = "Laptop Stand"; category = "electronics"; subcategory = "Computer Accessories";
      price = 899; originalPrice = ?1299;
      description = "Adjustable aluminum laptop stand for ergonomic working. Compatible with all laptops 10-16 inches.";
      features = ["Aluminum Build", "6 Height Adjustments", "Foldable & Portable", "Heat Dissipation", "Non-Slip Pads"];
      images = ["https://picsum.photos/seed/laptopstand/400/400", "https://picsum.photos/seed/laptopstand2/400/400", "https://picsum.photos/seed/laptopstand3/400/400"];
      rating = 4.5; reviewCount = 143; stock = 40; isNew = true; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 19; name = "Smart LED Bulb"; category = "electronics"; subcategory = "Small Electronics";
      price = 399; originalPrice = null;
      description = "Wi-Fi smart LED bulb with 16 million colors. Control with voice or smartphone app.";
      features = ["16M Colors", "Wi-Fi Enabled", "Voice Control", "9W = 60W Equivalent", "Energy Saving"];
      images = ["https://picsum.photos/seed/smartledbulb/400/400", "https://picsum.photos/seed/smartledbulb2/400/400", "https://picsum.photos/seed/smartledbulb3/400/400"];
      rating = 4.4; reviewCount = 321; stock = 80; isNew = false; isTrending = true; isFeatured = false;
    });
    prods.add({
      id = 20; name = "Analog Wristwatch"; category = "electronics"; subcategory = "Watches";
      price = 1499; originalPrice = ?2199;
      description = "Classic analog wristwatch with stainless steel case and leather strap. Timeless elegance for every occasion.";
      features = ["Stainless Steel Case", "Genuine Leather Strap", "Water Resistant 30m", "Scratch Resistant Glass", "Japanese Movement"];
      images = ["https://picsum.photos/seed/analogwristwatch/400/400", "https://picsum.photos/seed/analogwristwatch2/400/400", "https://picsum.photos/seed/analogwristwatch3/400/400"];
      rating = 4.7; reviewCount = 412; stock = 35; isNew = false; isTrending = true; isFeatured = true;
    });
    prods.add({
      id = 21; name = "Smart Fitness Band"; category = "electronics"; subcategory = "Small Electronics";
      price = 2999; originalPrice = ?3999;
      description = "Advanced smart fitness band with heart rate monitor, SpO2 tracker, and GPS. 14-day battery life.";
      features = ["Heart Rate Monitor", "SpO2 Tracker", "Built-in GPS", "14-Day Battery", "IP68 Waterproof"];
      images = ["https://picsum.photos/seed/smartfitnessband/400/400", "https://picsum.photos/seed/smartfitnessband2/400/400", "https://picsum.photos/seed/smartfitnessband3/400/400"];
      rating = 4.5; reviewCount = 267; stock = 45; isNew = true; isTrending = true; isFeatured = true;
    });

    // HOME & KITCHEN (6 products)
    prods.add({
      id = 22; name = "Ceramic Dinner Set"; category = "home-kitchen"; subcategory = "Home Essentials";
      price = 1899; originalPrice = ?2599;
      description = "18-piece ceramic dinner set for 6 people. Dishwasher safe with elegant floral design.";
      features = ["18 Pieces for 6", "Dishwasher Safe", "Microwave Safe", "Chip Resistant", "Elegant Floral Design"];
      images = ["https://picsum.photos/seed/ceramicdinnerset/400/400", "https://picsum.photos/seed/ceramicdinnerset2/400/400", "https://picsum.photos/seed/ceramicdinnerset3/400/400"];
      rating = 4.4; reviewCount = 134; stock = 25; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 23; name = "Steel Kadai Pan"; category = "home-kitchen"; subcategory = "Kitchen Essentials";
      price = 699; originalPrice = null;
      description = "Heavy-duty stainless steel kadai with glass lid. Perfect for deep frying, curries and stir fry.";
      features = ["Stainless Steel", "Glass Lid Included", "Induction Compatible", "Anti-Rust Coating", "3L Capacity"];
      images = ["https://picsum.photos/seed/steelkadai/400/400", "https://picsum.photos/seed/steelkadai2/400/400", "https://picsum.photos/seed/steelkadai3/400/400"];
      rating = 4.3; reviewCount = 89; stock = 60; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 24; name = "Room Fragrance Diffuser"; category = "home-kitchen"; subcategory = "Home Decor";
      price = 849; originalPrice = ?1099;
      description = "Reed diffuser with premium essential oil fragrance. Fills room with lasting fresh aroma for 30+ days.";
      features = ["Premium Essential Oil", "8 Reed Sticks", "30+ Days Lasting", "No Electricity Needed", "Multiple Fragrances"];
      images = ["https://picsum.photos/seed/roomdiffuser/400/400", "https://picsum.photos/seed/roomdiffuser2/400/400", "https://picsum.photos/seed/roomdiffuser3/400/400"];
      rating = 4.5; reviewCount = 198; stock = 55; isNew = true; isTrending = true; isFeatured = false;
    });
    prods.add({
      id = 25; name = "Kitchen Spice Rack"; category = "home-kitchen"; subcategory = "Kitchen Decor";
      price = 499; originalPrice = ?699;
      description = "6-jar rotating spice rack organizer. Keeps your spices organized and easily accessible.";
      features = ["6 Glass Jars", "360° Rotating Base", "Airtight Lids", "Stainless Steel Frame", "Easy Refill"];
      images = ["https://picsum.photos/seed/kitchenspicerack/400/400", "https://picsum.photos/seed/kitchenspicerack2/400/400", "https://picsum.photos/seed/kitchenspicerack3/400/400"];
      rating = 4.2; reviewCount = 76; stock = 40; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 26; name = "Wall Art Print Set"; category = "home-kitchen"; subcategory = "Home Decor";
      price = 799; originalPrice = ?999;
      description = "Set of 3 modern canvas wall art prints. Perfect for living room, bedroom and office decor.";
      features = ["Set of 3 Prints", "Canvas Material", "Ready to Hang", "UV Resistant Ink", "Multiple Size Options"];
      images = ["https://picsum.photos/seed/wallartprint/400/400", "https://picsum.photos/seed/wallartprint2/400/400", "https://picsum.photos/seed/wallartprint3/400/400"];
      rating = 4.4; reviewCount = 112; stock = 30; isNew = true; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 27; name = "LED Night Lamp"; category = "home-kitchen"; subcategory = "Home Decor";
      price = 349; originalPrice = null;
      description = "Touch-controlled LED night lamp with 3 brightness levels and warm white light. USB powered.";
      features = ["Touch Control", "3 Brightness Levels", "Warm White Light", "USB Powered", "Eye Protection Mode"];
      images = ["https://picsum.photos/seed/lednightlamp/400/400", "https://picsum.photos/seed/lednightlamp2/400/400", "https://picsum.photos/seed/lednightlamp3/400/400"];
      rating = 4.3; reviewCount = 145; stock = 70; isNew = false; isTrending = false; isFeatured = false;
    });

    // JEWELRY (7 products)
    prods.add({
      id = 28; name = "Men's Silver Chain"; category = "jewelry"; subcategory = "Men's Jewellery";
      price = 899; originalPrice = ?1299;
      description = "925 sterling silver chain necklace for men. Classic Cuban link design, perfect for casual and formal wear.";
      features = ["925 Sterling Silver", "Cuban Link Design", "24 Inch Length", "Lobster Clasp", "Anti-Tarnish Coating"];
      images = ["https://picsum.photos/seed/menssilverchain/400/400", "https://picsum.photos/seed/menssilverchain2/400/400", "https://picsum.photos/seed/menssilverchain3/400/400"];
      rating = 4.6; reviewCount = 234; stock = 40; isNew = false; isTrending = true; isFeatured = false;
    });
    prods.add({
      id = 29; name = "Women's Gold Necklace"; category = "jewelry"; subcategory = "Women's Jewellery";
      price = 2499; originalPrice = ?3299;
      description = "Elegant gold-plated necklace with stone pendant for women. Perfect for weddings and special occasions.";
      features = ["Gold Plated", "Stone Pendant", "Hypoallergenic", "Adjustable Length", "Gift Box Included"];
      images = ["https://picsum.photos/seed/womensgoldnecklace/400/400", "https://picsum.photos/seed/womensgoldnecklace2/400/400", "https://picsum.photos/seed/womensgoldnecklace3/400/400"];
      rating = 4.7; reviewCount = 356; stock = 30; isNew = false; isTrending = true; isFeatured = true;
    });
    prods.add({
      id = 30; name = "Diamond-Look Bracelet"; category = "jewelry"; subcategory = "Bracelets";
      price = 699; originalPrice = ?999;
      description = "Gorgeous diamond-look crystal bracelet for women. Sparkling cubic zirconia stones in silver setting.";
      features = ["Cubic Zirconia Stones", "Silver Toned Setting", "Adjustable Size", "Hypoallergenic", "Gift Ready"];
      images = ["https://picsum.photos/seed/diamondlookbracelet/400/400", "https://picsum.photos/seed/diamondlookbracelet2/400/400", "https://picsum.photos/seed/diamondlookbracelet3/400/400"];
      rating = 4.5; reviewCount = 189; stock = 50; isNew = true; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 31; name = "Rose Gold Ring"; category = "jewelry"; subcategory = "Rings";
      price = 599; originalPrice = null;
      description = "Delicate rose gold plated ring with minimalist design. Perfect for everyday wear and gifting.";
      features = ["Rose Gold Plated", "Minimalist Design", "Multiple Sizes", "Tarnish Resistant", "Comfortable Fit"];
      images = ["https://picsum.photos/seed/rosegoldring/400/400", "https://picsum.photos/seed/rosegoldring2/400/400", "https://picsum.photos/seed/rosegoldring3/400/400"];
      rating = 4.4; reviewCount = 267; stock = 60; isNew = false; isTrending = true; isFeatured = false;
    });
    prods.add({
      id = 32; name = "Pearl Earrings"; category = "jewelry"; subcategory = "Women's Jewellery";
      price = 449; originalPrice = ?599;
      description = "Classic pearl drop earrings for women. Timeless design suitable for all occasions.";
      features = ["Freshwater Pearl", "Silver Hook", "Hypoallergenic", "Lightweight", "Elegant Packaging"];
      images = ["https://picsum.photos/seed/pearlearrings/400/400", "https://picsum.photos/seed/pearlearrings2/400/400", "https://picsum.photos/seed/pearlearrings3/400/400"];
      rating = 4.5; reviewCount = 143; stock = 80; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 33; name = "Oxidized Bangles Set"; category = "jewelry"; subcategory = "Women's Jewellery";
      price = 349; originalPrice = null;
      description = "Set of 12 oxidized silver bangles with intricate tribal design. Perfect for ethnic wear.";
      features = ["Set of 12", "Oxidized Silver Finish", "Tribal Design", "Multiple Sizes", "Nickel Free"];
      images = ["https://picsum.photos/seed/oxidizedbangles/400/400", "https://picsum.photos/seed/oxidizedbangles2/400/400", "https://picsum.photos/seed/oxidizedbangles3/400/400"];
      rating = 4.3; reviewCount = 98; stock = 70; isNew = true; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 34; name = "Couple Bracelet Set"; category = "jewelry"; subcategory = "Bracelets";
      price = 799; originalPrice = ?1099;
      description = "Matching couple bracelet set in stainless steel. Engraved with love message, perfect anniversary gift.";
      features = ["Pair of 2", "Stainless Steel", "Engraved Message", "Adjustable Size", "Gift Box Included"];
      images = ["https://picsum.photos/seed/couplebracelet/400/400", "https://picsum.photos/seed/couplebracelet2/400/400", "https://picsum.photos/seed/couplebracelet3/400/400"];
      rating = 4.7; reviewCount = 312; stock = 45; isNew = true; isTrending = true; isFeatured = true;
    });

    // KIDS & BABY (5 products)
    prods.add({
      id = 35; name = "Baby Diaper Pack"; category = "kids-baby"; subcategory = "Baby Products";
      price = 599; originalPrice = ?749;
      description = "Ultra-soft disposable diapers for babies. Keeps baby dry for 12 hours with leak protection.";
      features = ["12 Hour Dryness", "Leak Guard", "Hypoallergenic", "Soft Inner Layer", "Pack of 40"];
      images = ["https://picsum.photos/seed/babydiaperpack/400/400", "https://picsum.photos/seed/babydiaperpack2/400/400", "https://picsum.photos/seed/babydiaperpack3/400/400"];
      rating = 4.5; reviewCount = 567; stock = 100; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 36; name = "Educational Toys Set"; category = "kids-baby"; subcategory = "Toys";
      price = 999; originalPrice = ?1399;
      description = "STEM educational toy set with building blocks, puzzles and activity cards. Develops creativity and logical thinking.";
      features = ["200+ Building Blocks", "Activity Cards Included", "Develops STEM Skills", "BPA Free", "Ages 3-8 Years"];
      images = ["https://picsum.photos/seed/educationaltoys/400/400", "https://picsum.photos/seed/educationaltoys2/400/400", "https://picsum.photos/seed/educationaltoys3/400/400"];
      rating = 4.6; reviewCount = 234; stock = 40; isNew = true; isTrending = true; isFeatured = false;
    });
    prods.add({
      id = 37; name = "Kids' School Bag"; category = "kids-baby"; subcategory = "Kids Fashion";
      price = 699; originalPrice = null;
      description = "Lightweight ergonomic school bag for kids. Spacious with reflective strips for safety.";
      features = ["Ergonomic Design", "Reflective Strips", "Multiple Compartments", "Water Resistant", "Ages 5-12 Years"];
      images = ["https://picsum.photos/seed/kidsschoolbag/400/400", "https://picsum.photos/seed/kidsschoolbag2/400/400", "https://picsum.photos/seed/kidsschoolbag3/400/400"];
      rating = 4.3; reviewCount = 167; stock = 55; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 38; name = "Baby Clothes Set"; category = "kids-baby"; subcategory = "Baby Products";
      price = 549; originalPrice = ?699;
      description = "5-piece cotton clothing set for newborns. Soft, breathable and easy to put on and take off.";
      features = ["5 Piece Set", "100% Organic Cotton", "Snap Closures", "Hypoallergenic Dye", "0-12 Months"];
      images = ["https://picsum.photos/seed/babyclothesset/400/400", "https://picsum.photos/seed/babyclothesset2/400/400", "https://picsum.photos/seed/babyclothesset3/400/400"];
      rating = 4.7; reviewCount = 345; stock = 65; isNew = true; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 39; name = "Board Games Set"; category = "kids-baby"; subcategory = "Toys";
      price = 849; originalPrice = ?1099;
      description = "Fun collection of 5 classic board games for the whole family. Snakes & ladders, ludo, chess and more.";
      features = ["5 Games in 1 Box", "Ages 5 and Up", "2-6 Players", "Durable Board", "Complete Instructions"];
      images = ["https://picsum.photos/seed/boardgamesset/400/400", "https://picsum.photos/seed/boardgamesset2/400/400", "https://picsum.photos/seed/boardgamesset3/400/400"];
      rating = 4.4; reviewCount = 123; stock = 35; isNew = false; isTrending = false; isFeatured = false;
    });

    // GIFTS (6 products)
    prods.add({
      id = 40; name = "Men's Gift Hamper"; category = "gifts"; subcategory = "Men's Gifts";
      price = 1499; originalPrice = ?1999;
      description = "Curated gift hamper for men with premium grooming essentials, accessories and treats in a stylish box.";
      features = ["Premium Grooming Kit", "Accessories Included", "Handcrafted Box", "Free Gift Wrapping", "Personalization Available"];
      images = ["https://picsum.photos/seed/mensgifthamper/400/400", "https://picsum.photos/seed/mensgifthamper2/400/400", "https://picsum.photos/seed/mensgifthamper3/400/400"];
      rating = 4.6; reviewCount = 189; stock = 30; isNew = false; isTrending = true; isFeatured = true;
    });
    prods.add({
      id = 41; name = "Women's Pamper Box"; category = "gifts"; subcategory = "Women's Gifts";
      price = 1999; originalPrice = ?2699;
      description = "Luxurious pamper gift box for women with skincare, bath products and accessories. Perfect birthday gift.";
      features = ["7 Premium Products", "Skincare & Bath Items", "Luxury Packaging", "Free Greeting Card", "Ready to Gift"];
      images = ["https://picsum.photos/seed/womenspamperbox/400/400", "https://picsum.photos/seed/womenspamperbox2/400/400", "https://picsum.photos/seed/womenspamperbox3/400/400"];
      rating = 4.8; reviewCount = 276; stock = 25; isNew = true; isTrending = true; isFeatured = true;
    });
    prods.add({
      id = 42; name = "Birthday Decoration Kit"; category = "gifts"; subcategory = "Birthday Gifts";
      price = 799; originalPrice = ?999;
      description = "Complete birthday decoration kit with balloons, banners, ribbons and more. Easy to set up in minutes.";
      features = ["50 Balloons", "Happy Birthday Banner", "Ribbons & Streamers", "Photo Props Included", "Easy Setup"];
      images = ["https://picsum.photos/seed/birthdaydecokit/400/400", "https://picsum.photos/seed/birthdaydecokit2/400/400", "https://picsum.photos/seed/birthdaydecokit3/400/400"];
      rating = 4.4; reviewCount = 432; stock = 80; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 43; name = "Kids' Surprise Box"; category = "gifts"; subcategory = "Children Gifts";
      price = 699; originalPrice = null;
      description = "Mystery surprise box for kids with 5-7 age-appropriate toys and activities. A guaranteed smile every time!";
      features = ["5-7 Surprise Items", "Age Appropriate", "Educational & Fun", "Safe Materials", "Ages 4-10 Years"];
      images = ["https://picsum.photos/seed/kidssurprisebox/400/400", "https://picsum.photos/seed/kidssurprisebox2/400/400", "https://picsum.photos/seed/kidssurprisebox3/400/400"];
      rating = 4.5; reviewCount = 156; stock = 40; isNew = true; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 44; name = "Kitchen Gift Set"; category = "gifts"; subcategory = "Kitchen Gifts";
      price = 999; originalPrice = ?1299;
      description = "Premium kitchen gift set with essential cooking tools and accessories. Perfect housewarming or wedding gift.";
      features = ["8 Kitchen Tools", "Premium Stainless Steel", "Gift Box Packaging", "Non-Stick Coated", "Easy Clean"];
      images = ["https://picsum.photos/seed/kitchengiftset/400/400", "https://picsum.photos/seed/kitchengiftset2/400/400", "https://picsum.photos/seed/kitchengiftset3/400/400"];
      rating = 4.3; reviewCount = 98; stock = 35; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 45; name = "Premium Gift Box"; category = "gifts"; subcategory = "Gift Boxes & Bags";
      price = 2499; originalPrice = ?3299;
      description = "All-in-one luxury premium gift box with assorted chocolates, candles, dry fruits and accessories.";
      features = ["Premium Chocolates", "Scented Candles", "Dry Fruits Included", "Gold Ribbon Bow", "Custom Message Card"];
      images = ["https://picsum.photos/seed/premiumgiftbox/400/400", "https://picsum.photos/seed/premiumgiftbox2/400/400", "https://picsum.photos/seed/premiumgiftbox3/400/400"];
      rating = 4.7; reviewCount = 213; stock = 20; isNew = false; isTrending = true; isFeatured = false;
    });

    // AUTOMOTIVE (5 products)
    prods.add({
      id = 46; name = "Car Dash Camera"; category = "automotive"; subcategory = "Car Accessories";
      price = 3999; originalPrice = ?5499;
      description = "Full HD 1080p dual dash camera with night vision, loop recording and motion detection. Front & rear coverage.";
      features = ["Full HD 1080p", "Dual Camera F+R", "Night Vision", "Loop Recording", "Motion Detection"];
      images = ["https://picsum.photos/seed/cardashcamera/400/400", "https://picsum.photos/seed/cardashcamera2/400/400", "https://picsum.photos/seed/cardashcamera3/400/400"];
      rating = 4.5; reviewCount = 312; stock = 25; isNew = true; isTrending = true; isFeatured = true;
    });
    prods.add({
      id = 47; name = "Bike Phone Holder"; category = "automotive"; subcategory = "Bike Accessories";
      price = 299; originalPrice = ?499;
      description = "Universal bike phone holder with 360° rotation. Fits handlebars up to 35mm, holds phones up to 7 inches.";
      features = ["360° Rotation", "Universal Fit", "Quick Release", "Anti-Vibration", "Waterproof Case"];
      images = ["https://picsum.photos/seed/bikephoneholder/400/400", "https://picsum.photos/seed/bikephoneholder2/400/400", "https://picsum.photos/seed/bikephoneholder3/400/400"];
      rating = 4.3; reviewCount = 234; stock = 90; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 48; name = "Car Seat Covers Set"; category = "automotive"; subcategory = "Car Accessories";
      price = 1799; originalPrice = ?2399;
      description = "Universal fit car seat covers in premium faux leather. Full set for front and rear seats with headrest covers.";
      features = ["Universal Fit", "Premium Faux Leather", "Full Set Front+Rear", "Airbag Compatible", "Easy Installation"];
      images = ["https://picsum.photos/seed/carseatcovers/400/400", "https://picsum.photos/seed/carseatcovers2/400/400", "https://picsum.photos/seed/carseatcovers3/400/400"];
      rating = 4.4; reviewCount = 178; stock = 30; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 49; name = "Car Air Freshener"; category = "automotive"; subcategory = "Car Accessories";
      price = 199; originalPrice = null;
      description = "Luxury car air freshener with premium oud fragrance. Dashboard clip-on design, lasts 30+ days.";
      features = ["Premium Oud Fragrance", "Clip-On Design", "30+ Days Lasting", "No Spills", "Multiple Fragrances"];
      images = ["https://picsum.photos/seed/carairfreshener/400/400", "https://picsum.photos/seed/carairfreshener2/400/400", "https://picsum.photos/seed/carairfreshener3/400/400"];
      rating = 4.2; reviewCount = 456; stock = 150; isNew = false; isTrending = false; isFeatured = false;
    });
    prods.add({
      id = 50; name = "Multipurpose Cleaning Kit"; category = "automotive"; subcategory = "Cleaning & Tools";
      price = 449; originalPrice = ?599;
      description = "Complete car cleaning kit with microfiber cloths, brush set, glass cleaner and dashboard polish.";
      features = ["10 Piece Kit", "Microfiber Cloths", "Dashboard Polish", "Glass Cleaner", "Interior & Exterior"];
      images = ["https://picsum.photos/seed/multipurposeclean/400/400", "https://picsum.photos/seed/multipurposeclean2/400/400", "https://picsum.photos/seed/multipurposeclean3/400/400"];
      rating = 4.3; reviewCount = 143; stock = 65; isNew = false; isTrending = false; isFeatured = false;
    });
  };

  public func seedReviews(revs : List.List<Types.Review>) {
    // Product 1 - Men's Slim Fit T-Shirt
    revs.add({ productId = 1; userName = "Rahul Sharma"; rating = 5; comment = "Bahut achha quality hai! Fabric soft hai aur fitting ekdam sahi hai. Definitely recommend karunga."; date = "2024-12-15" });
    revs.add({ productId = 1; userName = "Amit Kumar"; rating = 4; comment = "Good quality t-shirt. Washed 10 times still looks new. Color did not fade. Value for money."; date = "2024-11-20" });
    revs.add({ productId = 1; userName = "Vikash Singh"; rating = 5; comment = "Excellent fitting and comfortable fabric. Ordered 3 more after wearing this once!"; date = "2024-10-05" });

    // Product 3 - Women's Kurti Set
    revs.add({ productId = 3; userName = "Priya Gupta"; rating = 5; comment = "Beautiful design and very comfortable to wear. Fabric quality is excellent. Got many compliments!"; date = "2024-12-10" });
    revs.add({ productId = 3; userName = "Sunita Devi"; rating = 4; comment = "Nice kurti set. The dupatta color matches perfectly. Size is accurate as per chart."; date = "2024-11-28" });

    // Product 10 - Luxury Perfume
    revs.add({ productId = 10; userName = "Deepak Verma"; rating = 5; comment = "Amazing fragrance! Lasts all day. Got so many compliments at office. Worth every rupee."; date = "2024-12-18" });
    revs.add({ productId = 10; userName = "Neha Patel"; rating = 5; comment = "Packaging is very premium. Fragrance is fresh and long lasting. Perfect gift item!"; date = "2024-12-01" });
    revs.add({ productId = 10; userName = "Rohit Malhotra"; rating = 4; comment = "Good quality perfume. Fragrance is nice but I expected it to last a bit longer. Overall happy."; date = "2024-11-15" });

    // Product 13 - Vitamin C Serum
    revs.add({ productId = 13; userName = "Anjali Kapoor"; rating = 5; comment = "Best serum I have used! Skin is visibly brighter after 2 weeks. Dark spots reduced a lot."; date = "2024-12-20" });
    revs.add({ productId = 13; userName = "Kavita Mishra"; rating = 5; comment = "Genuine product. Non-sticky formula and absorbs quickly. Results visible in 1 month!"; date = "2024-11-30" });

    // Product 15 - Wireless Earbuds
    revs.add({ productId = 15; userName = "Arjun Nair"; rating = 5; comment = "Sound quality is outstanding! Noise cancellation works perfectly in metro and office. Battery life is great."; date = "2024-12-22" });
    revs.add({ productId = 15; userName = "Sanjay Reddy"; rating = 4; comment = "Very good earbuds for the price. Fit is comfortable for long use. ANC could be slightly better."; date = "2024-12-08" });
    revs.add({ productId = 15; userName = "Meena Iyer"; rating = 5; comment = "Superb product! Connected instantly and the call quality is also very clear. Happy with purchase."; date = "2024-11-22" });

    // Product 20 - Analog Wristwatch
    revs.add({ productId = 20; userName = "Rajesh Joshi"; rating = 5; comment = "Beautiful watch! Looks very premium and elegant. Perfect gift for my father. Quality is top notch."; date = "2024-12-12" });
    revs.add({ productId = 20; userName = "Suresh Pandey"; rating = 5; comment = "Leather strap is genuine and very comfortable. Watch face looks exactly like the pictures. Highly recommend!"; date = "2024-11-25" });

    // Product 29 - Women's Gold Necklace
    revs.add({ productId = 29; userName = "Rekha Agarwal"; rating = 5; comment = "Gorgeous necklace! Wore it to a wedding and everyone asked where I got it from. Quality is amazing."; date = "2024-12-19" });
    revs.add({ productId = 29; userName = "Pooja Sharma"; rating = 4; comment = "Beautiful design and good quality plating. Not tarnished after 1 month of regular use. Good purchase."; date = "2024-12-05" });

    // Product 34 - Couple Bracelet Set
    revs.add({ productId = 34; userName = "Vishal Tiwari"; rating = 5; comment = "Ordered for our anniversary. The engraving is perfect and quality is excellent. My wife loved it!"; date = "2024-12-14" });
    revs.add({ productId = 34; userName = "Nisha Bhatia"; rating = 5; comment = "Super cute couple bracelets. Packaging was very nice, perfect for gifting. Exactly as shown in pictures."; date = "2024-11-18" });

    // Product 41 - Women's Pamper Box
    revs.add({ productId = 41; userName = "Anita Singh"; rating = 5; comment = "Best birthday gift I have received! All products are premium quality and packaging was stunning."; date = "2024-12-17" });
    revs.add({ productId = 41; userName = "Manisha Rao"; rating = 5; comment = "Gifted to my sister and she was delighted! Each product inside is very good quality. Highly recommended!"; date = "2024-12-03" });

    // Product 46 - Car Dash Camera
    revs.add({ productId = 46; userName = "Anil Mehta"; rating = 5; comment = "Excellent camera quality! Night vision is very clear. Easy to install. Loop recording works perfectly."; date = "2024-12-21" });
    revs.add({ productId = 46; userName = "Dinesh Kumar"; rating = 4; comment = "Good dash cam. Video quality is HD and clear. App connection is easy. Rear camera also works great."; date = "2024-12-07" });
  };
};
