import { Component } from "react";
import StickerList from "./components/StickerList";
import stickers from "./data/stickers.json";
import Choice from "./components/Choice";
import { GlobalStyle } from './GlobalStyle.styled';
import { Wrapper, Box, Button, Img } from "./components/StickerList.styled";

class App extends Component {
  state = {
    labelSticker: '',
    imgSticker: '',
  }
  choosSticker = (label, img) => {
    this.setState({
      labelSticker: label,
      imgSticker: img,
    })
  }
  clearSelection = () => {
    this.setState({
      labelSticker: '',
      imgSticker: '',
    })
  }
  render() {
    return (
      <Wrapper>
        <GlobalStyle />
        <Box>
          <Choice label={this.state.labelSticker} />
          <Button onClick={this.clearSelection}>Скинути вибір</Button>
        </Box>
        <StickerList stickers={stickers} onSelect={this.choosSticker} />

        {this.state.imgSticker && (
          <Img
            src={this.state.imgSticker}
            alt={this.state.labelSticker}
            width="300"
          />
        )}
      </Wrapper>
    );
  }
}

export default App;
