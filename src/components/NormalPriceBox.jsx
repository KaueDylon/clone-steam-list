function NormalPriceBox({ produto }) {
  return (
    <>
      <div className="h-6 w-20 bg-[#333F54] flex justify-center gap-2 cursor-pointer">
        <span className=" text-[#B5D7FF]">R$ {produto.price.toFixed(2)}</span>
      </div>
    </>
  );
}

export default NormalPriceBox;
