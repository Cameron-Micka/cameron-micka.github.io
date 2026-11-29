import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TopNav } from '@/ui/TopNav';
import { journeyTitle } from '@/content/grandfathersJourney';
import { assetUrl } from '@/content/schema';

export default function Blog() {
  return (
    <>
      <TopNav />
      <main id="main-content" className="page" tabIndex={-1}>
        <p className="eyebrow">Field notes</p>
        <h1>Blog</h1>
        <p className="lede">
          More posts are coming soon, covering everything from software
          development to my hobbies and whatever else catches my interest.
        </p>
        <p>
          <Link className="action-link" to="/blog/grandfathers-journey">
            {journeyTitle} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
        <img
          className="golden-record"
          src={assetUrl('golden-record-blog.svg')}
          alt=""
          width={660}
          height={220}
          loading="lazy"
          decoding="async"
        />
      </main>
    </>
  );
}
