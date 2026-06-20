import p4 from "@/assets/project-4.jpg";


import ebin from "@/assets/portfolio/ebin.jpg.asset.json";
import ashik from "@/assets/portfolio/ashik.jpg.asset.json";
import nisam from "@/assets/portfolio/nisam.jpg.asset.json";
import shebil from "@/assets/portfolio/shebil.jpg.asset.json";
import fasil from "@/assets/portfolio/fasil.jpg.asset.json";
import favas from "@/assets/portfolio/favas.jpg.asset.json";
import villaShebil from "@/assets/portfolio/villa-shebil.jpg.asset.json";
import villaFasilPandikkad from "@/assets/portfolio/villa-fasil-pandikkad.jpg.asset.json";
import villaFasilOravampuram from "@/assets/portfolio/villa-fasil-oravampuram.jpg.asset.json";
import intAshikCover from "@/assets/portfolio/int-ashik-cover.jpg.asset.json";
import intAshikBedA from "@/assets/portfolio/int-ashik-bedroom-a.jpg.asset.json";
import intAshikBedB from "@/assets/portfolio/int-ashik-bedroom-b.jpg.asset.json";
import intAshikDining1 from "@/assets/portfolio/int-ashik-dining-1.jpg.asset.json";
import intAshikDining2 from "@/assets/portfolio/int-ashik-dining-2.jpg.asset.json";
import intAshikHall1 from "@/assets/portfolio/int-ashik-ff-hall-1.jpg.asset.json";
import intAshikHall3 from "@/assets/portfolio/int-ashik-ff-hall-3.jpg.asset.json";
import intAshikHall4 from "@/assets/portfolio/int-ashik-ff-hall-4.jpg.asset.json";
import intAshikHall5 from "@/assets/portfolio/int-ashik-ff-hall-5.jpg.asset.json";
import intAshikWash from "@/assets/portfolio/int-ashik-wash-basin.jpg.asset.json";
import intFazalCover from "@/assets/portfolio/fazal-cover.jpg.asset.json";
import intFazalCourtyard from "@/assets/portfolio/fazal-courtyard.jpg.asset.json";
import intFazalKitchen from "@/assets/portfolio/fazal-kitchen.jpg.asset.json";
import intFazalLiving1 from "@/assets/portfolio/fazal-living-1.jpg.asset.json";
import intFazalLiving2 from "@/assets/portfolio/fazal-living-2.jpg.asset.json";
import intFazalLiving3 from "@/assets/portfolio/fazal-living-3.jpg.asset.json";
import intFazalStair from "@/assets/portfolio/fazal-stair.jpg.asset.json";
import intJabirK1 from "@/assets/portfolio/jabir-kitchen-1.jpg.asset.json";
import intJabirK2 from "@/assets/portfolio/jabir-kitchen-2.jpg.asset.json";
import intJabirK3 from "@/assets/portfolio/jabir-kitchen-3.jpg.asset.json";
import intJabirK4 from "@/assets/portfolio/jabir-kitchen-4.jpg.asset.json";
import intJabirKRev from "@/assets/portfolio/jabir-kitchen-revised.jpg.asset.json";
import intAsad01 from "@/assets/portfolio/asad-01.jpg.asset.json";
import intAsad02 from "@/assets/portfolio/asad-02.jpg.asset.json";
import intAsad03 from "@/assets/portfolio/asad-03.jpg.asset.json";
import intAsad04 from "@/assets/portfolio/asad-04.jpg.asset.json";
import intAsad05 from "@/assets/portfolio/asad-05.jpg.asset.json";
import socMosqueVallikka from "@/assets/portfolio/mosque-vallikkaparambu.jpg.asset.json";
import socMosqueVallikkaConcept from "@/assets/portfolio/mosque-vallikkaparambu-concept.jpg.asset.json";
import socMosqueKonompara1 from "@/assets/portfolio/mosque-konompara-1.jpg.asset.json";
import socMosqueKonompara2 from "@/assets/portfolio/mosque-konompara-2.jpg.asset.json";
import socMosqueKonompara3 from "@/assets/portfolio/mosque-konompara-3.jpg.asset.json";
import comAarpees02 from "@/assets/portfolio/aarpees-arcade-02.jpg.asset.json";
import comAarpees03 from "@/assets/portfolio/aarpees-arcade-03.jpg.asset.json";
import comAarpees04 from "@/assets/portfolio/aarpees-arcade-04.jpg.asset.json";
import comAarpees07 from "@/assets/portfolio/aarpees-arcade-07.jpg.asset.json";
import comAarpees11 from "@/assets/portfolio/aarpees-arcade-11.jpg.asset.json";
import comAarpees14 from "@/assets/portfolio/aarpees-arcade-14.jpg.asset.json";
import resDomeP1 from "@/assets/portfolio/dome-p1.jpg.asset.json";
import resDome06 from "@/assets/portfolio/dome-06.jpg.asset.json";
import resDome01 from "@/assets/portfolio/dome-01.jpg.asset.json";
import eduWafiyya01 from "@/assets/portfolio/wafiyya-01.jpg.asset.json";
import eduWafiyya03 from "@/assets/portfolio/wafiyya-03.jpg.asset.json";
import eduWafiyya04 from "@/assets/portfolio/wafiyya-04.jpg.asset.json";
import eduWafiyya06 from "@/assets/portfolio/wafiyya-06.jpg.asset.json";
import bhIqbal from "@/assets/portfolio/budget-iqbal-payyaparambu.jpg.asset.json";
import bh716 from "@/assets/portfolio/budget-716.jpg.asset.json";
import bhAkshay1 from "@/assets/portfolio/budget-akshay-eriyad-entry.jpg.asset.json";
import bhAkshay2 from "@/assets/portfolio/budget-akshay-eriyad-facade.jpg.asset.json";
import bhShajahan1 from "@/assets/portfolio/budget-shajahan-valluvangad-1.jpg.asset.json";
import bhShajahan2 from "@/assets/portfolio/budget-shajahan-valluvangad-2.jpg.asset.json";
import bhKhalid1 from "@/assets/portfolio/budget-khalid-edathanattukara-1.jpg.asset.json";
import bhKhalid2 from "@/assets/portfolio/budget-khalid-edathanattukara-2.jpg.asset.json";

