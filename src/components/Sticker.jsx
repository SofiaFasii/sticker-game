import { Component } from "react";
import { Card, CardImg, CardTitle } from "./StickerList.styled";

class Sticker extends Component{
    render(){
        const {sticker, onSelect} = this.props
        return(
            <Card onClick={() => onSelect(sticker.label)}>
                <CardImg src={sticker.img} ult={sticker.label}/>
                <CardTitle>{sticker.label}</CardTitle>
            </Card>
        )
    }
}
export default Sticker