import Image from "next/image";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { socialCampaigns } from "@/lib/galleries";

export function SocialMediaCampaigns() {
  const [featured, ...rest] = socialCampaigns;

  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-section md:px-10 lg:px-16">
      <RevealOnScroll>
        <p className="mb-14 text-caption tracking-[0.14em] uppercase text-ink-muted">
          Social Media Campaigns
        </p>
      </RevealOnScroll>

      <RevealOnScroll>
        <p className="mb-5 text-small text-ink-secondary">{featured.client}</p>
        <div className="grid grid-cols-2 gap-6">
          {featured.images.map((img) => (
            <div
              key={img.src}
              className="relative w-full overflow-hidden rounded-image bg-bg-alt"
              style={{ aspectRatio: `${img.width} / ${img.height}` }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 45vw, 90vw"
                quality={95}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
        {rest.map((campaign, i) => (
          <RevealOnScroll key={campaign.client} delay={i * 0.05}>
            <p className="mb-5 text-small text-ink-secondary">
              {campaign.client}
            </p>
            <div
              className="relative w-full overflow-hidden rounded-image bg-bg-alt"
              style={{
                aspectRatio: `${campaign.images[0].width} / ${campaign.images[0].height}`,
              }}
            >
              <Image
                src={campaign.images[0].src}
                alt={campaign.images[0].alt}
                fill
                sizes="(min-width: 640px) 30vw, 90vw"
                quality={95}
                className="object-cover"
              />
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
