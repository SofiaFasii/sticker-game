import { Component } from "react";
import { Card, CardImg, CardTitle } from "./StickerList.styled";

class Sticker extends Component{
    render(){
        const {sticker, onSelect} = this.props
        return(
            <Card onClick={() => onSelect(sticker.label, sticker.img)}>
                <CardTitle>{sticker.label}</CardTitle>
                <CardImg src={sticker.img} alt={sticker.label}/>
            </Card>
        )
    }
}
export default Sticker