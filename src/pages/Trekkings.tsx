import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import TrekkingCard from "@/components/TrekkingCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Mountain } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { useSEO } from "@/hooks/use-seo";
import { itemListSchema } from "@/lib/structured-data";
import k2BaseCampImage from "@/assets/k2-basecamp-trek.jpg";
import gondogoroImage from "@/assets/gondogoro-trek.jpg";
import fairyMeadowsImage from "@/assets/fairy-meadows.jpg";
import snowLakeImage from "@/assets/snow-lake-trek.jpg";
import biafoImg1 from "@/assets/BIAFO GLACIER TREK img1.jpg";
import rdbImg1 from "@/assets/Rakaposhi & Diran Base Camp/Altit-Garden Rakaposhi Diran Base Camp .jpg";
import rdbImg2 from "@/assets/Rakaposhi & Diran Base Camp/Altit-old-village-2 Rakaposhi & Diran Base Camp.jpg";
import rdbImg3 from "@/assets/Rakaposhi & Diran Base Camp/Rakaposhi-Wall-1 Rakaposhi & Diran Base Camp.jpg";
import rdbImg4 from "@/assets/Rakaposhi & Diran Base Camp/Rakaposhi1 Rakaposhi & Diran Base Camp.jpg";
import rdbImg5 from "@/assets/Rakaposhi & Diran Base Camp/Rakaposhi_KKH1 Rakaposhi & Diran Base Camp.jpg";
import rdbImg6 from "@/assets/Rakaposhi & Diran Base Camp/Rakaposhi_Peak2-1 Rakaposhi & Diran Base Camp.jpg";
import rdbImg7 from "@/assets/Rakaposhi & Diran Base Camp/rakaposhi-1 Rakaposhi & Diran Base Camp.jpg";
import k2Expedition1 from "@/assets/k2 expedition 1.jpg";
import k2Expedition2 from "@/assets/k2 expedition 2.jpg";
import mountainImage from "@/assets/mountain.jpeg";
import fmImg1 from "@/assets/Fairy Meadows Trek/1647270477-fairy_meadows_and_the_view_of_nanga_parbat.webp";
import fmImg2 from "@/assets/Fairy Meadows Trek/Nanga-Parbat-base-camp-trek-in-Pakistan-scaled.jpg";
import fmImg3 from "@/assets/Fairy Meadows Trek/fairy-meadows-tour-package-3.jpg";
import fmImg4 from "@/assets/Fairy Meadows Trek/fairy-meadows-tour-prices-2.jpg";
import fmImg5 from "@/assets/Fairy Meadows Trek/fairy-meadows-trek-3.jpg";
import fmImg6 from "@/assets/Fairy Meadows Trek/fairy-meadows-trek-6.jpg";
import wakhan1 from "@/assets/WAKHAN CORRIDOR AND CHILINJI PASS TREK/WAKHAN CORRIDOR AND CHILINJI PASS TREK 1.jpg";
import wakhan2 from "@/assets/WAKHAN CORRIDOR AND CHILINJI PASS TREK/WAKHAN CORRIDOR AND CHILINJI PASS TREK 2.jpg";
import wakhan3 from "@/assets/WAKHAN CORRIDOR AND CHILINJI PASS TREK/WAKHAN CORRIDOR AND CHILINJI PASS TREK 3.jpg";
import wakhan4 from "@/assets/WAKHAN CORRIDOR AND CHILINJI PASS TREK/WAKHAN CORRIDOR AND CHILINJI PASS TREK 4.jpg";
import mazenoLatabo from "@/assets/NANGA PARBAT & MAZENO PASS TREK/latabo-meadows.jpeg";
import mazenoBazin1 from "@/assets/NANGA PARBAT & MAZENO PASS TREK/bazin-glacier-1.jpeg";
import bazinGlacierImage from "@/assets/arround nangaparbat/bazin-glacier-2 nangaparbat.jpeg";
import enrouteMazenImage from "@/assets/arround nangaparbat/enroute-mazen-high-camp nangaparbat.jpeg";
import heliCofferBcImage from "@/assets/arround nangaparbat/heli-coffer-bc nangaparbat.jpeg";
import lataboMeadowsImage from "@/assets/arround nangaparbat/latabo-meadows nangaparbat.jpeg";
import localHousesRupalImage from "@/assets/arround nangaparbat/local-houses-rupal-valley nangaparbat.jpeg";
import mazenoGlacierImage from "@/assets/arround nangaparbat/mazeno-glacier nangaparbat.jpeg";
import npFromLatoboImage from "@/assets/arround nangaparbat/np-from-latobo  nangaparbat.jpeg";
import npFromMazaenoPassImage from "@/assets/arround nangaparbat/np-from-mazaeno-pass nangaparbat.jpeg";
import aroundNangaParbatMainImage from "@/assets/arround nangaparbat/np-from-latobo  nangaparbat.jpeg";
import rushLakeImg1 from "@/assets/Rush Phari Lake Trek/RUSH LAKE TREK.jpg";
import rushLakeImg3 from "@/assets/Rush Phari Lake Trek/RUSH LAKE TREK 3.jpg";

