import { Component } from "react";
import Sticker from "./Sticker";

class StickerList extends Component{
    render(){
        const {stickers, onSelect} = this.props
        return(
            <>
                {stickers.map(sticker => (
                    <Sticker key={sticker.label} sticker={sticker} onSelect={onSelect}/>
                ))}
            </>
        )
    }
}
export default StickerList