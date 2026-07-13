import { Component } from "react";
import StickerList from "./components/StickerList";
import stickers from "./data/stickers.json";
import Choice from "./components/Choice";

class App extends Component {
  state = {
    labelSticker: '',
  }
  choosSticker = (label) => {
    this.setState({
      labelSticker: label,
    })
  }
  render() {
    return (
      <div>
        <Choice label={this.state.labelSticker}/>
        <StickerList stickers={stickers} onSelect={this.choosSticker}/>
      </div>
    );
  }
}

export default App;