export type Project = {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: "Residential" | "Villas" | "Budget Home" | "Interiors" | "Social Structures" | "Commercial" | "Resorts" | "Educational" | "Upcoming";
  image: string;
};


export const projects: Project[] = [
  { slug: "villa-shebil-wandoor", title: "Villa for Shebil", location: "Wandoor", year: "2025", category: "Villas", image: villaShebil.url },
  { slug: "int-fazal-living-1", title: "Residence for Fazal — Living Area 01", location: "Kavanoor", year: "2025", category: "Interiors", image: intFazalLiving1.url },
  { slug: "residence-fasil", title: "Residence for Fasil", location: "Pandikkad", year: "2025", category: "Residential", image: fasil.url },
  { slug: "brass-and-bone", title: "Brass & Bone", location: "Bengaluru", year: "2025", category: "Upcoming", image: p4 },
  
  
  
  { slug: "residence-ebin", title: "Residence for Ebin", location: "Karaparamb", year: "2025", category: "Residential", image: ebin.url },
  { slug: "residence-ashik", title: "Residence for Ashik Yashi", location: "Thuvvur", year: "2025", category: "Residential", image: ashik.url },
  { slug: "residence-nisam", title: "Residence for Nisam", location: "Mambattumoola", year: "2025", category: "Residential", image: nisam.url },
  { slug: "residence-shebil", title: "Residence for Shebil", location: "Wandoor", year: "2025", category: "Residential", image: shebil.url },
  { slug: "residence-favas", title: "Residence for Favas MA", location: "Karuvarakund", year: "2025", category: "Residential", image: favas.url },
  { slug: "villa-fasil-pandikkad", title: "Villa for Fasil", location: "Pandikkad", year: "2025", category: "Villas", image: villaFasilPandikkad.url },
  { slug: "villa-fasil-oravampuram", title: "Villa for Fasil", location: "Oravampuram", year: "2025", category: "Villas", image: villaFasilOravampuram.url },
  { slug: "int-ashik-cover", title: "Residence for Ashik Yashi — Interior Views", location: "Thuvvur", year: "2025", category: "Interiors", image: intAshikCover.url },
  { slug: "int-ashik-bedroom-a", title: "Residence for Ashik Yashi — Bedroom A", location: "Thuvvur", year: "2025", category: "Interiors", image: intAshikBedA.url },
  { slug: "int-ashik-bedroom-b", title: "Residence for Ashik Yashi — Bedroom B", location: "Thuvvur", year: "2025", category: "Interiors", image: intAshikBedB.url },
  { slug: "int-ashik-dining-1", title: "Residence for Ashik Yashi — Dining Room", location: "Thuvvur", year: "2025", category: "Interiors", image: intAshikDining1.url },
  { slug: "int-ashik-dining-2", title: "Residence for Ashik Yashi — Dining Room 02", location: "Thuvvur", year: "2025", category: "Interiors", image: intAshikDining2.url },
  { slug: "int-ashik-hall-1", title: "Residence for Ashik Yashi — FF Hall 01", location: "Thuvvur", year: "2025", category: "Interiors", image: intAshikHall1.url },
  { slug: "int-ashik-hall-3", title: "Residence for Ashik Yashi — FF Hall 03", location: "Thuvvur", year: "2025", category: "Interiors", image: intAshikHall3.url },
  { slug: "int-ashik-hall-4", title: "Residence for Ashik Yashi — FF Hall 04", location: "Thuvvur", year: "2025", category: "Interiors", image: intAshikHall4.url },
  { slug: "int-ashik-hall-5", title: "Residence for Ashik Yashi — FF Hall 05", location: "Thuvvur", year: "2025", category: "Interiors", image: intAshikHall5.url },
  { slug: "int-ashik-wash-basin", title: "Residence for Ashik Yashi — Wash Basin", location: "Thuvvur", year: "2025", category: "Interiors", image: intAshikWash.url },
  { slug: "int-fazal-cover", title: "Interior for Fazal Kavanoor", location: "Kavanoor", year: "2025", category: "Interiors", image: intFazalCover.url },
  { slug: "int-fazal-courtyard", title: "Residence for Fazal — Courtyard", location: "Kavanoor", year: "2025", category: "Interiors", image: intFazalCourtyard.url },
  { slug: "int-fazal-kitchen", title: "Residence for Fazal — Kitchen", location: "Kavanoor", year: "2025", category: "Interiors", image: intFazalKitchen.url },
  { slug: "int-fazal-living-2", title: "Residence for Fazal — Living Area 02", location: "Kavanoor", year: "2025", category: "Interiors", image: intFazalLiving2.url },
  { slug: "int-fazal-living-3", title: "Residence for Fazal — Living Area 03", location: "Kavanoor", year: "2025", category: "Interiors", image: intFazalLiving3.url },
  { slug: "int-fazal-stair", title: "Residence for Fazal — Stair & Dining", location: "Kavanoor", year: "2025", category: "Interiors", image: intFazalStair.url },
  { slug: "int-jabir-kitchen-1", title: "Kitchen Design for Jabir — View 01", location: "Kavanoor", year: "2025", category: "Interiors", image: intJabirK1.url },
  { slug: "int-jabir-kitchen-2", title: "Kitchen Design for Jabir — View 02", location: "Kavanoor", year: "2025", category: "Interiors", image: intJabirK2.url },
  { slug: "int-jabir-kitchen-3", title: "Kitchen Design for Jabir — View 03", location: "Kavanoor", year: "2025", category: "Interiors", image: intJabirK3.url },
  { slug: "int-jabir-kitchen-4", title: "Kitchen Design for Jabir — View 04", location: "Kavanoor", year: "2025", category: "Interiors", image: intJabirK4.url },
  { slug: "int-jabir-kitchen-revised", title: "Kitchen Design for Jabir — Revised", location: "Kavanoor", year: "2025", category: "Interiors", image: intJabirKRev.url },
  { slug: "int-asad-bedroom-1", title: "Interior for Asad — Bedroom 01", location: "Pandikkad", year: "2025", category: "Interiors", image: intAsad01.url },
  { slug: "int-asad-bedroom-2", title: "Interior for Asad — Bedroom 02", location: "Pandikkad", year: "2025", category: "Interiors", image: intAsad02.url },
  { slug: "int-asad-study-1", title: "Interior for Asad — Study Nook", location: "Pandikkad", year: "2025", category: "Interiors", image: intAsad03.url },
  { slug: "int-asad-study-2", title: "Interior for Asad — Study View", location: "Pandikkad", year: "2025", category: "Interiors", image: intAsad04.url },
  { slug: "int-asad-wardrobe", title: "Interior for Asad — Wardrobe Passage", location: "Pandikkad", year: "2025", category: "Interiors", image: intAsad05.url },
  { slug: "soc-mosque-vallikkaparambu", title: "Mosque at Vallikkaparambu", location: "Vallikkaparambu", year: "2025", category: "Social Structures", image: socMosqueVallikka.url },
  { slug: "soc-mosque-vallikkaparambu-concept", title: "Mosque at Vallikkaparambu — Concept Model", location: "Vallikkaparambu", year: "2025", category: "Social Structures", image: socMosqueVallikkaConcept.url },
  { slug: "soc-mosque-konompara-1", title: "Mosque at Konompara — View 01", location: "Konompara", year: "2025", category: "Social Structures", image: socMosqueKonompara1.url },
  { slug: "soc-mosque-konompara-2", title: "Mosque at Konompara — View 02", location: "Konompara", year: "2025", category: "Social Structures", image: socMosqueKonompara2.url },
  { slug: "soc-mosque-konompara-3", title: "Mosque at Konompara — View 03", location: "Konompara", year: "2025", category: "Social Structures", image: socMosqueKonompara3.url },
  { slug: "com-aarpees-arcade-02", title: "Aarpees Arcade — Front Facade", location: "Kerala", year: "2025", category: "Commercial", image: comAarpees02.url },
  { slug: "com-aarpees-arcade-03", title: "Aarpees Arcade — Street View", location: "Kerala", year: "2025", category: "Commercial", image: comAarpees03.url },
  { slug: "com-aarpees-arcade-04", title: "Aarpees Arcade — Aerial Forecourt", location: "Kerala", year: "2025", category: "Commercial", image: comAarpees04.url },
  { slug: "com-aarpees-arcade-07", title: "Aarpees Arcade — Aerial Entry", location: "Kerala", year: "2025", category: "Commercial", image: comAarpees07.url },
  { slug: "com-aarpees-arcade-11", title: "Aarpees Arcade — Landscape Walkway", location: "Kerala", year: "2025", category: "Commercial", image: comAarpees11.url },
  { slug: "com-aarpees-arcade-14", title: "Aarpees Arcade — Side Promenade", location: "Kerala", year: "2025", category: "Commercial", image: comAarpees14.url },
  { slug: "res-dome-house-overview", title: "Dome House — Hillside Overview", location: "Kerala", year: "2025", category: "Resorts", image: resDomeP1.url },
  { slug: "res-dome-house-aerial", title: "Dome House — Aerial Deck", location: "Kerala", year: "2025", category: "Resorts", image: resDome06.url },
  { slug: "res-dome-house-exterior", title: "Dome House — Deck Exterior", location: "Kerala", year: "2025", category: "Resorts", image: resDome01.url },
  { slug: "edu-wafiyya-entrance", title: "Wafiyya Hostel Block — Entrance View", location: "Kerala", year: "2025", category: "Educational", image: eduWafiyya01.url },
  { slug: "edu-wafiyya-facade", title: "Wafiyya Hostel Block — Front Facade", location: "Kerala", year: "2025", category: "Educational", image: eduWafiyya03.url },
  { slug: "edu-wafiyya-elevation", title: "Wafiyya Hostel Block — Side Elevation", location: "Kerala", year: "2025", category: "Educational", image: eduWafiyya04.url },
  { slug: "edu-wafiyya-aerial", title: "Wafiyya Hostel Block — Aerial Entry", location: "Kerala", year: "2025", category: "Educational", image: eduWafiyya06.url },
  { slug: "bh-iqbal-payyaparambu", title: "Residence for Iqbal", location: "Payyaparambu", year: "2025", category: "Budget Home", image: bhIqbal.url },
  { slug: "bh-compact-residence", title: "Compact Residence", location: "Kerala", year: "2025", category: "Budget Home", image: bh716.url },
  { slug: "bh-akshay-eriyad-entry", title: "Residence for Akshay — Entry Porch", location: "Eriyad", year: "2025", category: "Budget Home", image: bhAkshay1.url },
  { slug: "bh-akshay-eriyad-facade", title: "Residence for Akshay — Facade", location: "Eriyad", year: "2025", category: "Budget Home", image: bhAkshay2.url },
  { slug: "bh-shajahan-valluvangad-1", title: "Residence for Shajahan — Front View", location: "Valluvangad", year: "2025", category: "Budget Home", image: bhShajahan1.url },
  { slug: "bh-shajahan-valluvangad-2", title: "Residence for Shajahan — Side View", location: "Valluvangad", year: "2025", category: "Budget Home", image: bhShajahan2.url },
  { slug: "bh-khalid-edathanattukara-1", title: "Residence for Khalid — View 01", location: "Edathanattukara", year: "2025", category: "Budget Home", image: bhKhalid1.url },
  { slug: "bh-khalid-edathanattukara-2", title: "Residence for Khalid — View 02", location: "Edathanattukara", year: "2025", category: "Budget Home", image: bhKhalid2.url },
];
