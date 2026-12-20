import { affiliateLinks } from "@/config/affiliateLinks";

export function ImpressionPixels() {
  const pixels = Object.values(affiliateLinks).filter(
    (item) => typeof item.impressionPixelUrl === "string" && item.impressionPixelUrl.startsWith("https://"),
  );

  if (pixels.length === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute h-px w-px overflow-hidden"
    >
      {pixels.map((item) => (
        // A8.net の計測ピクセル。affiliateLinks.ts で URL を設定したときだけ読み込む。
        // eslint-disable-next-line @next/next/no-img-element
        <img key={item.programId} src={item.impressionPixelUrl ?? ""} width={1} height={1} alt="" />
      ))}
    </div>
  );
}
