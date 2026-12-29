import { useEffect } from "react";
import PortfolioGame from "./Game/PortfolioGame";

const Play = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = "Play | Mehedi Hasan";
    return () => {
      document.title = prev;
    };
  }, []);

  return <PortfolioGame />;
};

export default Play;
