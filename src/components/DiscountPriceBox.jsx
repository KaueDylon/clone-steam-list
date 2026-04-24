function DiscountPriceBox({ produto }) {
  const desconto =
    produto.price - (produto.price * produto.discountPercent) / 100;
  return (
    <>
      <div className="bg-[#5ca124] text-[#b7ff00] w-11 cursor-pointer flex justify-center items-center">
        -{produto.discountPercent}%
      </div>
      <div className="h-6 w-38 bg-[#333F54] flex justify-center gap-2 cursor-pointer">
        <span className="line-through text-gray-400">
          R$ {produto.price.toFixed(2)}
        </span>
        <span className=" text-[#B5D7FF]">R$ {desconto.toFixed(2)}</span>
      </div>
    </>
  );
}

export default DiscountPriceBox;
