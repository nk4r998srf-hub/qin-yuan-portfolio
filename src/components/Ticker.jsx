import { site } from "@/data/content";
import { cn } from "@/lib/cn";
import { SparkleIcon } from "./Icons";

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((group) => (
          <div className="ticker-group" key={group}>
            {site.ticker.map((item, index) => (
              <span
                className={cn("ticker-item", index % 2 === 1 && "is-serif")}
                key={`${group}-${item}`}
              >
                {item}
                <SparkleIcon className="ticker-star" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
