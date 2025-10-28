import styled from "styled-components";

export const HeaderContainer = styled.header`
  width: 100%;
  height: 100px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #0a192f;
  color: white;
  position: fixed;
  top: 0;
  left: 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  padding: 0 30px;
  z-index: 100;
  box-sizing: border-box;
`;

export const HeaderButton = styled.button`
  background: transparent;
  color: white;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    color: #64ffda;
    transform: scale(1.05);
  }
`;

export const HeaderTitle = styled.h2`
  display: flex;
`;

export const MainWrapper = styled.main`
  padding-top: 100px;
`;
