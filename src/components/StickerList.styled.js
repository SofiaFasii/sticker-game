import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 150px;
`;
export const Card = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 170px;
  height: 200px;
  background-color: #72d1d483;
  border-radius: 10px;
  &:hover {
    background-color: rgba(77, 201, 223, 0.76);
    box-shadow: 0 6px 18px 10px rgba(20, 87, 131, 0.25);
    border: 2px solid #1399c2a8;
  }
`;
export const StickerListWrapper = styled.div`
  padding-top: 20px;
  display: flex;
  gap: 50px;
`;
export const Box = styled.div`
  display: flex;
  justify-content: center;
  align-items: end;
  gap: 20px;
`;
export const CardImg = styled.img`
  width: 150px;
`;
export const CardTitle = styled.h2`
    font-size: 18px;
`;
export const Img = styled.img`
  padding-top: 20px;
`
export const Button = styled.button`
  width: 100px;
  height: 30px;
  background-color: #72d1d483;
  border: 2px solid #1399c27e;
  border-radius: 8px;
  &:hover {
    background-color: rgba(77, 201, 223, 0.76);
    box-shadow: 0 3px 8px 2px rgba(20, 87, 131, 0.25);
    border: 2px solid #1399c2a8;
  }
`