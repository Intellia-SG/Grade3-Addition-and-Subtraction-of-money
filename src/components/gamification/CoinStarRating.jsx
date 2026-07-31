import React from 'react';
import { Star } from 'lucide-react';

export function CoinStarRating({ count = 0, max = 3, size = 20 }) {
  return (
    <div className="coin-star-rating flex items-center gap-1">
      {Array.from({ length: max }).map((_, idx) => {
        const isFilled = idx < count;
        return (
          <Star
            key={idx}
            size={size}
            className={isFilled ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600 fill-slate-800'}
          />
        );
      })}
    </div>
  );
}

export default CoinStarRating;
