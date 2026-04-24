import { useEffect, useState } from "react";

function Teste() {
  const [count, updateCount] = useState(0);

  useEffect(() => {
    updateCount(count + 1);
  }, []);

  return <div>{count}</div>;
}

export default Teste;
