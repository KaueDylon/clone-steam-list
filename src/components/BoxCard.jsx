import PriceBoxSmall from "./PriceBoxSmall";

function BoxCard({ produto }) {
  return (
    <div>
      <div className="h-30 w-65 bg-amber-200">{produto.name}</div>
      <div className="h-10 w-65 bg-[#5e6d7e] flex items-center justify-end">
        <div className="flex items-center px-2">
          <PriceBoxSmall produto={produto}></PriceBoxSmall>
        </div>
      </div>
    </div>
  );
}

export default BoxCard;
