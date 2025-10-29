import {
  HeaderContainer,
  HeaderButton,
  HeaderTitle,
  MainWrapper,
} from "./Header.styles";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navi = useNavigate();
  return (
    <>
      <HeaderContainer>
        <HeaderTitle>로고</HeaderTitle>
        <HeaderButton onClick={() => navi("/")}>Home</HeaderButton>
        <HeaderButton onClick={() => navi("/fusion")}>JSX</HeaderButton>
        <HeaderButton onClick={() => navi("/01")}>01</HeaderButton>
        <HeaderButton onClick={() => navi("/02")}>02</HeaderButton>
        <HeaderButton onClick={() => navi("/03")}>03</HeaderButton>
        <HeaderButton onClick={() => navi("/input")}>input</HeaderButton>
        <HeaderButton onClick={() => navi("/foods")}>부산</HeaderButton>
      </HeaderContainer>
    </>
  );
};

export default Header;