const Trekkings = () => {
  const { theme } = useTheme();

  // Combine all treks into a single array
  const allTreks = [
    {
      id: "around-nanga-parbat-trek",
      title: "AROUND NANGA PARBAT TREK",
      duration: "21 Days / 20 Nights",
      groupSize: "6-12",
      difficulty: 5,
      minAge: "18+",
      pickupLocation: "Islamabad Airport",
      tourType: "Technical Trek",
      description: "A challenging but rewarding adventure that takes you on a circular route around the majestic Nanga Parbat, the ninth-highest mountain in the world. This trek offers stunning views of the mountain's various faces, including the iconic Rupal Face.",
      image: aroundNangaParbatMainImage,
      bestTime: "June to September",
      elevation: "5400m",
      category: "Popular Trek"
    },
    {
      id: "k2-base-camp-trek",
      title: "K2 BASE CAMP TREK",
      duration: "22 DAYS / 21 NIGHTS",
      groupSize: "6-12",
      difficulty: 4,
      minAge: "16+",
      pickupLocation: "Islamabad Airport",
      tourType: "Classic Trek",
      description: "The ultimate trekking adventure to the base of the world's second highest mountain. Experience the magnificent Baltoro Glacier and Concordia.",
      image: k2Expedition1,
      bestTime: "June to September",
      elevation: "5150m",
      category: "Trekking"
    },
    {
      id: "gondogoro-la-trek",
      title: "K2 Gondogoro La Trek",
      duration: "22 DAYS / 21 NIGHTS",
      groupSize: "6-10",
      difficulty: 5,
      minAge: "18+",
      pickupLocation: "Islamabad Airport",
      tourType: "Technical Trek",
      description: "A challenging high-altitude traverse via Gondogoro La with breathtaking views of K2, Broad Peak, and the Gasherbrums.",
      image: gondogoroImage,
      bestTime: "June to September",
      elevation: "5585m",
      category: "Trekking"
    },
    {
      id: "snow-lake-bifo-hispar-trek",
      title: "Biafo Hispar Snow Lake",
      duration: "23 DAYS / 22 NIGHTS",
      groupSize: "6-10",
      difficulty: 5,
      minAge: "18+",
      pickupLocation: "Islamabad Airport",
      tourType: "Wilderness Trek",
      description: "One of the world's most remote and challenging treks through pristine glacial valleys and the famous Snow Lake plateau.",
      image: biafoImg1,
      bestTime: "June to September",
      elevation: "5100m",
      category: "Trekking"
    },
    {
      id: "wakhan-corridor-trek",
      title: "WAKHAN CORRIDOR AND CHILINJI PASS TREK",
      duration: "22 Days",
      groupSize: "6-8",
      difficulty: 3,
      minAge: "18+",
      pickupLocation: "Islamabad Airport",
      tourType: "Trekking",
      description: "Ancient Wakhan Corridor trek through Hindukush and Hindu Raj, high pastures, serene lakes, and Chilinji Pass (5290m) into Upper Hunza.",
      image: wakhan1,
      price: "$2300",
      bestTime: "June to September",
      elevation: "5290m",
      category: "Cultural Trek"
    },
    {
      id: "biafo-glacier-trek",
      title: "Rakaposhi & Diran Base Camp",
      duration: "11 DAYS / 10 NIGHTS",
      groupSize: "3-8",
      difficulty: 5,
      minAge: "18+",
      pickupLocation: "Islamabad Airport",
      tourType: "Trekking",
      description: "Rakaposhi peak 7788 meters high above sea level located in the Karakoram range, is one of the most beautiful and easy accessible to any other mountain peaks in Karakoram this beautiful peak can be seen from all directions and surrounding valleys. Diran peak 7200 meters above sea level in the same Rakaposhi massive and junction of two glaciers from Rakaposhi and Diran peaks provides a magnificent view of both peaks and glaciers. The lush and green meadows and ablation valleys around this mountain range offers a thrilling adventure for the nature lovers.",
      image: rdbImg3,
      bestTime: "June to September",
      price: "$2200",
      category: "Challenging Trek"
    },
    {
      id: "rakaposhi-base-camp-trek",
      title: "Fairy Meadows Nanga Parbat base camp Trek",
      duration: "10 Days",
      groupSize: "4-12",
      difficulty: 2,
      minAge: "12+",
      pickupLocation: "Islamabad Airport",
      tourType: "Trekking",
      description: "Fairy Meadows Trek offers an adventure of a lifetime with jeep ride to Tatu, a short hike to meadows, and stunning views of Nanga Parbat with starry skies and alpine meadows.",
      image: fmImg5,
      bestTime: "June to September",
      elevation: "3300m",
      category: "Scenic Trek"
    },
    {
      id: "rush-lake-trek",
      title: "Rush Phari Lake Trek",
      duration: "14 DAYS / 13 NIGHTS",
      groupSize: "6-12",
      difficulty: 3,
      minAge: "14+",
      pickupLocation: "Gilgit Airport",
      tourType: "Trekking",
      description: "Rush Phari Trek in the Karakoram (Rush Phari means sparkling Lake), is one of the most recommended treks for those who want to have a first time trekking experience with a life long pleasant memory. We walk on glaciers, through villages to a look at the real life of those living at foot steps of mighty glaciers along the irrigated terraced fields with the impressive view of the mighty Karakoram Mountains from summit of Rush Peak (5098 Meters). It is the junction of two famous glaciers of Barpu and Bualter. It is interesting that local legends talk about the gender of these glaciers of being male and female and also about their meeting and birth of the new glaciers. Our trek starts at Hoper, a marvelous valley with green fields and fruit orchards which is also famous for its potato seeds which are exported to other parts of Pakistan especially in the Northern Areas. If you have enough skill you can climb Push Peak.",
      image: rushLakeImg1,
      bestTime: "June to September",
      elevation: "4694m",
      category: "Trekking",
      price: "$1150"
    }
  ];

  useSEO({
    title: "Adventure Treks in Pakistan | K2 Base Camp & More | Mazano",
    description:
      "Discover guided adventure treks in Pakistan: K2 Base Camp, Fairy Meadows, Snow Lake and more. Expert local guides and full support from Mazano Adventures.",
    keywords: [
      "adventures in pakistan",
      "trekking in pakistan",
      "k2 base camp trek",
      "fairy meadows trek",
      "adventure treks pakistan",
      "mountaineering service provider in pakistan",
      "karakoram trekking",
      "guided treks pakistan",
    ],
    canonical: "/trekkings",
    jsonLd: itemListSchema(
      "Adventure Treks in Pakistan",
      "/trekkings",
      allTreks.map((trek) => ({
        name: trek.title,
        path: `/trek/${trek.id}`,
        image: trek.image,
      }))
    ),
  });

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-sky py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Trekking Adventures
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover Pakistan's most spectacular trekking routes through the Karakoram, Himalayas, and Hindu Kush mountain ranges
            </p>
          </div>
        </div>
      </section>

      {/* All Treks Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">All Treks</h2>
              <p className="text-muted-foreground">Explore our complete collection of trekking adventures in Pakistan</p>
            </div>
            <Mountain className="h-12 w-12 text-primary" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {allTreks.map((trek) => (
              <TrekkingCard key={trek.id} {...trek} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Trekkings;