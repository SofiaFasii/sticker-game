import { Component } from "react";
import Sticker from "./Sticker";
import { StickerListWrapper } from "./StickerList.styled";

class StickerList extends Component{
    render(){
        const {stickers, onSelect} = this.props
        return(
            <StickerListWrapper>
                {stickers.map(sticker => (
                    <Sticker key={sticker.id} sticker={sticker} onSelect={onSelect}/>
                ))}
            </StickerListWrapper>
        )
    }
}
export default StickerList