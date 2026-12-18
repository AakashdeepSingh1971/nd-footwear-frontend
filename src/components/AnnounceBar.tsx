// The strip above the header on every page: how paying works, and the biggest
// real discount in the catalogue (left out when nothing is discounted).
export function AnnounceBar({ maxOff }: { maxOff: number | null }) {
  return (
    <p className="announce">
      <span>Pay on confirmation · UPI or cash</span>
      {maxOff && (
        <>
          <span aria-hidden="true"> · </span>
          <b>Up to {maxOff}% off</b>
        </>
      )}
    </p>
  );
}
