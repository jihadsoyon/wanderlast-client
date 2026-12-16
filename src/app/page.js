import Banner from "@/components/Banner";
import FeatureDestination from "@/components/featureDestination";
import ReadyToStart from "@/components/ReadyToStart";
import TravelersReview from "@/components/TravelersReview";
import WhyChoose from "@/components/WhyChoose";
import Image from "next/image";

export default function Home() {
  return (
<>
  <Banner />
  <FeatureDestination />
  <WhyChoose />
  <TravelersReview />
  <ReadyToStart />
  </>


  );
}
