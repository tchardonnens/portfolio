import type { GetStaticPaths, GetStaticProps } from 'next';
import CustomHead from '../../components/head';
import HongKongGuide from '../../components/guides/hong-kong-guide';
import MacaoGuide from '../../components/guides/macao-guide';
import ParisGuide from '../../components/guides/paris-guide';
import SeoulGuide from '../../components/guides/seoul-guide';
import { GUIDES, Guide, guideBySlug } from '../../lib/guides';

type Props = { slug: string };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: GUIDES.map((guide) => ({ params: { slug: guide.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => ({
  props: { slug: String(params?.slug) },
});

// Each city gets its own look, on purpose unlike the rest of the site.
const LAYOUTS: Record<string, (props: { guide: Guide }) => React.ReactElement> = {
  'hong-kong': HongKongGuide,
  macao: MacaoGuide,
  seoul: SeoulGuide,
  paris: ParisGuide,
};

export default function GuidePage({ slug }: Props) {
  const guide = guideBySlug(slug);
  const Layout = LAYOUTS[slug];
  if (!guide || !Layout) return null;

  return (
    <>
      <CustomHead
        title={`${guide.city} guide - Thomas Chardonnens`}
        description={`Where to eat, drink and wander in ${guide.city}: places I have saved or been to, sorted by mood.`}
        path={`/journey/${slug}`}
        image={`/api/og/${slug}`}
      />
      <Layout guide={guide} />
    </>
  );
}
