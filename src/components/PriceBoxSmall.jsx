import DiscountPriceBox from "./DiscountPriceBox";
import NormalPriceBox from "./NormalPriceBox";

function PriceBoxSmall({ produto }) {
  return (
    <div>
      <div className="flex">
        {produto.discount ? (
          <DiscountPriceBox produto={produto}></DiscountPriceBox>
        ) : (
          <NormalPriceBox produto={produto}></NormalPriceBox>
        )}
      </div>
    </div>
  );
}

export default PriceBoxSmall;
