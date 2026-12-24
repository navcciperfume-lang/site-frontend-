interface PriceTagProps {
  salePrice: number;
  originalPrice: number;
  discount: number;
  className?: string;
}

export function PriceTag({ salePrice, originalPrice, discount, className = '' }: PriceTagProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="font-ui font-semibold text-navcci-fg">₹{salePrice}</span>
      <span className="font-ui text-navcci-muted/60 line-through text-body-sm">₹{originalPrice}</span>
      {discount > 0 && (
        <span className="font-ui text-[10px] font-bold uppercase tracking-wider bg-navcci-accent-secondary text-navcci-fg px-1.5 py-0.5 rounded-sm">
          {discount}% OFF
        </span>
      )}
    </div>
  );
}
