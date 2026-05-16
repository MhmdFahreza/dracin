import HeroBanner from "@/components/Home/HeroBanner";
import DramaRow from "@/components/Home/DramaRow";
import { FEATURED_DRAMA, MUST_SEES, TRENDING, HIDDEN_GEMS } from "@/lib/drama-data";

export default function HomePage() {
  return (
    <div className="home-page">
      {/* Netflix-style Hero Banner */}
      <HeroBanner drama={FEATURED_DRAMA} />

      {/* Drama Sections */}
      <div className="home-page__sections">
        <DramaRow
          title="Must-sees"
          dramas={MUST_SEES}
          showMoreHref="/category/must-sees"
        />

        <DramaRow
          title="Trending"
          dramas={TRENDING}
          showMoreHref="/category/trending"
          showRank
        />

        <DramaRow
          title="Hidden Gems"
          dramas={HIDDEN_GEMS}
          showMoreHref="/category/hidden-gems"
        />
      </div>
    </div>
  );
}