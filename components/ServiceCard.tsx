import Image from "next/image";
import Link from "next/link";
import { frameNo } from "@/lib/photos";
import type { Service } from "@/lib/services";

type Props = {
  service: Service;
  className?: string;
  sizes: string;
};

export default function ServiceCard({ service, className = "", sizes }: Props) {
  return (
    <Link
      href={`/services#${service.slug}`}
      className={`group relative flex min-h-[420px] flex-col justify-end overflow-hidden bg-film p-6 text-white sm:p-8 ${className}`}
    >
      <Image
        src={service.photo.src}
        alt={service.photo.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        style={{ objectPosition: service.photo.focus }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/5" />

      {service.slug === "reels" && (
        <span className="absolute top-6 right-6 flex size-12 items-center justify-center rounded-full border border-white/70 sm:top-8 sm:right-8">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 4l13 8-13 8z" />
          </svg>
        </span>
      )}

      <div className="relative flex flex-col gap-3">
        <span className="font-mono text-xs text-amber">
          FRAME {frameNo(service.photo.id)}
        </span>
        <h3 className="text-3xl leading-none font-extrabold tracking-tight sm:text-4xl">{service.name}</h3>
        <p className="max-w-md text-[15px] leading-relaxed text-white/80">{service.line}</p>
        <div className="mt-2 flex items-center justify-between gap-4 font-mono text-xs">
          <span className="flex items-center gap-2 text-amber">
            LEARN MORE
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="transition-transform group-hover:translate-x-1">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
          <span className="text-white/60">PRICE ON REQUEST</span>
        </div>
      </div>
    </Link>
  );
}
