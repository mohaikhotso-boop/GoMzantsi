const attractions = [
  {
    name: "Table Mountain",
    province: "Western Cape",
    category: "Nature",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Table_Mountain_DanieVDM.jpg?width=600",
    alt: "Table Mountain above Cape Town",
    description:
      "A flat-topped mountain that towers over Cape Town. Visitors can hike to the top or ride the cable car for views over the city and the Atlantic Ocean.",
  },

  {
    name: "Cape Point",
    province: "Western Cape",
    category: "Nature",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Cape_Point,_South_Africa1.jpg?width=600",
    alt: "Cliffs and sea at Cape Point",
    description:
      "Dramatic cliffs at the tip of the Cape Peninsula, with hiking trails, wild coastline and a historic lighthouse.",
  },

  {
    name: "Boulders Beach",
    province: "Western Cape",
    category: "Beaches",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Boulders_Beach_2019_4.jpg?width=600",
    alt: "African penguins on Boulders Beach",
    description:
      "A sheltered beach near Simon's Town where you can watch a colony of African penguins up close.",
  },

  {
    name: "Apartheid Museum",
    province: "Gauteng",
    category: "History",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Blanke_Kroeg1.PNG?width=600",
    alt: "Entrance hall of the Apartheid Museum in Johannesburg",
    description:
      "A museum in Johannesburg that tells the story of apartheid and the struggle for freedom in South Africa.",
  },

  {
    name: "Kruger National Park",
    province: "Mpumalanga",
    category: "Wildlife",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Elephant_side-view_Kruger.jpg?width=600",
    alt: "An elephant in Kruger National Park",
    description:
      "One of Africa's largest game reserves, famous for safaris where you can spot lions, elephants, leopards, rhinos and buffalo.",
  },

  {
    name: "Robben Island",
    province: "Western Cape",
    category: "History",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/SafrikaIMG_8414.JPG?width=600",
    alt: "Prison buildings on Robben Island",
    description:
      "The island off Cape Town where Nelson Mandela was imprisoned. Today it is a World Heritage Site that you visit by ferry.",
  },

  {
    name: "Golden Gate Highlands National Park",
    province: "Free State",
    category: "Nature",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Gate_MS2004_Bild1320.jpg?width=600",
    alt: "Sandstone rocks in Golden Gate Highlands National Park",
    description:
      "A park of golden sandstone cliffs and rolling grasslands in the Free State, close to the border with Lesotho.",
  },

  {
    name: "Addo Elephant National Park",
    province: "Eastern Cape",
    category: "Wildlife",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/African_Bush_Elephants.jpg?width=600",
    alt: "African bush elephants",
    description:
      "A park in the Eastern Cape known for its large herds of elephants, which you can often see from the road.",
  },

  {
    name: "Kgalagadi Transfrontier Park",
    province: "Northern Cape",
    category: "Wildlife",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Panthera_leo_yawn_(Kgalagadi,_2012).jpg?width=600",
    alt: "A lion yawning in Kgalagadi Transfrontier Park",
    description:
      "A vast desert park of red dunes in the Northern Cape, shared with Botswana, home to lions, gemsbok and meerkats.",
  },

  {
    name: "Pilanesberg National Park",
    province: "North West",
    category: "Wildlife",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Pilanesberg_National_Park_-_panoramio_-_Hendrik_van_den_Berg.jpg?width=600",
    alt: "Landscape in Pilanesberg National Park",
    description:
      "A game reserve in the North West inside an ancient volcanic crater, close to Sun City.",
  },

  {
    name: "Mapungubwe Cultural Landscape",
    province: "Limpopo",
    category: "History",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/MapungubweHill.jpg?width=600",
    alt: "Mapungubwe Hill in Limpopo",
    description:
      "A World Heritage Site in Limpopo that protects the remains of an ancient kingdom, where the Limpopo and Shashe rivers meet.",
  },

  {
    name: "Golden Mile, Durban",
    province: "KwaZulu-Natal",
    category: "Beaches",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Mile_in_Durban.jpeg?width=600",
    alt: "The Golden Mile beachfront in Durban",
    description:
      "A long stretch of beaches and promenade along Durban's seafront, popular for swimming, surfing and walking.",
  },

  {
    name: "V&A Waterfront, Cape Town",
    province: "Western Cape",
    category: "Shopping",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/V%26A_Waterfront_-_Western_Cape,_South_Africa_(4028578483).jpg?width=600",
    alt: "The V&A Waterfront in Cape Town",
    description:
      "A busy working harbour in Cape Town with shops, restaurants, markets and views of Table Mountain.",
  },

  {
    name: "Kirstenbosch National Botanical Garden",
    province: "Western Cape",
    category: "Nature",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Kirstenbosch_Botanical_Garden.JPG?width=600",
    alt: "Kirstenbosch National Botanical Garden at the foot of Table Mountain",
    description:
      "A famous botanical garden on the slopes of Table Mountain, with trails, indigenous plants and open lawns.",
  },

  {
    name: "Camps Bay Beach",
    province: "Western Cape",
    category: "Beaches",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Camps_Bay.jpg?width=600",
    alt: "View of Camps Bay beach and the mountains behind it",
    description:
      "A wide white beach below the Twelve Apostles mountains, lined with palm trees, restaurants and bars.",
  },

  {
    name: "District Six Museum",
    province: "Western Cape",
    category: "History",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Barbershop_in_District_Six_Museum_jeh.jpg?width=600",
    alt: "A barbershop display inside the District Six Museum",
    description:
      "A museum in Cape Town that remembers District Six and the people who were forced out of their homes under apartheid.",
  },

  {
    name: "Canal Walk Shopping Centre",
    province: "Western Cape",
    category: "Shopping",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Canal-Walk-Glass-Ceiling.jpg?width=600",
    alt: "The glass ceiling inside Canal Walk shopping centre",
    description:
      "Cape Town's largest shopping centre, in Century City, with hundreds of shops, restaurants and an arcade.",
  },

  {
    name: "Hermanus Whale Watching",
    province: "Western Cape",
    category: "Wildlife",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/HER_-_Breaching_southern_right_whale_near_Hermanus,_South_Africa,_2017.jpg?width=600",
    alt: "A southern right whale breaching near Hermanus",
    description:
      "One of the best places in the world to watch whales from land. Southern right whales visit the bay each year, and you can see them from the cliff path.",
  },

  {
    name: "Hole in the Wall",
    province: "Eastern Cape",
    category: "Nature",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Hole_In_The_Wall.jpg?width=600",
    alt: "The Hole in the Wall rock arch on the Wild Coast",
    description:
      "A huge rock arch in the sea on the Wild Coast, near Coffee Bay. Waves have cut a hole right through it, and local legends say it was made by a sea people.",
  },

  {
    name: "Tsitsikamma National Park",
    province: "Eastern Cape",
    category: "Nature",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/2014-11-30_Tsitsikamma_National_Park_Storms_River_Mouth_04_anagoria.JPG?width=600",
    alt: "The Storms River Mouth in Tsitsikamma National Park",
    description:
      "A coastal park of forest, cliffs and river gorges on the Garden Route, known for its hanging suspension bridge at the Storms River Mouth.",
  },

  {
    name: "Coffee Bay Beach",
    province: "Eastern Cape",
    category: "Beaches",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Coffee_Bay.jpg?width=600",
    alt: "The bay and beach at Coffee Bay on the Wild Coast",
    description:
      "A relaxed seaside village on the Wild Coast with a sandy beach, green hills and a popular backpacker scene.",
  },

  {
    name: "Shamwari Private Game Reserve",
    province: "Eastern Cape",
    category: "Wildlife",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Zebras,_Shamwari_Game_Reserve,_South_Africa.jpg?width=600",
    alt: "Zebras in Shamwari Game Reserve",
    description:
      "A private game reserve near Gqeberha where you can go on safari and see the Big Five without the need for malaria tablets.",
  },

  {
    name: "Nelson Mandela Museum",
    province: "Eastern Cape",
    category: "History",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.nFSY3DviwU7x1OvczOcrDwHaFW?r=0&pid=Api&h=220&P=0",
    alt: "The Nelson Mandela Museum in Mthatha",
    description:
      "A museum in Mthatha, in the area where Nelson Mandela grew up, that tells the story of his life and shows the gifts he received from people around the world.",
  },

  {
    name: "Dolphin Beach",
    province: "Eastern Cape",
    category: "Beaches",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.XsEhjha0Y4qCD-Sa1BbZoAHaE8?r=0&pid=Api&h=220&P=0",
    alt: "Dolphin Beach in the Eastern Cape",
    description:
      "A sandy beach on the Eastern Cape coast, popular for swimming and walks along the shore.",
  },

  {
    name: "Steve Biko Centre",
    province: "Eastern Cape",
    category: "History",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.ohvjAxrWBcKcOTlV6b57jAHaE8?r=0&pid=Api&h=220&P=0",
    alt: "The Steve Biko Centre",
    description:
      "A heritage centre near Qonce that honours Steve Biko and the Black Consciousness movement, with exhibitions about his life and work.",
  },

  {
    name: "Baywest Mall",
    province: "Eastern Cape",
    category: "Shopping",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.jUIGeQqIeGo0d3iyWJe4_QHaE7?r=0&pid=Api&h=220&P=0",
    alt: "Baywest Mall in Gqeberha",
    description:
      "A large modern shopping mall in Gqeberha with many shops, restaurants and entertainment.",
  },

  {
    name: "Boardwalk Mall",
    province: "Eastern Cape",
    category: "Shopping",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.Zqo6o36FI3ZsEzudxA_VJAHaEK?r=0&pid=Api&h=220&P=0",
    alt: "Boardwalk Mall in Gqeberha",
    description:
      "A shopping and entertainment centre near the beach in Gqeberha, with shops, restaurants and a casino.",
  },

  {
    name: "Augrabies Falls National Park",
    province: "Northern Cape",
    category: "Nature",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Augrabies_Falls_1.JPG?width=600",
    alt: "Augrabies Falls seen from the viewing platform",
    description:
      "A powerful waterfall on the Orange River that drops into a deep granite gorge. The park has viewing platforms, hiking trails and desert wildlife.",
  },

  {
    name: "Richtersveld National Park",
    province: "Northern Cape",
    category: "Nature",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.pK_HnPs_Qm9LEYfxOfUOMwHaE8?r=0&pid=Api&h=220&P=0",
    alt: "Mountain desert landscape in Richtersveld National Park",
    description:
      "A rugged mountain desert in the far north-west, along the Orange River. It is known for its strange plants and wide, empty views.",
  },

  {
    name: "McDougall's Bay",
    province: "Northern Cape",
    category: "Beaches",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.B8hbIb2nkqbKgU8RAkJOGAHaE8?r=0&pid=Api&h=220&P=0",
    alt: "McDougall's Bay near Port Nolloth",
    description:
      "A quiet bay on the cold Atlantic coast near Port Nolloth, with a rocky shore and a small fishing community.",
  },

  {
    name: "Hondeklip Bay",
    province: "Northern Cape",
    category: "Beaches",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.xxPhexlx5rni6hrjYRgMZwHaFI?r=0&pid=Api&h=220&P=0",
    alt: "The coast at Hondeklip Bay",
    description:
      "A small, remote fishing village on the wild Namaqualand coast, with empty beaches and dramatic sea views.",
  },

  {
    name: "Tswalu Kalahari Reserve",
    province: "Northern Cape",
    category: "Wildlife",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.ehmB_rHmUHCrzvU-mPebAwHaE8?r=0&pid=Api&h=220&P=0",
    alt: "Red dunes and plains in Tswalu Kalahari Reserve",
    description:
      "South Africa's largest private game reserve, with red Kalahari dunes, desert wildlife and wide open plains.",
  },

  {
    name: "The Big Hole",
    province: "Northern Cape",
    category: "History",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.RIl-ew0kdvCRaz8dMXcfMgHaFj?r=0&pid=Api&h=220&P=0",
    alt: "The Big Hole diamond mine in Kimberley",
    description:
      "A huge hole in Kimberley that miners dug by hand during the diamond rush. The mine museum next to it tells the story of the city.",
  },

  {
    name: "Sol Plaatje House",
    province: "Northern Cape",
    category: "History",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.o9VODVsS9lGQh17zMTJ_JwAAAA?r=0&pid=Api&h=220&P=0",
    alt: "Sol Plaatje House in Kimberley",
    description:
      "The Kimberley home of Sol Plaatje, the writer, journalist and first leader of the African National Congress. It is now a museum about his life.",
  },

  {
    name: "Diamond Pavilion Mall",
    province: "Northern Cape",
    category: "Shopping",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.ZHOTGmAQkBcFu-n2ppss6QHaFj?r=0&pid=Api&h=220&P=0",
    alt: "Diamond Pavilion Mall in Kimberley",
    description:
      "A shopping mall in Kimberley with many shops, restaurants and a cinema.",
  },

  {
    name: "North Cape Mall",
    province: "Northern Cape",
    category: "Shopping",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.PU4pHTIEJ0lomtwRISTFAQHaEU?r=0&pid=Api&h=220&P=0",
    alt: "North Cape Mall in Kimberley",
    description:
      "A modern shopping centre in Kimberley with a wide choice of shops and places to eat.",
  },

  {
    name: "Vredefort Dome",
    province: "Free State",
    category: "Nature",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Vredefort_Dome_STS51I-33-56AA.jpg?width=600",
    alt: "The Vredefort Dome seen from space",
    description:
      "The remains of the largest meteorite impact crater on Earth, about two billion years old. It is a UNESCO World Heritage Site, with Parys as its main tourist town.",
  },

  {
    name: "Gariep Dam",
    province: "Free State",
    category: "Dams",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/GariepDam.jpg?width=600",
    alt: "Gariep Dam on the Orange River",
    description:
      "The largest dam in South Africa, on the Orange River between the Free State and the Eastern Cape. Visitors come for sailing, fishing and the nature reserve.",
  },

  {
    name: "Sterkfontein Dam",
    province: "Free State",
    category: "Dams",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/South_Africa-Sterkfontein_Dam-01.jpg?width=600",
    alt: "Sterkfontein Dam in the Free State",
    description:
      "A large dam at the foot of the Drakensberg mountains, popular for fishing, boating and relaxing on the water, with a nature reserve around it.",
  },
  {
    name: "Franklin Game Reserve",
    province: "Free State",
    category: "Wildlife",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.RuIMTJWQcp3JSCZqkeWk7wHaE8?r=0&pid=Api&h=220&P=0",
    alt: "Franklin Game Reserve",
    description:
      "A game reserve in the Free State where visitors can see plains animals such as zebra, wildebeest and antelope.",
  },
  {
    name: "Tiger Canyon Private Game Reserve",
    province: "Free State",
    category: "Wildlife",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Wild_Tigers_at_Tiger_Canyon_Private_Game_Reserve_by_Nick_Kleer.jpg?width=600",
    alt: "Tigers at Tiger Canyon Private Game Reserve",
    description:
      "A private reserve near Philippolis that is known for its tigers, which visitors can watch on guided drives.",
  },
  {
    name: "Anglo-Boer War Museum",
    province: "Free State",
    category: "History",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.ZDsHxJPZuUU4KSORaXHafgHaFI?r=0&pid=Api&h=220&P=0",
    alt: "The Anglo-Boer War Museum in Bloemfontein",
    description:
      "A museum in Bloemfontein about the Anglo-Boer War, with exhibits that tell the story of the war and of the women and children in the camps.",
  },

  {
    name: "Basotho Cultural Village",
    province: "Free State",
    category: "History",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.0adj7I_5lidUuunxXrJHYgHaHa?r=0&pid=Api&h=220&P=0",
    alt: "Traditional huts at the Basotho Cultural Village",
    description:
      "A living museum in the Golden Gate area where guides show how the Basotho people have lived, with traditional houses",
  },

  {
    name: "Isandlwana Battlefield",
    province: "KwaZulu-Natal",
    category: "History",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Isandlwana_Battlefield,_Reserve_18_15840,_Nqutu_District.JPG?width=600",
    alt: "The Isandlwana battlefield and hill in KwaZulu-Natal",
    description:
      "The site of the 1879 Battle of Isandlwana, where Zulu forces defeated a British army. Visitors can walk the battlefield and see the memorials and graves.",
  },

  {
    name: "Drakensberg Mountains",
    province: "KwaZulu-Natal",
    category: "Nature",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.wkqFW1RlfvR8TsRoAw0cRQHaFj?r=0&pid=Api&h=220&P=0",
    alt: "The Drakensberg Mountains in KwaZulu-Natal",
    description:
      "A huge mountain range along the border with Lesotho, known for steep cliffs, hiking trails, waterfalls and ancient San rock paintings.",
  },

  {
    name: "Royal Natal National Park",
    province: "KwaZulu-Natal",
    category: "Nature",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.8d2GvGlOlw4vcg3Xi-CR2QHaE8?r=0&pid=Api&h=220&P=0",
    alt: "Royal Natal National Park",
    description:
      "A park in the northern Drakensberg, home to the Amphitheatre, a wall of rock about five kilometres long, and to the Tugela Falls.",
  },

  {
    name: "Umhlanga Main Beach",
    province: "KwaZulu-Natal",
    category: "Beaches",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.QO2LhWp6PHcs5-5UnL6ISgHaFj?r=0&pid=Api&h=220&P=0",
    alt: "Umhlanga Main Beach near Durban",
    description:
      "A popular beach north of Durban, known for its promenade, its red-and-white lighthouse and its warm Indian Ocean water.",
  },
  {
    name: "Hluhluwe-iMfolozi Park",
    province: "KwaZulu-Natal",
    category: "Wildlife",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.uO_4M_zStcBz3xGrvDdzxAHaE_?r=0&pid=Api&h=220&P=0",
    alt: "Hluhluwe-iMfolozi Park",
    description:
      "One of Africa's oldest game reserves, famous for its rhinos. It also has elephants, lions, buffalo and leopards, in hilly bushveld country.",
  },
  {
    name: "Phinda Private Game Reserve",
    province: "KwaZulu-Natal",
    category: "Wildlife",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.0o7h_VHJEEmS8X3uurnFXAHaEK?r=0&pid=Api&h=220&P=0",
    alt: "Phinda Private Game Reserve",
    description:
      "A private reserve in northern Zululand with seven different habitats, where safari guests can see the Big Five and many other animals.",
  },
  {
    name: "Rorke's Drift",
    province: "KwaZulu-Natal",
    category: "History",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.49i2czlJ4nYMgb5-9sY_1QHaFQ?r=0&pid=Api&h=220&P=0",
    alt: "Rorke's Drift battlefield",
    description:
      "The old mission station where a small British garrison held off a large Zulu force in 1879, just after the Battle of Isandlwana. It now has a museum.",
  },
  {
    name: "Gateway Theatre of Shopping",
    province: "KwaZulu-Natal",
    category: "Shopping",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.o_-5LUlv3q_WhtEHId70IgHaE8?r=0&pid=Api&h=220&P=0",
    alt: "Gateway Theatre of Shopping in Umhlanga",
    description:
      "One of the biggest shopping centres in the southern hemisphere, in Umhlanga, with hundreds of shops, a wave pool and an indoor skate park.",
  },
  {
    name: "The Pavilion Shopping Centre",
    province: "KwaZulu-Natal",
    category: "Shopping",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.FMS0cWxdfi2ax7CGV0lgNwHaE8?r=0&pid=Api&h=220&P=0",
    alt: "The Pavilion Shopping Centre in Westville",
    description:
      "A large shopping centre in Westville, near Durban, with many shops, restaurants and a cinema.",
  },

  {
    name: "Walter Sisulu National Botanical Garden",
    province: "Gauteng",
    category: "Nature",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Waterval_in_Muldersdrif_se_Loop,_Walter_Sisulu_NBT,_b.jpg?width=600",
    alt: "Waterfall in the Walter Sisulu National Botanical Garden",
    description:
      "A large botanical garden in Roodepoort with walking trails, a waterfall, nesting eagles and hundreds of bird species.",
  },
  {
    name: "Hartbeespoort Dam",
    province: "North West",
    category: "Dams",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/South_Africa-Hartebeespoort_dam03.jpg?width=600",
    alt: "Sailing boats at the Hartbeespoort Dam",
    description:
      "A popular dam below the Magaliesberg mountains, close to Johannesburg and Pretoria. It is known for sailing, a cableway, boat cruises and weekend markets.",
  },
  {
    name: "Sandton City",
    province: "Gauteng",
    category: "Shopping",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/2014-11-20_Sandton_City_Shopping_Center_anagoria.JPG?width=600",
    alt: "Inside Sandton City shopping centre",
    description:
      "One of the largest shopping centres in Africa, in Sandton, next to Nelson Mandela Square, with hundreds of local and international shops.",
  },

  {
    name: "Suikerbosrand Nature Reserve",
    province: "Gauteng",
    category: "Nature",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.U1FnXW_nInZnza7LR-et5gHaEz?r=0&pid=Api&h=220&P=0",
    alt: "Suikerbosrand Nature Reserve",
    description:
      "A hilly nature reserve south of Johannesburg with hiking and mountain-bike trails, grassland and many antelope.",
  },
  {
    name: "Emerald Resort",
    province: "Gauteng",
    category: "Dams",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.8Ns3mKccHhfRctCqjik1gAHaCw?r=0&pid=Api&h=220&P=0",
    alt: "Emerald Resort on the Vaal River",
    description:
      "A large leisure resort at Vanderbijlpark on the banks of the Vaal River, with a hotel, a casino, restaurants and water activities.",
  },
  {
    name: "Dinokeng Game Reserve",
    province: "Gauteng",
    category: "Wildlife",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.fiqTzKtpQILhDxu5yYGITAAAAA?r=0&pid=Api&h=220&P=0",
    alt: "Dinokeng Game Reserve",
    description:
      "A Big Five game reserve north of Pretoria, one of the few places in Gauteng where you can see lions, rhinos and elephants.",
  },
  {
    name: "Rietvlei Nature Reserve",
    province: "Gauteng",
    category: "Wildlife",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.8G6VqUj9SEPShG2w3ubgCQHaEI?r=0&pid=Api&h=220&P=0",
    alt: "Rietvlei Nature Reserve",
    description:
      "A nature reserve on the edge of Pretoria with rhinos, hippos, giraffes and many birds, around a large dam.",
  },
  {
    name: "Discovery of Gold, 1886",
    province: "Gauteng",
    category: "History",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.NI3gL5vnD1Q4ma0GRp00bQHaHa?r=0&pid=Api&h=220&P=0",
    alt: "The discovery of gold on the Witwatersrand in 1886",
    description:
      "In 1886, gold was found on the Witwatersrand. This started the gold rush that led to the founding of Johannesburg and changed the history of South Africa.",
  },
  {
    name: "Mall of Africa",
    province: "Gauteng",
    category: "Shopping",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.yLNIpysipCovuFczrpVXYgHaE8?r=0&pid=Api&h=220&P=0",
    alt: "Mall of Africa in Midrand",
    description:
      "A very large, modern shopping mall in Waterfall City, Midrand, with hundreds of shops, restaurants and a cinema.",
  },

  {
    name: "Magoebaskloof",
    province: "Limpopo",
    category: "Nature",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Magoebaskloof,_Limpopo,_South_Africa_(2417714031).jpg?width=600",
    alt: "Forested mountains at Magoebaskloof in Limpopo",
    description:
      "A green mountain pass between Tzaneen and Haenertsburg, with indigenous forest, tea farms, waterfalls and hiking trails.",
  },

  {
    name: "Debengeni Falls",
    province: "Limpopo",
    category: "Nature",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.nYw46yOc7aUtQbgZCgvc7wHaLH?r=0&pid=Api&h=220&P=0",
    alt: "Debengeni Falls near Tzaneen",
    description:
      "A tall waterfall in the Magoebaskloof forest near Tzaneen, with a natural pool at its base and short walking paths.",
  },
  {
    name: "Ebenezer Dam",
    province: "Limpopo",
    category: "Dams",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.f2MdNiMGm1W9kSqai1ARcwHaEK?r=0&pid=Api&h=220&P=0",
    alt: "Ebenezer Dam near Haenertsburg",
    description:
      "A large dam in the Magoebaskloof mountains, near Haenertsburg, surrounded by forest and popular for fishing and watching birds.",
  },
  {
    name: "Kruger National Park (Limpopo)",
    province: "Limpopo",
    category: "Wildlife",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.1SN67pKeL5vCJoKuTZOY_wHaE8?r=0&pid=Api&h=220&P=0",
    alt: "Wildlife in the Limpopo part of Kruger National Park",
    description:
      "The northern part of Kruger National Park, where the bush is wilder and quieter. It is known for elephants, large baobab trees and the Big Five.",
  },
  {
    name: "Mapungubwe National Park",
    province: "Limpopo",
    category: "Wildlife",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.zmPugU20TVaBpYa1zcRCcAHaEx?r=0&pid=Api&h=220&P=0",
    alt: "Mapungubwe National Park landscape",
    description:
      "A park on the Limpopo River where South Africa meets Botswana and Zimbabwe, with elephants, giraffes, sandstone cliffs and baobab trees.",
  },
  {
    name: "Makapan Valley",
    province: "Limpopo",
    category: "History",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.Mz8FdkPbQFKXaw8B_HEVzgAAAA?r=0&pid=Api&h=220&P=0",
    alt: "Makapan Valley near Mokopane",
    description:
      "A valley near Mokopane with caves where early human fossils were found, and the site of the 1854 siege of Makapan's Cave. It is part of a World Heritage Site.",
  },
  {
    name: "Mall of the North",
    province: "Limpopo",
    category: "Shopping",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.IK92qNu5Aokg21AbxIQG1QHaD1?r=0&pid=Api&h=220&P=0",
    alt: "Mall of the North in Polokwane",
    description:
      "A large shopping mall in Polokwane with many shops, restaurants and entertainment for the whole province.",
  },

  {
    name: "Pilgrim's Rest",
    province: "Mpumalanga",
    category: "History",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Pilgrim's_Rest,_Mpumalanga,_South_Africa_(19893875254).jpg?width=600",
    alt: "A street in the historic gold rush town of Pilgrim's Rest",
    description:
      "A small town that has been kept as a living museum of the 1873 gold rush, with restored shops, houses and a post office, and a graveyard on the hill.",
  },

  {
    name: "Blyde River Canyon",
    province: "Mpumalanga",
    category: "Nature",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.i-WcNV6Ke9C96wkz4WVskwHaE8?r=0&pid=Api&h=220&P=0",
    alt: "Blyde River Canyon",
    description:
      "One of the largest green canyons in the world, with the Three Rondavels rock formations, viewpoints, waterfalls and hiking trails.",
  },
  {
    name: "God's Window",
    province: "Mpumalanga",
    category: "Nature",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.3eBGrd6v1AMnKDzD6vBCgQHaFj?r=0&pid=Api&h=220&P=0",
    alt: "The view from God's Window over the Lowveld",
    description:
      "A famous viewpoint on the Panorama Route, on the edge of the escarpment, with views over the Lowveld that stretch as far as Kruger National Park on clear days.",
  },
  {
    name: "Leskop Dam",
    province: "Mpumalanga",
    category: "Dams",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.64DBjDc1xp9xQ4GtPCFKNQHaE7?r=0&pid=Api&h=220&P=0",
    alt: "Leskop Dam",
    description:
      "A dam in the Mpumalanga lowveld, popular for fishing and for relaxing on the water.",
  },
  {
    name: "Nooitgedacht Dam",
    province: "Mpumalanga",
    category: "Dams",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.AZIKtj4VWqlRmQcW5BSkbQHaDP?r=0&pid=Api&h=220&P=0",
    alt: "Nooitgedacht Dam",
    description:
      "A large dam near Carolina in the highveld, with a nature reserve around it, known for fishing, bird watching and camping.",
  },
  {
    name: "Barberton Makhonjwa Mountains",
    province: "Mpumalanga",
    category: "History",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.hiIXyZPNg23a70sLLutRrAHaFe?r=0&pid=Api&h=220&P=0",
    alt: "The Barberton Makhonjwa Mountains",
    description:
      "A World Heritage Site with some of the oldest rocks on Earth, more than three billion years old, which tell the story of how our planet began.",
  },
  {
    name: "Sabi Sand Game Reserve",
    province: "Mpumalanga",
    category: "Wildlife",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.6IrUA4_sloW-SAGxEQs45wHaD3?r=0&pid=Api&h=220&P=0",
    alt: "Wildlife in the Sabi Sand Game Reserve",
    description:
      "A private reserve next to Kruger National Park, known for excellent leopard sightings and close views of the Big Five.",
  },
  {
    name: "Ilanga Mall",
    province: "Mpumalanga",
    category: "Shopping",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.i2UDHCxRW4FplYLmPPbL2QHaE6?r=0&pid=Api&h=220&P=0",
    alt: "Ilanga Mall in Mbombela",
    description:
      "A shopping mall in Mbombela (Nelspruit) with a wide choice of shops, restaurants and entertainment.",
  },

  {
    name: "Madikwe Game Reserve",
    province: "North West",
    category: "Wildlife",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Madikwe_Game_Reserve,_North_West,_South_Africa_(19896596204).jpg?width=600",
    alt: "Wildlife in Madikwe Game Reserve",
    description:
      "A large, malaria-free game reserve on the Botswana border, known for the Big Five and for one of the best places in the country to see African wild dogs.",
  },

  {
    name: "Magaliesberg Mountains",
    province: "North West",
    category: "Nature",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.0cPZZOaZY1JsHZS1pHLp-gHaE8?r=0&pid=Api&h=220&P=0",
    alt: "The Magaliesberg Mountains",
    description:
      "One of the oldest mountain ranges in the world, near Johannesburg and Pretoria, with cliffs, kloofs, hiking trails and rock climbing.",
  },
  {
    name: "Kgaswane Mountain Reserve",
    province: "North West",
    category: "Nature",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.yELoSxMc6_egOzKLn6yp3QHaEH?r=0&pid=Api&h=220&P=0",
    alt: "Kgaswane Mountain Reserve near Rustenburg",
    description:
      "A mountain reserve above Rustenburg with hiking trails, streams, antelope and the only breeding colony of Cape vultures in the area.",
  },
  {
    name: "Vaalkop Dam",
    province: "North West",
    category: "Dams",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.WR1J1ScJDCBUTm0pZFHy1gHaHa?r=0&pid=Api&h=220&P=0",
    alt: "Vaalkop Dam",
    description:
      "A large dam near Brits, with a nature reserve around it. It is popular for fishing, boating and watching birds.",
  },
  {
    name: "Taung Skull Fossil Site",
    province: "North West",
    category: "History",
    image:
      "https://tse4.mm.bing.net/th/id/OIP._pjNVHPhr9frUE-DN3WQGQHaFL?r=0&pid=Api&h=220&P=0",
    alt: "The Taung Skull fossil site",
    description:
      "The place where the Taung Child, a skull of a young Australopithecus africanus, was found in 1924. It is part of the Cradle of Humankind World Heritage Site.",
  },
  {
    name: "Mahikeng Museum",
    province: "North West",
    category: "History",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.-AEG03OqliaUrQbZYwAEaQHaEH?r=0&pid=Api&h=220&P=0",
    alt: "Mahikeng Museum",
    description:
      "A museum in Mahikeng that shows the history and culture of the region, including the story of the Siege of Mafeking during the Anglo-Boer War.",
  },
];
