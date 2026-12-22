import { portfolioData } from "@/data/portfolioData";
import PosterPortfolio from "./PosterPortfolio";

export default function Home() {
  return (
    <PosterPortfolio
      profile={portfolioData.profile}
      stats={portfolioData.stats}
      achievements={portfolioData.achievements}
      projects={portfolioData.projects}
      experience={portfolioData.experience}
      education={portfolioData.education}
      certificates={portfolioData.certificates}
    />
  );
}
