import { Component } from "react";

class Choice extends Component {
  render() {
    const { label } = this.props;
    return (
      <>
        <h1>{label ? `Обраний стікер ${label}` : "Обери стікер"}</h1>
      </>
    );
  }
}
export default Choice;
