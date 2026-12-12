import { GlobalComponents } from "@/components/global";
import { HomeComponents } from "@/components/home";
import * as Interfaces from '@/controller/interfaces'

export const Home:React.FC<Interfaces.IPageProps> = ({jwt}) => {


  return (
    <GlobalComponents.Layout jwt={jwt}>
      <GlobalComponents.Hero 
        title="Industrial design meets fashion" 
        subtitle="A typical leather goods" 
        btnText="Add to cart" 
      />
      <HomeComponents.Title 
        title="Obsessive Attention. Intelligent Effort."
        subtitle="Functional handbags made of luxurious and honest materials to improve people's lives in small but mighty ways."
      />
      <GlobalComponents.ProductsComponents.Products />
      <HomeComponents.Feature 
        img1="/assets/feature-1.png"
        img2="/assets/feature-2.png"
        img3="/assets/feature-3.png"
      />
      <HomeComponents.Video img="/assets/video.png"/>
      <div className="home-sub-features-wrapper my-[100px] flex justify-between gap-5">
        <HomeComponents.SubFeature 
          logo="/assets/sub-feature-1.png"
          content={`"The leather is sourced from environmentally friendly tanneries in Italy, France, and Turkey, where Rure is based and everything is assembled by hand."`}
        />
        <HomeComponents.SubFeature 
          logo="/assets/sub-feature-2.png"
          content={`"All too often, we're forced to pick: style, or sustainability. Recently, more designers have been making environmental impact a top priority"`}
        />
      </div>
    </GlobalComponents.Layout>
  );
}

export default Home